/**
 * Confirms Cloudinary is wired correctly: builds the same URL the site would
 * request and fetches it. Run after `npm run upload:images`.
 */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
try { require("dotenv").config({ path: ".env.local", quiet: true }); } catch {}

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const FOLDER = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || "shaarmika";

if (!CLOUD) {
  console.log(
    "\nCloudinary is OFF — images are served locally by Next from public/img/.\n" +
      "Set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME in .env.local to switch it on.\n",
  );
  process.exit(0);
}

const samples = [
  "hero-bridal-makeup-artist-chennai",
  "bridal-hd-makeup",
  "saree-draping-kanjivaram",
];

console.log(`\nCloudinary is ON — cloud "${CLOUD}", folder "${FOLDER}"\n`);

let ok = 0;
for (const id of samples) {
  const url = `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_88,w_640,c_limit,dpr_auto/${FOLDER}/${id}`;
  try {
    const res = await fetch(url, { method: "GET" });
    const size = Number(res.headers.get("content-length") || 0);
    console.log(
      `  ${res.ok ? "  ok" : "FAIL"}  ${res.status}  ${res.headers.get("content-type") || "-"}  ${Math.round(size / 1024)}KB  ${id}`,
    );
    if (res.ok) ok++;
  } catch (err) {
    console.log(`  FAIL  ${id}: ${err.message}`);
  }
}

console.log(
  ok === samples.length
    ? "\nAll good. Set the same cloud name in your hosting env and redeploy.\n"
    : "\nSome images are missing — run `npm run upload:images` first.\n",
);
process.exit(ok === samples.length ? 0 : 1);
