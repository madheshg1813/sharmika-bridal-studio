import { enquiryServices } from "@/lib/site";

/**
 * POST /api/enquiry — the booking form's endpoint.
 *
 * Validates the submission, filters obvious bots, then forwards it to a Google
 * Apps Script web app bound to the studio's Google Sheet, which appends it as
 * a row (see scripts/google-sheet-enquiries.gs and the README).
 *
 * The Apps Script URL and shared secret live only in server env vars, so the
 * browser never learns where the sheet is or how to write to it directly:
 *   GOOGLE_SHEETS_WEBHOOK_URL     the web app's /exec URL
 *   GOOGLE_SHEETS_WEBHOOK_SECRET  must match SECRET in the Apps Script
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const reply = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/* ---------------- abuse limits ---------------- */

// Per-instance and in-memory: enough to stop one person hammering the form,
// without a datastore. Railway runs a single instance for this site.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // never let the map grow unbounded
  return recent.length > MAX_PER_WINDOW;
}

/* ---------------- field helpers ---------------- */

const text = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";

function cleanPhone(v: unknown): string | null {
  const raw = text(v, 20);
  const digits = raw.replace(/[\s()\-]/g, "");
  if (!/^\+?\d{8,15}$/.test(digits)) return null;
  // Indian 10-digit mobile, with or without 0 / 91 / +91 → "+91 98765 43210"
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  if (m) return `+91 ${m[1].slice(0, 5)} ${m[1].slice(5)}`;
  return digits.startsWith("+") ? digits : `+${digits}`;
}

function cleanDate(v: unknown): string | null {
  const s = text(v, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const t = Date.parse(`${s}T00:00:00Z`);
  if (Number.isNaN(t)) return null;
  const day = 24 * 60 * 60 * 1000;
  // Allow "today" in any timezone, and up to three years ahead.
  if (t < Date.now() - 2 * day || t > Date.now() + 3 * 366 * day) return null;
  return s;
}

/* ---------------- handler ---------------- */

export async function POST(req: Request) {
  // Same-origin only. Browsers always send Origin on a cross-site POST.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return reply(403, { ok: false, error: "Forbidden." });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return reply(400, { ok: false, error: "Invalid request." });
  }

  // Bots: a filled honeypot, or a form "filled in" faster than a person can
  // type. Answer as if it worked so they have nothing to tune against.
  const started = typeof body.startedAt === "number" ? body.startedAt : 0;
  if (text(body.company, 100) || (started && Date.now() - started < 2500)) {
    return reply(200, { ok: true });
  }

  const name = text(body.name, 80);
  const phone = cleanPhone(body.phone);
  const eventDate = cleanDate(body.eventDate);
  const serviceIn = text(body.service, 80);
  const service = (enquiryServices as readonly string[]).includes(serviceIn)
    ? serviceIn
    : enquiryServices[enquiryServices.length - 1];

  if (name.length < 2) return reply(400, { ok: false, error: "Please enter your name." });
  if (!phone) return reply(400, { ok: false, error: "Please enter a valid mobile number." });
  if (!eventDate) return reply(400, { ok: false, error: "Please choose your event date." });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return reply(429, {
      ok: false,
      error: "We've received several enquiries from you already — we'll be in touch soon.",
    });
  }

  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET;
  if (!url || !secret) {
    console.error("[enquiry] GOOGLE_SHEETS_WEBHOOK_URL / _SECRET not set — enquiry not saved");
    return reply(503, {
      ok: false,
      error: "Enquiries are temporarily unavailable. Please try again shortly.",
    });
  }

  const row = {
    name,
    phone,
    eventDate,
    service,
    page: text(body.page, 200),
    referrer: text(body.referrer, 300),
  };

  try {
    // Apps Script answers a POST with a 302 to a googleusercontent.com URL that
    // serves the result; fetch follows it (as a GET, which is what it expects).
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, ...row }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const raw = await res.text();
    let data: { ok?: boolean; error?: string } = {};
    try {
      data = JSON.parse(raw);
    } catch {
      /* non-JSON means the script is not deployed as expected */
    }
    if (!res.ok || data.ok !== true) {
      console.error("[enquiry] sheet rejected the row", res.status, data.error ?? raw.slice(0, 200));
      return reply(502, {
        ok: false,
        error: "We couldn't save your enquiry just now. Please try again in a minute.",
      });
    }
  } catch (err) {
    console.error("[enquiry] sheet unreachable", err);
    return reply(502, {
      ok: false,
      error: "We couldn't save your enquiry just now. Please try again in a minute.",
    });
  }

  return reply(200, { ok: true });
}
