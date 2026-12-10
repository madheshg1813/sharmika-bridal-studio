# Shaarmika's Bridal Studio — Website

Next.js 16 (App Router) + TypeScript. **29 statically prerendered pages** — home, about, a `/chennai/` service hub and a 5-pillar / 21-cluster SEO silo.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run typecheck
npm run audit         # whole-site audit against a running server
npm run upload:images # push public/img/ to Cloudinary
npm run check:images  # confirm Cloudinary is serving
```

`npm run audit` walks every URL in the sitemap and checks: broken internal links, broken images (**every `srcset` candidate**, parsed the way a browser does), malformed srcset, missing/duplicate/over-length titles and descriptions, brand presence in descriptions, canonical correctness, exactly one `<h1>`, and valid JSON-LD. Run it before every deploy:

```bash
npm run build && npm start          # in one shell
npm run audit http://localhost:3000 # in another
```

## Where things live

| Path | What it is |
| --- | --- |
| `lib/site.ts` | **Every piece of business content** — address, the enquiry-form options (`enquiryServices`), the artist profile (`artist`), services, packages, FAQs, areas. Edit here, not in components. |
| `lib/reviews.ts` | The real Google reviews, verbatim, plus the profile's rating and count. Drives the reviews section and the Review/AggregateRating schema. |
| `lib/photos.ts` | What is in each photograph, plus each page's keyword phrase. Alt text is composed from the two, so no alt string repeats anywhere on the site. |
| `lib/og.tsx` | The 1200×630 Open Graph card every page's `opengraph-image.tsx` renders. |
| `app/layout.tsx` | Metadata (title/description/OG/Twitter), fonts, and the LocalBusiness JSON-LD. |
| `app/page.tsx` | Home page section order + the FAQPage JSON-LD. |
| `app/about/page.tsx` | About page — Thulasi's profile, story, journey and skills, plus Person JSON-LD. |
| `lib/pages/` | **All 26 landing pages, as data.** One file per pillar; `index.ts` builds the silo and derives the interlinking. |
| `app/chennai/[slug]/page.tsx` | The one route that renders every landing page, with Service + FAQPage + BreadcrumbList JSON-LD. |
| `app/chennai/page.tsx` | Service hub listing all five pillars and their clusters. |
| `components/landing/` | The landing-page sections: hero, value grid, editorial split, fact strip, two-column FAQ, interlink block. |
| `app/globals.css` | The whole design system (tokens at the top). |
| `components/` | One file per section. `Icon.tsx` maps friendly names to **lucide-react** glyphs — the only icon source on the site. |
| `public/img/` | Native-resolution, near-lossless JPEG masters. `next/image` resizes and serves AVIF/WebP from these. |
| `components/BrandMark.tsx` | The studio logo, inlined as SVG (source: `Assets/gemini-svg.svg`). |
| `public/logo.svg` | The same logo as a standalone file — use it for the Google profile, Instagram avatar, invoices etc. |
| `Assets/` | Original client photos and the logo source — untouched, not shipped to the browser. |

## Design system

Set once in `:root` in `app/globals.css`:

- White paper with barely-there warm bands (`--cream #FFFBF8`) so white stays the page colour
- **One orange, site-wide: `--orange #DB5209`.** Flat, never a multi-hue gradient. It is the only thing that reads as clickable. Deepened from the original `#FF6600` so white label text clears 4:1 contrast instead of 2.9:1.
- **Exactly two CTA styles.** `.btn` is solid orange with white text; `.btn--light` is white with a plum hairline. There is no third variant.
- **Buttons are text-only.** No icons inside CTAs. Every booking button links to the enquiry form at `#book`; there are no call or WhatsApp buttons anywhere.
- **Dark surfaces are plum, not black** (`--plum #33172A` → `--plum-deep #24101D`, gradient in `--grad-ink`). Used on the top bar, marquee, Why panel, Gold package card, booking band and footer. Plum keeps the warmth that pairs with orange; black went flat and cheap next to it.
- Gradients are reserved for the plum panels. The hero's orange glow is deliberately faint (11% / 6% alpha) so the background reads as white.
- Signature shape: the **arch** (`border-radius: 300px 300px 26px 26px`) used on the hero portrait, the services image and parts of the portfolio wall — this is what keeps the site from looking like every other bridal template.
- Section 18 of `globals.css` is a dedicated **phone layout layer** (`max-width: 620px`). It is deliberately dense: two reason cards, two stat tiles, two packages, two process steps and two portfolio columns per row, and services become compact horizontal cards (thumbnail left, copy right) so four fit on screen instead of one.
- Fonts: **Poppins** (headings, weights 500/600/700) + **Inter** (body, variable) — two of the most widely used Google fonts, picked for plain readability. Loaded via `next/font`, so they are self-hosted with no layout shift and no runtime request to Google.
- Logo: the client's circular mark (cream disc, flowing orange `S`, bindi and sparkle) is inlined in `components/BrandMark.tsx` so the header paints with no extra request. The **favicon is a deliberately different lockup** (`app/icon.svg`) — a solid orange disc with a white `S`, because the dashed ring, bindi and sparkle all vanish below ~24px.
- Icons: **lucide-react**, routed through `components/Icon.tsx`. The one exception is `components/PlatformLogos.tsx` — the real Google and Justdial marks, used only in the credibility section where a generic glyph would defeat the purpose. Green (`--grad-green`) is used for the hero checklist ticks; everything else clickable stays orange.

