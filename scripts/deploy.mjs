/**
 * One-shot deploy. Run AFTER you have authenticated in a browser:
 *
 *   npx railway login          (opens a browser, no token pasting)
 *   npm run deploy
 *
 * Everything below is scripted: Railway project, env vars, deploy, domain.
 * The GitHub push is optional and only runs if `gh` is installed and logged in.
 */
import { execSync, spawnSync } from "node:child_process";

const run = (cmd, opts = {}) => {
  console.log(`\n$ ${cmd}`);
  return execSync(cmd, { stdio: "inherit", ...opts });
};
const capture = (cmd) => {
  try { return execSync(cmd, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); }
  catch { return ""; }
};
const has = (bin) => spawnSync(process.platform === "win32" ? "where" : "which", [bin]).status === 0;

// ---- 1. confirm Railway auth -------------------------------------------
const who = capture("npx railway whoami");
if (!who) {
  console.error(
    "\nNot logged in to Railway.\n" +
    "Run this first (it opens a browser, nothing to paste):\n\n" +
    "  npx railway login\n",
  );
  process.exit(1);
}
console.log(`Railway account: ${who}`);

// ---- 2. optional GitHub push -------------------------------------------
if (has("gh") && capture("gh auth status") !== "") {
  const remote = capture("git remote get-url origin");
  if (!remote) {
    run("gh repo create shaarmika-bridal-studio --private --source=. --remote=origin --push");
  } else {
    run("git push -u origin main");
  }
} else {
  console.log("\n(gh CLI not available or not logged in — skipping GitHub push.)");
  console.log("Railway deploys straight from this folder, so this is optional.");
}

// ---- 3. link or create the Railway project -----------------------------
try {
  capture("npx railway status");
  console.log("\nRailway project already linked.");
} catch {
  run("npx railway init --name shaarmika-bridal-studio");
}

// ---- 4. runtime env vars (public only — never the API secret) ----------
run('npx railway variables --set "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=bxmrosm8" --set "NEXT_PUBLIC_CLOUDINARY_FOLDER=shaarmika"');

// ---- 5. deploy ----------------------------------------------------------
run("npx railway up --detach");

// ---- 6. public domain ---------------------------------------------------
console.log("\nGenerating a public domain...");
try { run("npx railway domain"); }
catch { console.log("Could not auto-generate. Railway dashboard -> Settings -> Networking -> Generate Domain."); }

console.log(
  "\nDone.\n" +
  "Next: update `site.url` in lib/site.ts to the live URL, commit, and redeploy —\n" +
  "canonicals, OpenGraph and the sitemap all read from it.\n" +
  "Then verify with:  npm run audit https://<your-domain>\n",
);
