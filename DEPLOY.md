# Deploying to GitHub + Railway

Everything is prepared: the repo is committed, `railway.json` and `.nvmrc` are in
place, `start` binds to Railway's `$PORT`, and the production build is verified.

Only the steps that need **your** credentials are left. They take about two minutes.

> **Before you start — revoke the two tokens you pasted into chat.** A `ghp_`
> classic PAT does not expire on use; it stays valid until revoked. Same for a
> Railway token. Generate fresh ones and keep them out of chat logs.

---

## 1. Create the private repo and push

Log in once with the GitHub CLI (opens a browser — no token pasting):

```bash
gh auth login
```

Then, from the project folder:

```bash
gh repo create shaarmika-bridal-studio --private --source=. --remote=origin --push
```

<details>
<summary>No <code>gh</code> CLI? Use the web UI instead</summary>

1. github.com → **New repository** → name `shaarmika-bridal-studio` → **Private** → Create
2. Then:

```bash
git remote add origin https://github.com/<your-username>/shaarmika-bridal-studio.git
git push -u origin main
```

Git will prompt for credentials; use the browser flow or a fresh PAT typed into
the prompt — never committed to a file.
</details>

---

## 2. Deploy on Railway

```bash
npm i -g @railway/cli
railway login          # opens a browser
railway init           # creates the project
railway up             # builds and deploys
```

Or, without the CLI: railway.app → **New Project** → **Deploy from GitHub repo**
→ pick `shaarmika-bridal-studio`. Railway reads `railway.json` and needs no
further build configuration.

---

## 3. Set the environment variables

In the Railway service → **Variables**, add:

```
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=bxmrosm8
NEXT_PUBLIC_CLOUDINARY_FOLDER=shaarmika
```

**Do not add `CLOUDINARY_API_KEY` or `CLOUDINARY_API_SECRET`.** They are only
used by `npm run upload:images` on your own machine and are never needed at
runtime. Adding them to a hosting environment only widens the blast radius.

Redeploy after saving the variables.

---

## 4. Generate the public URL

Railway service → **Settings → Networking → Generate Domain**. You get
something like `shaarmika-bridal-studio-production.up.railway.app`.

---

## 5. Point the site at its real domain

`site.url` in `lib/site.ts` is still the placeholder
`https://shaarmikasbridalstudio.com`. It feeds canonicals, OpenGraph URLs and
the sitemap, so **update it to the live URL** (Railway domain or the custom
domain once attached) and redeploy. Leaving it wrong means Google sees
canonical tags pointing at a domain that does not exist.

---

## 6. Verify the deployment

```bash
npm run audit https://<your-railway-domain>
```

Walks every URL in the sitemap and checks broken links, broken images, meta
lengths, canonicals, heading structure and JSON-LD. It exits non-zero on
failure, so it drops straight into CI if you want it there.

---

## Notes

- **Node**: `.nvmrc` pins 20; `engines` requires `>=20.9.0`. Next 16 needs it.
- **Build**: `npm ci && npm run build`, start `npm run start`. Healthcheck on `/`.
- **Images**: served from Cloudinary once the two variables above are set.
  `public/img/` stays in the repo as the master copy and as an automatic
  fallback if the variables are ever removed.
- **Cost**: the app is fully static (29 prerendered pages), so it idles cheaply.
