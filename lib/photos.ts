/**
 * What is actually in each photograph.
 *
 * Every description here was written by looking at the file, not inferred from
 * its filename — several filenames are misleading (`groom-family-makeover.jpg`
 * has no groom in it, `muhurtham-bridal-look.jpg` is green rather than red).
 *
 * Alt text is assembled as `description — page context`. The description says
 * what a screen-reader user needs to hear; the context is the search intent of
 * the page the photo happens to be on. Splitting it this way means the shared
 * gallery is unique on all 29 pages without any page repeating a keyword
 * inside its own descriptions.
 */

const PHOTOS: Record<string, string> = {
  "/img/hero-bridal-makeup-artist-chennai.jpg":
    "Bride in a blue Kanjivaram with a green zari border, emerald kundan choker, maang tikka and a loose side braid",
  "/img/hero-traditional-bridal-look.jpg":
    "Bride in a magenta cotton silk saree with a navy peacock border, layered Lakshmi temple necklaces, oddiyanam and a sleek centre-parted bun",
  "/img/bridal-hd-makeup.jpg":
    "Close portrait of a bride in a green embroidered blouse and blue Kanjivaram, wearing a kundan choker and emerald maang tikka over a matte HD base",
  "/img/muhurtham-bridal-look.jpg":
    "Bride in a light green Kanjivaram with a wide gold border, temple haaram, gold waist belt and a low jasmine-set bun",
  "/img/engagement-makeup.jpg":
    "Bride looking down in a red checked silk saree and green zari blouse, wearing layered antique gold haarams, jhumkas and jasmine at the bun",
  "/img/reception-makeup.jpg":
    "Bride in a red Kanjivaram with a green and gold border, kundan choker, long temple haaram and a soft twisted bun",
  "/img/party-makeup.jpg":
    "Guest look in a light green Kanjivaram with a gold zari border, kundan choker, long haaram and a polished updo",
  "/img/baby-shower-makeup.jpg":
    "Valaikappu guest in a magenta cotton silk saree with a navy border, gold temple jewellery, oddiyanam and a smooth centre-parted bun",
  "/img/groom-family-makeover.jpg":
    "Family function look in a magenta cotton silk saree with a navy zari border, layered gold temple necklaces, gold bangles and a soft bun",
  "/img/bridal-hairstyling-braid.jpg":
    "Back view of a bridal braid laced with a white pearl chain, finished with a jasmine and red rose bun ornament, over a red and green Kanjivaram",
  "/img/hairstyling-messy-braid.jpg":
    "Back view of a loose textured bridal braid pinned with small pearl flowers, worn with a green embroidered blouse and blue Kanjivaram",
  "/img/jadai-alangaram-flower-work.jpg":
    "Full jadai alangaram on a blue and purple silk saree — blue orchids and jasmine framing a gold Lakshmi pendant, with pallakku dolls and kunjalam down the braid",
  "/img/saree-draping-kanjivaram.jpg":
    "Bride in a light green Kanjivaram pleated and pinned with a gold zari border, kundan choker, temple haaram and a gold waist belt",
  "/img/saree-draping-service.jpg":
    "Full-length view of a light green Kanjivaram drape with even pleats, a set pallu and a gold waist belt holding the fall in place",
  "/img/bridal-packages-poster.jpg":
    "Shaarmika's Bridal Studio package card listing the Silver, Gold and Platinum Luxury bridal packages with their inclusions and prices",
  "/img/bride-portfolio-01.jpg":
    "Bride in a mustard silk saree with a red and gold border, Lakshmi temple necklaces, mehendi to the elbow, maang tikka and jasmine at the bun",
  "/img/bride-portfolio-02.jpg":
    "Guest in a champagne sequinned lehenga with a matching dupatta, silver choker, maang tikka and half-tied waves",
  "/img/bride-portfolio-03.jpg":
    "Back view of a champagne sequinned lehenga and a half-up hairstyle of long curled waves pinned with a pearl bow",
  "/img/bride-portfolio-04.jpg":
    "Back view of a bun dressed in white jasmine and red roses, with a pallakku doll garland running the length of the braid over a green and maroon silk saree",
  "/img/bride-portfolio-05.jpg":
    "Back view of a bridal braid on a mustard silk saree, decorated with jasmine, pink roses, a jewelled rakodi, gold jadai billai plates and kunjalam tassels",
  "/img/bride-portfolio-06.jpg":
    "Bride with folded hands in a teal Kanjivaram and gold-worked blouse, wearing a layered temple haaram, maang tikka and half-tied hair",
  "/img/bride-portfolio-07.jpg":
    "Back view of a fishtail bridal braid set with a jasmine crescent, worn with a navy silk saree and a copper zari blouse",
  "/img/bride-portfolio-08.jpg":
    "Back view of a fishtail braid threaded with purple and white baby's breath, worn with a magenta silk saree and teal embroidered blouse at a wedding hall",
  "/img/bride-portfolio-09.jpg":
    "Back view of a segmented bubble braid tied with jasmine at every section, on a yellow blouse and purple pattu pavadai",
};

