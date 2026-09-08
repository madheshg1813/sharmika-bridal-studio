/**
 * One-shot deploy to Railway.
 *
 * Run AFTER authenticating in a browser — nothing here takes a pasted token:
 *
 *   npx railway login
 *   npm run deploy
 *
 * Requires an active Railway plan. If the trial has expired, project creation
 * fails with "Your trial has expired"; see DEPLOY.md for the free alternative.
 */
import { execSync, spawnSync } from "node:child_process";

const run = (cmd) => {
  console.log(`\n$ ${cmd}`);
  return execSync(cmd, { stdio: "inherit" });
};

/** Returns trimmed stdout, or "" if the command failed. Never throws. */
const capture = (cmd) => {
  try {
    return execSync(cmd, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "";
  }
};

const has = (bin) =>
  spawnSync(process.platform === "win32" ? "where" : "which", [bin]).status === 0;

/* ---- 1. confirm Railway auth ------------------------------------------ */
const who = capture("npx railway whoami");
if (!who) {
  console.error(
    "\nNot logged in to Railway.\n" +
      "Run this first (opens a browser, nothing to paste):\n\n" +
      "  npx railway login\n",
  );
  process.exit(1);
}
console.log(`Railway account: ${who}`);

/* ---- 2. optional GitHub push ------------------------------------------ */
if (has("gh") && capture("gh auth status")) {
  if (capture("git remote get-url origin")) {
    run("git push -u origin main");
  } else {
    run("gh repo create shaarmika-bridal-studio --private --source=. --remote=origin --push");
  }
} else {
  console.log("\n(gh CLI unavailable or not logged in — skipping the GitHub push.)");
  console.log("Railway deploys straight from this folder, so it is optional.");
}

/* ---- 3. link or create the Railway project ----------------------------
   `capture` returns "" on failure rather than throwing, so a try/catch around
   it never fires — that silently skipped project creation and the next command
   died with "No linked project found". Test the returned value instead.      */
if (capture("npx railway status")) {
  console.log("\nRailway project already linked.");
} else {
  console.log("\nNo project linked — creating one.");
  run("npx railway init --name shaarmika-bridal-studio");
}

/* ---- 4. runtime env vars (public only — never the API secret) ---------- */
run(
  'npx railway variables --set "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=bxmrosm8"' +
    ' --set "NEXT_PUBLIC_CLOUDINARY_FOLDER=shaarmika"',
);

/* ---- 5. deploy --------------------------------------------------------- */
run("npx railway up --detach");

/* ---- 6. public domain -------------------------------------------------- */
console.log("\nGenerating a public domain...");
try {
  run("npx railway domain");
} catch {
  console.log("Could not auto-generate — Railway dashboard → Settings → Networking → Generate Domain.");
}

console.log(
  "\nDone.\n\n" +
    "Next steps:\n" +
    "  1. Set `site.url` in lib/site.ts to the live URL, then commit and redeploy.\n" +
    "     Canonicals, OpenGraph and the sitemap all read from it.\n" +
    "  2. Verify:  npm run audit https://<your-domain>\n",
);