## Page order

1. Hero — deliberately broad H1 (“Your Complete Bridal Studio in Chennai”), trust badge, USP line, 4 proof points, dual CTA, a compact Google/Justdial credibility strip, and **two small staggered arch portraits**. They are deliberately small (~220px): the masters are only ~900px wide, so a smaller display size means a bigger downscale and a visibly sharper photo. Landing pages pair the page's hero image with its own feature image, so every page shows two service-relevant photos. Below 1000px the layout goes single-column and the portrait drops **below the CTA row**, so the heading, checklist and both buttons land in the first screen; on phones it also shrinks to 60% width.
2. Scrolling keyword marquee
3. **Services We Do** — numbered editorial index; hovering a row swaps the tall arch image on the right. Below 940px it becomes a compact horizontal card (thumbnail left, copy right) with a fixed 5:6 portrait crop, so faces are always fully in frame and 3–4 services fit per screen.
4. **Why Choose Shaarmika's Bridal Studio** — dark gradient panel + photo, stat row, 6 reason cards
5. Bridal packages (Silver / Gold / Platinum)
6. Portfolio wall (masonry with alternating arch crops)
7. How it works (4 steps)
8. Bride stories
9. **Find Us Online** — Google Business Profile and Justdial cards with the real platform marks, linking out to each profile (credibility + outbound authority)
10. Service areas (local SEO)
11. FAQ (`<details>`, exclusive accordion)
12. Booking CTA band
13. Footer with full NAP and the artist credit (the Services column was removed — the nav already links to it)

Sticky header, floating Enquire/Instagram buttons on desktop. On phones those float buttons are hidden (they covered the copy) — a sticky "Check My Date" bar jumps to the form instead.

## Contact policy: form only

**The site publishes no phone number and no WhatsApp link.** Every booking CTA (header, hero, packages, floating buttons, mobile bar, booking band, footer) is a plain link to `#book`, and `components/EnquiryModal.tsx` — mounted once in `app/layout.tsx` — catches those clicks and opens the enquiry form (`components/EnquiryForm.tsx`) as a pop-up: a centred card on desktop, a bottom sheet on phones. Package buttons carry `data-package="Gold"` etc. so the form opens with that package selected, and any link ending in `#book` opens the pop-up on load. To add a new CTA, link it to `bookHref` (or give any element `data-enquire`). Do not reintroduce `tel:` or `wa.me` links, a `telephone` in JSON-LD, or phone numbers in `llms.txt`.

### How a submission reaches the Google Sheet

```
EnquiryForm (pop-up) ──POST /api/enquiry──▶ app/api/enquiry/route.ts ──▶ Apps Script web app ──▶ "Enquiries" tab
```

