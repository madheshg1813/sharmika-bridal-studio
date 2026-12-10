"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Icon from "./Icon";
import { enquiryServices } from "@/lib/site";

/**
 * The enquiry form itself. It is rendered inside the pop-up
 * (components/EnquiryModal.tsx), which every booking CTA on the site opens.
 * It posts to /api/enquiry, which appends a row to the studio's Google Sheet
 * (see scripts/google-sheet-enquiries.gs).
 */

type Status = "idle" | "sending" | "sent" | "error";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const NOT_SURE = enquiryServices[enquiryServices.length - 1];

export default function EnquiryForm({
  service,
  onServiceChange,
  onSent,
  onClose,
}: {
  /** Controlled by the modal so a package button can preselect it. */
  service: string;
  onServiceChange: (s: string) => void;
  onSent?: () => void;
  onClose?: () => void;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [minDate, setMinDate] = useState<string>();
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
    // Set after mount so the server-rendered HTML never disagrees with the
    // visitor's own "today".
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setMinDate(d.toISOString().slice(0, 10));
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const f = new FormData(form);
    const payload = {
      name: f.get("name"),
      phone: f.get("phone"),
      eventDate: f.get("eventDate"),
      service: f.get("service") || NOT_SURE,
      company: f.get("company"), // honeypot — humans never see it
      startedAt: startedAt.current,
      page: window.location.pathname,
      referrer: document.referrer,
    };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "We couldn't send your enquiry. Please try again in a minute.");
      }
      setStatus("sent");
      onSent?.();
      form.reset();
      onServiceChange("");
      window.gtag?.("event", "generate_lead", { form: "enquiry", service: payload.service });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="enq enq--done" role="status" aria-live="polite">
        <span className="enq-done-ico">
          <Icon name="check" />
        </span>
        <h3>Thank you — your enquiry is in.</h3>
        <p>
          We check every enquiry the same day and will get back to you with availability
          and a clear price for your date.
        </p>
        <div className="btn-row">
          {onClose && (
            <button type="button" className="btn" onClick={onClose}>
              Done
            </button>
          )}
          <button type="button" className="btn btn--light" onClick={() => setStatus("idle")}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form className="enq" onSubmit={onSubmit}>
      <div className="enq-grid">
        <label className="enq-field">
          <span>Your name *</span>
          <input name="name" type="text" required maxLength={80} autoComplete="name" />
        </label>

        <label className="enq-field">
          <span>Mobile number *</span>
          <input
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            pattern="[\d\s()+\-]{8,20}"
            title="Your mobile number, e.g. 98765 43210"
            placeholder="So we can reply to you"
          />
        </label>

        <label className="enq-field">
          <span>Event date *</span>
          <input name="eventDate" type="date" required min={minDate} />
        </label>

        <label className="enq-field">
          <span>Package type *</span>
          <select
            name="service"
            required
            value={service}
            onChange={(e) => onServiceChange(e.target.value)}
          >
            <option value="">Choose a package or service</option>
            {enquiryServices.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
        <label className="enq-hp" aria-hidden="true">
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && (
        <p className="enq-error" role="alert">
          {error}
        </p>
      )}

      <div className="enq-foot">
        <button type="submit" className="btn" disabled={sending} aria-busy={sending}>
          {sending ? "Sending…" : "Check My Date"}
        </button>
        <p className="enq-note">
          We reply the same day. Your details go only to the studio and are used only to
          answer this enquiry.
        </p>
      </div>
    </form>
  );
}
