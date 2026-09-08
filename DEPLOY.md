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

## 5. Custom domain — shaarmikasbridalstudio.in

The registrar is **GoDaddy** (nameservers `ns61/ns62.domaincontrol.com`). GoDaddy
does not support `CNAME` or `ALIAS` on the root of a domain, so the bare domain
cannot point at Railway directly — attempting it returns *"Invalid name provided
for record data"*. The canonical host is therefore **`www`**, with the root
301-redirected to it by GoDaddy's own forwarder.

### DNS records (GoDaddy → Domain → DNS → Manage Zones)

First **delete** the existing `A  @  → WebsiteBuilder Site` record. It points the
root at GoDaddy's site builder and blocks forwarding.

Then add:

| Type  | Name                  | Value                                                                        | TTL     |
|-------|-----------------------|------------------------------------------------------------------------------|---------|
| CNAME | `www`                 | `jd183t9y.up.railway.app`                                                      | 1 hour  |
| TXT   | `_railway-verify.www` | `railway-verify=0d7ac9dbd46d67383cad5234df8cbfa95773ee05c3dd3465f093565bd96a1137` | 1 hour  |

### Root redirect (GoDaddy → Domain → Forwarding)

Forward **Domain** (not subdomain):

- Destination: `https://www.shaarmikasbridalstudio.in`
- Type: **Permanent (301)**
- Settings: **Forward only** — *not* "Forward with masking". Masking serves the
  site inside a frame under the wrong URL, which breaks canonicals and SEO.

### Then

`site.url` in `lib/site.ts` is already `https://www.shaarmikasbridalstudio.in`.
Redeploy once `www` resolves, so canonicals, OpenGraph and the sitemap all agree.

> **WHOIS verification.** `.in` registrations are suspended if the registrant
> email is not verified within 15 days. Complete the verification mail from the
> registrar before anything else — a suspended domain takes the site down
> regardless of what DNS says.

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