- `app/api/enquiry/route.ts` validates the fields, normalises Indian mobiles to `+91 98765 43210`, drops bots (hidden honeypot field, sub-2.5s submissions), rate-limits to 5 enquiries per IP per 10 minutes, and rejects cross-site posts.
- It forwards the row to a Google Apps Script web app with a shared secret. The script URL and secret live only in server env vars, so nobody can write to the sheet from the browser.
- `scripts/google-sheet-enquiries.gs` appends the row (Received at, Name, Mobile, Event date, Package type, Page, Came from, Status=New), stores anything formula-like as plain text, and can optionally email the studio on every enquiry (`NOTIFY_EMAIL`).
- A successful submit fires a GA4 `generate_lead` event — mark it as a key event in GA4 to count bookings per page.

### Setup (once)

1. Create a Google Sheet in the studio's Google account.
2. **Extensions → Apps Script**, paste in `scripts/google-sheet-enquiries.gs`, set `SECRET` to a long random string (and `NOTIFY_EMAIL` if wanted), save.
3. Run the `setup` function once and approve Google's permission prompt (it is your own script, on your own sheet).
4. **Deploy → New deployment → Web app**, *Execute as: Me*, *Who has access: Anyone*. Copy the `/exec` URL.
5. Railway → Variables: `GOOGLE_SHEETS_WEBHOOK_URL` = that URL, `GOOGLE_SHEETS_WEBHOOK_SECRET` = the same secret. Redeploy.
6. Submit a test enquiry on the live site and check the row appears.

Until both variables are set the form shows "Enquiries are temporarily unavailable" and nothing is saved — set them **before** deploying this change. After editing the script, publish it via *Deploy → Manage deployments → Edit → New version*; saving alone does not update the live web app.

## The SEO silo

Five pillars, each owning its clusters. Every page is authored as data in `lib/pages/` and rendered by one route, so the design stays identical while the copy stays specific to each search intent.

```
/chennai/bridal-makeup-artist/      ← pillar 1, the money page
   ├── hd-bridal-makeup             ├── traditional-bridal-makeup
   ├── airbrush-bridal-makeup       ├── south-indian-bridal-makeup
   └── natural-bridal-makeup        └── tamil-bridal-makeup

/chennai/wedding-makeup-artist/     ← pillar 2
   ├── engagement-makeup-artist     ├── baby-shower-makeup-artist
   ├── reception-makeup-artist      ├── bridesmaid-makeup-artist
   └── party-makeup-artist          └── wedding-guest-makeup-artist

/chennai/bridal-hair-stylist/       ← pillar 3
   ├── bridal-hairstyles            ├── bridal-braid-hairstyles
   ├── south-indian-bridal-hairstyles
   ├── bridal-bun-hairstyles        └── bridal-hair-extensions

/chennai/bridal-styling/            ← pillar 4
   ├── bridal-saree-draping         ├── bridal-jewellery-setting
   └── madisar-saree-draping        └── bridal-dupatta-draping

/chennai/bridal-makeup-price/       ← pillar 5, single page by design
```

**Interlinking is derived, not hand-maintained** — add a cluster to `lib/pages/*` and it appears everywhere automatically:

- **Header** — `navTree()` builds a dropdown per pillar (desktop: hover/focus panel with an "All …" lead link and the clusters in two columns; mobile: a chevron accordion inside the burger, one section open at a time, scrollable). Pricing has no dropdown because it has no clusters.
- **Footer** — an Explore column of pillars plus a four-column silo map listing every cluster, so any cluster is one click from any page.
- **In-page** — `linksFor()` sends pillars down to their clusters, clusters up to their pillar and sideways to siblings, with `related` adding the cross-silo links.
- **Breadcrumbs** mirror the same hierarchy and feed `BreadcrumbList` schema.

That works out to roughly **70 internal links per page** (32 in the header, 31 in the footer, plus the in-page block).

**Three deliberate omissions**, following the strategy brief:
- **No waterproof-makeup page.** Long-wear is a property of the makeup, not a service — it is the editorial section on the bridal makeup pillar instead.
- **No muhurtham page.** Covered inside Tamil Bridal Makeup until Search Console shows independent demand.
- **No package/HD-price/airbrush-price split.** All of it lives on the single pricing page; splitting it would cannibalise the same query three ways.

