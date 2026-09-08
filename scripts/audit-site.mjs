/**
 * Whole-site audit. Run against a running server:
 *   npm run build && npm start   (then, in another shell)
 *   node scripts/audit-site.mjs http://localhost:3000
 *
 * Checks every URL in the sitemap for: broken internal links, broken images,
 * heading structure, duplicate/over-length metadata, canonical correctness and
 * valid JSON-LD.
 */

const BASE = process.argv[2] || "http://localhost:3000";

const get = async (u) => {
  const res = await fetch(u, { redirect: "manual" });
  return { status: res.status, html: res.ok ? await res.text() : "" };
};

const dec = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'")
   .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(/^https?:\/\/[^/]+/, "") || "/");

const problems = [];
const titles = new Map();
const descs = new Map();
const linkCache = new Map();

const checkUrl = async (u) => {
  if (linkCache.has(u)) return linkCache.get(u);
  let code = 0;
  try {
    code = (await fetch(u, { method: "GET", redirect: "manual" })).status;
  } catch { code = 0; }
  linkCache.set(u, code);
  return code;
};

console.log(`\nAuditing ${paths.length} pages at ${BASE}\n`);

let totalLinks = 0, totalImages = 0;

for (const p of paths) {
  const { status, html } = await get(BASE + p);
  if (status !== 200) { problems.push(`${p} :: page returned ${status}`); continue; }

  // ---- metadata ----
  const title = dec((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const desc = dec((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  if (!title) problems.push(`${p} :: missing <title>`);
  if (title.length > 60) problems.push(`${p} :: title ${title.length} chars`);
  if (!desc) problems.push(`${p} :: missing description`);
  if (desc.length > 160) problems.push(`${p} :: description ${desc.length} chars`);
  if (desc && !desc.includes("Shaarmika")) problems.push(`${p} :: description missing brand`);
  if (titles.has(title)) problems.push(`${p} :: duplicate title with ${titles.get(title)}`);
  titles.set(title, p);
  if (descs.has(desc)) problems.push(`${p} :: duplicate description with ${descs.get(desc)}`);
  descs.set(desc, p);

  // ---- canonical ----
  const canon = (html.match(/rel="canonical" href="([^"]+)"/) || [])[1];
  if (!canon) problems.push(`${p} :: missing canonical`);
  else if (new URL(canon).pathname.replace(/\/$/, "") !== p.replace(/\/$/, ""))
    problems.push(`${p} :: canonical points to ${new URL(canon).pathname}`);

  // ---- headings ----
  const h1s = [...html.matchAll(/<h1[^>]*>/g)].length;
  if (h1s !== 1) problems.push(`${p} :: ${h1s} <h1> tags`);

  // ---- JSON-LD ----
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { problems.push(`${p} :: invalid JSON-LD (${e.message.slice(0, 40)})`); }
  }

  // ---- images: every srcset candidate, parsed the way a browser does ----
  const imgUrls = new Set();
  for (const m of html.matchAll(/srcSet="([^"]+)"|srcset="([^"]+)"/g)) {
    for (const cand of dec(m[1] || m[2]).split(",")) {
      const u = cand.trim().split(/\s+/)[0];
      if (!u) continue;
      if (!/^https?:|^\//.test(u)) { problems.push(`${p} :: malformed srcset candidate "${cand.trim().slice(0, 40)}"`); continue; }
      imgUrls.add(u.startsWith("http") ? u : BASE + u);
    }
  }
  for (const m of html.matchAll(/<img[^>]+\ssrc="([^"]+)"/g)) {
    const u = dec(m[1]);
    imgUrls.add(u.startsWith("http") ? u : BASE + u);
  }
  for (const u of imgUrls) {
    totalImages++;
    const code = await checkUrl(u);
    if (code !== 200) problems.push(`${p} :: image ${code} ${u.slice(0, 80)}`);
  }

  // ---- internal links ----
  for (const m of html.matchAll(/href="(\/[^"#]*)"/g)) {
    const href = dec(m[1]);
    if (href.startsWith("/_next") || href.startsWith("//")) continue;
    totalLinks++;
    const code = await checkUrl(BASE + href);
    if (code !== 200) problems.push(`${p} :: link ${code} -> ${href}`);
  }

  process.stdout.write(".");
}

console.log(`\n\npages: ${paths.length}   image URLs: ${totalImages}   internal links: ${totalLinks}   unique URLs probed: ${linkCache.size}`);
console.log(problems.length ? `\nPROBLEMS (${problems.length}):` : `\nNo problems found.`);
for (const x of problems) console.log("  " + x);
process.exit(problems.length ? 1 : 0);