/** Fallback keeps a missing entry from silently shipping an empty alt. */
const GENERIC = "Bridal work by Shaarmika's Bridal Studio";

export function photoDescription(src: string): string {
  return PHOTOS[src] ?? GENERIC;
}

/**
 * Alt text for a photo shown in a shared section (the gallery, the hero's
 * second frame). `context` is the page's own keyword phrase, so the same
 * photograph reads differently on the hair page and the draping page without
 * either description becoming untrue.
 */
export function photoAlt(src: string, context: string): string {
  return `${photoDescription(src)} — ${context}`;
}

/**
 * The phrase each page appends. These are the search terms the page is written
 * for, kept in one place so the alt text and the copy cannot drift apart.
 */
export const PAGE_CONTEXT: Record<string, string> = {
  /* pillar: bridal makeup */
  "bridal-makeup-artist": "bridal makeup artist in Chennai",
  "hd-bridal-makeup": "HD bridal makeup in Chennai",
  "airbrush-bridal-makeup": "airbrush bridal makeup in Chennai",
  "natural-bridal-makeup": "natural bridal makeup in Chennai",
  "traditional-bridal-makeup": "traditional bridal makeup in Chennai",
  "south-indian-bridal-makeup": "South Indian bridal makeup in Chennai",
  "tamil-bridal-makeup": "Tamil bridal makeup in Chennai",

  /* pillar: wedding makeup */
  "wedding-makeup-artist": "wedding makeup artist in Chennai",
  "engagement-makeup-artist": "engagement makeup in Chennai",
  "reception-makeup-artist": "reception makeup in Chennai",
  "party-makeup-artist": "party makeup in Chennai",
  "baby-shower-makeup-artist": "baby shower makeup in Chennai",
  "bridesmaid-makeup-artist": "bridesmaid makeup in Chennai",
  "wedding-guest-makeup-artist": "wedding guest makeup in Chennai",

  /* pillar: bridal hair */
  "bridal-hair-stylist": "bridal hair stylist in Chennai",
  "bridal-hairstyles": "bridal hairstyles in Chennai",
  "south-indian-bridal-hairstyles": "South Indian bridal hairstyles in Chennai",
  "bridal-bun-hairstyles": "bridal bun hairstyles in Chennai",
  "bridal-braid-hairstyles": "bridal braid hairstyles in Chennai",
  "bridal-hair-extensions": "bridal hair extensions in Chennai",

  /* pillar: bridal styling */
  "bridal-styling": "bridal styling in Chennai",
  "bridal-saree-draping": "bridal saree draping in Chennai",
  "madisar-saree-draping": "madisar saree draping in Chennai",
  "bridal-jewellery-setting": "bridal jewellery setting in Chennai",
  "bridal-dupatta-draping": "bridal dupatta draping in Chennai",

  /* pillar: pricing */
  "bridal-makeup-price": "bridal makeup packages in Chennai",
};

/** Context for the pages that are not part of the /chennai/ silo. */
export const HOME_CONTEXT = "bridal services in Chennai";
export const HUB_CONTEXT = "bridal services in Chennai";
export const ABOUT_CONTEXT = "Shaarmika's Bridal Studio, Kundrathur";

export function contextFor(slug: string): string {
  return PAGE_CONTEXT[slug] ?? HOME_CONTEXT;
}