Each landing page carries: hero with breadcrumb + credibility strip, a six-card value grid, an editorial split with a sticky image and numbered detail, a four-item fact strip, the portfolio wall, **eight FAQs in two columns**, the interlink block, and the booking band.

## SEO

- One `<h1>`, descriptive `<h2>`s per section, alt text on all 21 images
- **Titles ≤ 60 chars, CTR-led.** Landing pages use `title: { absolute: … }` so the `%s | Brand` template is *not* appended — 27 characters of brand name was pushing every title past the SERP cut-off. The brand appears in the **home page title only**, where it is mandatory.
- **Every description carries the brand name** and sits at 135–154 chars. All 29 titles and descriptions are unique — no duplicates.
- `title` / `description` / canonical / OpenGraph / Twitter card in `app/layout.tsx`
- JSON-LD: `BeautySalon` + `LocalBusiness` (address, geo, hours, `sameAs`, `makesOffer`, package `OfferCatalog`), `WebSite`, `FAQPage`, plus `Service` + `FAQPage` + `BreadcrumbList` on every landing page and `Person` on About
- `trailingSlash: true` — `/chennai/<slug>/` is the single canonical URL shape
- `app/sitemap.ts` lists all 29 URLs and gives pillars a higher priority (0.9) than their clusters (0.7)
- Local-intent copy throughout: Kundrathur, Chennai, muhurtham, jadai alangaram, Kanjivaram draping, plus a 20-area service list

## Performance

Measured on the production build: 28 KB HTML (gzip), 142 KB JS, 9 KB CSS, 76 KB fonts, and only **2 images (~50 KB, AVIF)** above the fold. Everything is statically prerendered; only the header, services hover and scroll-reveal ship client JS.

**Icons:** lucide-react adds ~1 KB to the bundle (tree-shaken to the 18 glyphs actually used).

**Scroll reveal is fail-safe.** `Reveal` shows content immediately if it is already in the viewport, falls back to a 1.2s timer if IntersectionObserver never delivers a callback, and CSS reveals everything under `@media (scripting: none)`. Content must never stay invisible because JS did not run.

### Images: local by default, Cloudinary optional

`next/image` goes through `lib/image-loader.ts`:

- **No env var set (default)** — Next's own optimizer serves `public/img/`. Nothing to configure.
- **`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` set** — every image is served from the Cloudinary CDN with `f_auto,q_<n>,w_<n>,c_limit,dpr_auto`, so browsers negotiate AVIF/WebP at the edge.

To switch on Cloudinary:

1. **Get the three values** from cloudinary.com → *Settings → API Keys*: **Cloud name**, **API Key**, **API Secret**.
2. **Fill in `.env.local`** (already created, gitignored):
   ```
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
   NEXT_PUBLIC_CLOUDINARY_FOLDER=shaarmika
   CLOUDINARY_API_KEY=123456789012345
   CLOUDINARY_API_SECRET=xxxxxxxxxxxxxxxxxxxxxx
   ```
3. **Upload** — `npm run upload:images` (24 files into the `shaarmika` folder; idempotent, so re-running only adds what is missing).
4. **Verify** — `npm run check:images` fetches three real URLs and reports pass/fail.
5. **Restart** the dev server. `next.config.ts` reads the env var at startup, so a restart is required — HMR will not pick it up.
6. **Deploy** — set only `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` and `NEXT_PUBLIC_CLOUDINARY_FOLDER` in the hosting environment. The API key and secret are **not** needed at runtime; they are only for the upload script.

The API secret never reaches the browser and never needs to be shared with anyone. To roll back, blank out the cloud name and restart — images return to being served locally.

**On image quality:** the source photos in `Assets/` are WhatsApp-compressed at 912×1368 (~100 KB each), which is the hard ceiling on sharpness. `public/img/` now holds near-lossless re-encodes at native resolution (quality 95, no resizing) so `next/image` only compresses once instead of twice. To go sharper than this you need the **original files from the photographer** — drop them into `Assets/` at the same names and re-run the conversion.

---

