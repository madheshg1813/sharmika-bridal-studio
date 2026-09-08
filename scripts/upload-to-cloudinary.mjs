/**
 * Uploads everything in public/img/ to Cloudinary.
 *
 *   1. Copy .env.example to .env.local
 *   2. Fill in the three values from your Cloudinary dashboard
 *      (Settings -> API Keys). .env.local is gitignored — never commit it.
 *   3. npm run upload:images
 *
 * Safe to re-run: `overwrite: false` means existing assets are left alone,
 * so a second run only uploads what is missing.
 */

import { readdir } from "node:fs/promises";
import { join, extname, basename } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

// Load .env.local without adding a dependency.
try {
  const { config } = require("dotenv");
  config({ path: ".env.local" });
} catch {
  /* dotenv is optional — env vars may already be set in the shell */
}

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const KEY = process.env.CLOUDINARY_API_KEY;
const SECRET = process.env.CLOUDINARY_API_SECRET;
const FOLDER = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || "shaarmika";

if (!CLOUD || !KEY || !SECRET) {
  console.error(
    "\nMissing credentials. Create .env.local with:\n" +
      "  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name\n" +
      "  CLOUDINARY_API_KEY=...\n" +
      "  CLOUDINARY_API_SECRET=...\n",
  );
  process.exit(1);
}

const { v2: cloudinary } = require("cloudinary");
cloudinary.config({
  cloud_name: CLOUD,
  api_key: KEY,
  api_secret: SECRET,
  secure: true,
});

const DIR = "public/img";
const files = (await readdir(DIR)).filter((f) =>
  [".jpg", ".jpeg", ".png", ".webp"].includes(extname(f).toLowerCase()),
);

console.log(`\nUploading ${files.length} images to ${CLOUD}/${FOLDER}\n`);

let uploaded = 0;
let skipped = 0;

for (const file of files) {
  // public_id must match what lib/image-loader.ts derives from /img/<name>.jpg
  const publicId = basename(file, extname(file));
  try {
    const res = await cloudinary.uploader.upload(join(DIR, file), {
      folder: FOLDER,
      public_id: publicId,
      overwrite: false,
      resource_type: "image",
      // Cloudinary keeps the master; the loader requests sized derivatives.
      unique_filename: false,
      use_filename: false,
    });
    const existing = res.existing === true;
    console.log(
      `  ${existing ? "skip" : "  ok"}  ${FOLDER}/${publicId}  ${res.width}x${res.height}`,
    );
    existing ? skipped++ : uploaded++;
  } catch (err) {
    console.error(`  FAIL  ${file}: ${err?.message ?? err}`);
  }
}

console.log(
  `\nDone — ${uploaded} uploaded, ${skipped} already present.\n` +
    `Now set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=${CLOUD} in your hosting env and redeploy.\n`,
);