## ⚠️ Before launch — content to confirm with the client

Search the codebase for `TODO(client)`. Specifically:

1. **NAP mismatch — action needed.** The site now spells the brand **"Shaarmika's Bridal Studio"** as requested. The client's own price poster, Google Business Profile and Justdial listing all still say **"Shaarmika"** (double-a), and the Instagram handle is `@shaarmika_bridal_studio`. Google matches a local business partly on name consistency across the web, so **either rename those profiles to "Shaarmika's" or revert the site** — leaving them different will weaken local ranking. The Instagram / Justdial / Google URLs in `lib/site.ts` were deliberately left untouched because they are live third-party links.
2. **Artist portrait.** The About page and the footer show a `TS` monogram instead of a photo. Add `public/img/artist-thulasi.jpg` and set `artist.photo` in `lib/site.ts`. The bridal photo on the About page is captioned as client work, not as Thulasi.
3. **Domain.** `site.url` in `lib/site.ts` is a placeholder (`shaarmikasbridalstudio.com`). It feeds canonical, OG and sitemap URLs.
4. **Exact street address.** Currently "Near P.G. Apartments (Back Side), Kundrathur — 600069", taken from the Justdial listing. Needs the real door number.
5. **Map coordinates.** `contact.geo` is approximate for Kundrathur — replace with the real pin from Google Maps.
6. **Opening hours.** "7 AM – 9 PM daily" is assumed; confirm and update both `contact.hours` and the JSON-LD in `app/layout.tsx`.
7. **Bride count.** "500+ brides" in `stats` (`lib/site.ts`) is a placeholder — put the real figure in or remove that tile. The "5+ years" tile now matches Thulasi's stated experience.
8. **Reviews.** `lib/reviews.ts` holds the 10 Google reviews transcribed from
   the Business Profile, and `aggregate` is 4.9 / 12 to match it. Two of the 12
   are not transcribed — one is truncated behind Google's "More" link, one was
   not captured. Add them when convenient; the count stays 12 either way,
   because the aggregate describes the profile, not the file.

   Never edit review text for tone, grammar or length: `Review` markup asserts
   a named person wrote those words. Never raise `aggregate` above what the
   profile shows.

   Note: Google does not render star snippets for a business marking up reviews
   of *itself*, so do not expect rich-result stars. The markup still matters for
   assistants and AI search, which is what `/llms.txt` is also aimed at.
9. **Platform ratings.** The hero credibility strip and the Find Us Online cards deliberately carry **no rating numbers** — the mechanism is built but the values are empty. Fill `rating` and `count` in `heroPlatforms` (`lib/site.ts`) once the profiles have settled scores, and add `aggregateRating` to the JSON-LD at the same time. Never a made-up figure.
   *(The competitor reference showed "4.9 / 2500+ clients" style cards — that pattern is supported, it just needs real numbers.)*
10. **Justdial "Listed since 2025".** Taken from the listing URL's date stamp — confirm before launch.
11. **Package inclusions.** Taken from the client's own price poster (₹7,999 / ₹9,999 / ₹14,999). Confirm they are current.
12. **Photo consent.** 21 client photos are published. Confirm the brides have agreed to their images being used on the website.
13. **Landing-page phasing.** All 21 clusters are live. If you would rather launch gradually, the highest-value ones are `south-indian-bridal-hairstyles`, `tamil-bridal-makeup`, `hd-bridal-makeup` and `bridal-makeup-price` — the rest can be held back by removing them from their pillar's array in `lib/pages/`.
14. **Madisar page.** `/chennai/madisar-saree-draping/` assumes Iyer *and* Iyengar madisar are genuinely offered. If not, delete the page and fold the content into `bridal-saree-draping` rather than leaving a thin page live.
15. **Higher-resolution photos.** Ask the photographer for the originals — the WhatsApp copies cap hero sharpness (see the Performance note above).
16. **Instagram glyph.** lucide 1.x ships no Instagram mark, so the floating Instagram button uses `Aperture` as a stand-in. Google and Justdial use their real marks (`components/PlatformLogos.tsx`); an Instagram SVG can be added there the same way if you want it.
