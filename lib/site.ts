/**
 * Single source of truth for every piece of business content on the site.
 * Edit here — nothing is hard-coded inside components.
 */

export const site = {
  name: "Shaarmika's Bridal Studio",
  legalName: "Shaarmika's Beauty Parlour & Bridal Studio",
  tagline: "Bridal Studio in Kundrathur, Chennai",
  // Canonical host. `www` rather than the bare domain because GoDaddy cannot
  // host a CNAME/ALIAS on the root; the apex 301s here via GoDaddy Forwarding.
  // This feeds every canonical, OpenGraph URL and sitemap entry — changing it
  // later moves every canonical, so treat it as fixed.
  url: "https://www.shaarmikasbridalstudio.in",
  locale: "en_IN",
} as const;

export const contact = {
  // phones[0] is the primary line — it drives the top bar, header, hero CTA,
  // floating call button, mobile bar and the order of the JSON-LD telephone list.
  phones: [
    { display: "+91 73389 44679", tel: "+917338944679" },
    { display: "+91 90031 16040", tel: "+919003116040" },
  ],
  whatsapp: "919003116040",
  whatsappMessage:
    "Hi Shaarmika's Bridal Studio! I'd like to check your availability and bridal package details.",
  // TODO(client): confirm the exact door number / street before launch.
  address: {
    street: "Near P.G. Apartments (Back Side)",
    locality: "Kundrathur",
    region: "Tamil Nadu",
    city: "Chennai",
    postalCode: "600069",
    country: "IN",
  },
  // Kundrathur, Chennai — approximate studio coordinates.
  geo: { lat: 12.9955, lng: 80.0954 },
  hours: "Mon–Sun · 7:00 AM – 9:00 PM (early muhurtham slots on request)",
  social: {
    instagram: "https://www.instagram.com/shaarmika_bridal_studio",
    google: "https://share.google/X4GT1TK1hI3bRofnC",
    justdial:
      "https://www.justdial.com/Chennai/ShaarmikaS-Beauty-Parlour-Bridel-Studio-Near-P-Dot-G-Appartment-Back-Side-Kundrathur/044PXX44-XX44-250821155513-Y2I7_BZDET",
  },
} as const;

export const waLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`;
export const telLink = `tel:${contact.phones[0].tel}`;

/* ------------------------------------------------------------------ */
/* The artist                                                          */
/* ------------------------------------------------------------------ */

export const artist = {
  name: "Thulasi S",
  initials: "TS",
  role: "Founder & Lead Makeup Artist",
  credential: "Certified Makeup Artist",
  experience: "5+ years",
  // TODO(client): add a portrait of Thulasi at /public/img/artist-thulasi.jpg
  // and set `photo` to it. Until then the page shows a monogram rather than
  // passing off a client photo as hers.
  photo: "",
  intro:
    "Thulasi S is a certified makeup artist with over five years behind the chair, and the person who actually does your face on the wedding morning.",
  bio: [
    "Thulasi trained formally as a makeup artist and has spent the last five years working Chennai weddings — most of them on location, in halls and homes rather than a studio with controlled lighting. That is where the craft is really tested: a base that behaves in December humidity, a braid that survives a garland exchange, pleats that stay sharp through a four-hour ceremony.",
    "She started Shaarmika's Bridal Studio in Kundrathur to do the whole job herself instead of handing brides between three vendors. Makeup, hair and draping are one continuous piece of work, and keeping them under one pair of hands is why the look still holds at 11 PM.",
    "Every trial, every wedding morning and every touch-up between ceremonies is run by Thulasi. There are no trainee handovers and no last-minute substitutes — the artist you meet is the artist who shows up.",
  ],
  skills: [
    "HD & airbrush bridal makeup",
    "Jadai alangaram & bridal braid work",
    "Kanjivaram, half-saree & lehenga draping",
    "Hair extensions & volume bun styling",
    "Pre-bridal facials, de-tan & lash work",
    "Groom grooming & family makeup",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const heroPoints = [
  "We come to you",
  "HD & airbrush finish",
  "Same artist all day",
  "No travel charges",
] as const;

/**
 * Compact platform strip shown in the hero.
 * TODO(client): once the profiles have a settled rating, fill in `rating` and
 * `count` — the strip then renders stars + the score instead of the plain
 * label. Leave them empty rather than inventing a number.
 */
export const heroPlatforms = [
  { key: "google", name: "Google", label: "Reviewed on Google", rating: "", count: "" },
  { key: "justdial", name: "Justdial", label: "Listed on Justdial", rating: "", count: "" },
] as const;

// TODO(client): confirm these figures, then remove this note.
export const heroProof = [
  { num: "₹7,999", label: "Bridal packages from" },
  { num: "6+", label: "Services in-house" },
  { num: "100%", label: "At your venue" },
] as const;

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  id: string;
  title: string;
  blurb: string;
  tags: string[];
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    id: "bridal-makeup",
    title: "Bridal HD & Airbrush Makeup",
    blurb:
      "Muhurtham, reception or nikah — a long-wear base matched to your skin tone in daylight, built to survive garlands, camera flash and a 14-hour Chennai wedding day.",
    tags: ["Muhurtham", "Reception", "Nikah", "Christian bridal"],
    image: "/img/bridal-hd-makeup.jpg",
    alt: "South Indian bride in a green silk blouse with HD bridal makeup by Shaarmika's Bridal Studio, Chennai",
  },
  {
    id: "hairstyling",
    title: "Bridal Hairstyling & Jadai Alangaram",
    blurb:
      "Traditional jadai alangaram with real flowers, temple braid work, messy braids and volume buns — set with extensions so the shape holds from morning rituals to the last photo.",
    tags: ["Jadai alangaram", "Braid work", "Bun styling", "Hair extensions"],
    image: "/img/bridal-hairstyling-braid.jpg",
    alt: "Traditional South Indian bridal braid with jasmine and rose jadai alangaram styled in Chennai",
  },
  {
    id: "draping",
    title: "Saree & Lehenga Draping",
    blurb:
      "Kanjivaram, half-saree, Gujarati and lehenga draping pinned to your body shape — pleats that stay sharp whether you are sitting for the homam or dancing at the reception.",
    tags: ["Kanjivaram", "Half saree", "Lehenga", "Pleat setting"],
    image: "/img/saree-draping-service.jpg",
    alt: "Bride in a green Kanjivaram silk saree professionally draped by Shaarmika's Bridal Studio",
  },
  {
    id: "engagement",
    title: "Engagement & Reception Makeup",
    blurb:
      "A lighter, glass-skin finish for the day you meet both families — glowy in person, crisp on camera, and easy to refresh yourself between the ring exchange and dinner.",
    tags: ["Engagement", "Reception", "Glass skin", "Soft glam"],
    image: "/img/engagement-makeup.jpg",
    alt: "Engagement makeup look with soft glam finish created by Shaarmika's Bridal Studio, Chennai",
  },
  {
    id: "party",
    title: "Party, Baby Shower & Function Makeup",
    blurb:
      "Valaikappu, puberty function, birthday or sangeet — a fresh look for you and the family, done at home so nobody loses half a day travelling to a salon.",
    tags: ["Valaikappu", "Puberty function", "Sangeet", "Birthday"],
    image: "/img/baby-shower-makeup.jpg",
    alt: "Baby shower and function makeup look by Shaarmika's Bridal Studio in Kundrathur, Chennai",
  },
  {
    id: "pre-bridal",
    title: "Pre-Bridal, Groom & Family Makeover",
    blurb:
      "Facials, de-tan, threading and lash work in the weeks before, plus groom grooming and mother-of-the-bride makeup on the day — one team handling the whole family.",
    tags: ["Pre-bridal facial", "De-tan", "Groom makeover", "Family makeup"],
    image: "/img/groom-family-makeover.jpg",
    alt: "Family and groom makeover session by Shaarmika's Bridal Studio bridal makeup team in Chennai",
  },
];

/* ------------------------------------------------------------------ */
/* Why choose                                                          */
/* ------------------------------------------------------------------ */

// TODO(client): confirm the bride count. The years figure matches Thulasi's
// 5+ years of experience.
export const stats = [
  { n: "5", suffix: "+", t: "Years doing Chennai weddings" },
  { n: "500", suffix: "+", t: "Brides styled on their big day" },
  { n: "20", suffix: "+", t: "Areas covered across Chennai" },
  { n: "₹0", suffix: "", t: "Travel charge inside city limits" },
];

export type Reason = {
  icon: IconName;
  title: string;
  text: string;
};

export const reasons: Reason[] = [
  {
    icon: "user",
    title: "Your artist never changes",
    text: "No last-minute substitutes and no trainee handovers. Whoever runs your trial is the person standing behind you on the wedding morning.",
  },
  {
    icon: "van",
    title: "We travel to you",
    text: "Kundrathur, Porur, Tambaram, Poonamallee and beyond — the full kit comes to your home, hall or hotel room. No travel charge inside city limits.",
  },
  {
    icon: "drop",
    title: "Built for Chennai humidity",
    text: "Waterproof, transfer-resistant bases and setting sprays tested in real Tamil Nadu heat, so your look survives the mandap, not just the mirror.",
  },
  {
    icon: "palette",
    title: "Matched to your skin tone",
    text: "Shades are mixed to your undertone in natural light. You look like the best version of yourself in photos — never a shade lighter than your neck.",
  },
  {
    icon: "clock",
    title: "Muhurtham timing we keep",
    text: "Early morning slots from 4 AM, a written getting-ready schedule, and enough buffer that you are never the reason the ceremony starts late.",
  },
  {
    icon: "rupee",
    title: "One clear price, upfront",
    text: "Packages cover makeup, hairstyling and draping together. What you are quoted is what you pay — no add-ons discovered on the wedding day.",
  },
];

/* ------------------------------------------------------------------ */
/* Packages                                                            */
/* ------------------------------------------------------------------ */

export type Pkg = {
  tier: string;
  name: string;
  price: string;
  note: string;
  items: string[];
  featured?: boolean;
};

export const packages: Pkg[] = [
  {
    tier: "Silver",
    name: "Essential Bridal",
    price: "₹7,999",
    note: "Ideal for a registrar wedding or a single-ceremony day",
    items: [
      "Bridal HD makeup",
      "Bridal hairstyle",
      "Saree / lehenga draping",
      "At your venue",
    ],
  },
  {
    tier: "Gold",
    name: "Complete Muhurtham",
    price: "₹9,999",
    note: "Our most-booked package for a full muhurtham day",
    featured: true,
    items: [
      "Premium HD makeup",
      "Advanced hairstyle",
      "Saree / lehenga draping",
      "Pre-bridal facial & lashes",
      "At your venue",
    ],
  },
  {
    tier: "Platinum",
    name: "Luxury Wedding",
    price: "₹14,999",
    note: "Everything handled — bride, groom and jewellery setting",
    items: [
      "Glass-skin makeup",
      "Advanced hairstyle",
      "Full saree draping",
      "Extensions & lashes",
      "Bridal jewellery — 1 set",
      "Groom makeover",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export type Shot = { src: string; alt: string; caption: string; w: number; h: number };

export const portfolio: Shot[] = [
  { src: "/img/hero-traditional-bridal-look.jpg", alt: "Traditional South Indian bride in maroon silk saree with temple jewellery and HD makeup", caption: "Muhurtham · Kundrathur", w: 853, h: 1280 },
  { src: "/img/bridal-hairstyling-braid.jpg", alt: "Bridal braid with jasmine flowers and gold jadai billai styled in Chennai", caption: "Jadai alangaram", w: 912, h: 1368 },
  { src: "/img/saree-draping-kanjivaram.jpg", alt: "Bride in a green Kanjivaram saree with kundan jewellery, professionally draped", caption: "Kanjivaram draping", w: 853, h: 1280 },
  { src: "/img/hairstyling-messy-braid.jpg", alt: "Messy bridal braid with pearl hair pins on a blue Kanjivaram saree", caption: "Messy braid work", w: 853, h: 1280 },
  { src: "/img/bridal-hd-makeup.jpg", alt: "South Indian bride with HD bridal makeup, choker and maang tikka", caption: "Bridal HD makeup", w: 912, h: 1368 },
  { src: "/img/jadai-alangaram-flower-work.jpg", alt: "Full flower jadai alangaram with kunjalam for a traditional Tamil bride", caption: "Full flower jadai", w: 1200, h: 1600 },
  { src: "/img/party-makeup.jpg", alt: "Party makeup and hairstyling look by Shaarmika's Bridal Studio", caption: "Function look", w: 853, h: 1280 },
  { src: "/img/engagement-makeup.jpg", alt: "Engagement makeup with soft glam finish and green silk blouse", caption: "Engagement", w: 912, h: 1368 },
  { src: "/img/bride-portfolio-02.jpg", alt: "Bride styled by Shaarmika's Bridal Studio at her wedding venue in Chennai", caption: "On-location styling", w: 1066, h: 1600 },
  { src: "/img/bride-portfolio-04.jpg", alt: "Tamil bride with flower jadai and silk saree at a Chennai wedding hall", caption: "Wedding day", w: 1200, h: 1600 },
  { src: "/img/bride-portfolio-05.jpg", alt: "Bridal hairstyling and saree draping completed at the venue in Chennai", caption: "Getting ready", w: 1200, h: 1600 },
  { src: "/img/bride-portfolio-08.jpg", alt: "Bridal braid decorated with fresh flowers for a traditional Tamil wedding", caption: "Flower braid", w: 1200, h: 1600 },
];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const steps = [
  {
    title: "Tell us the date",
    text: "WhatsApp your wedding date, venue and ceremony timing. We confirm availability the same day and hold the slot for 48 hours.",
  },
  {
    title: "Trial & look planning",
    text: "We study your saree colours, jewellery and photographer's style, then run a trial so nothing on the wedding morning is a surprise.",
  },
  {
    title: "We arrive early",
    text: "The team reaches your venue ahead of schedule with the full kit, and works to a written timeline built around your muhurtham.",
  },
  {
    title: "Touch-ups till you leave",
    text: "Blotting, lip refresh and drape re-pinning between ceremonies, so the last photo of the night looks like the first.",
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials — TODO(client): replace with real Google reviews.      */
/* ------------------------------------------------------------------ */

export const testimonials = [
  {
    quote:
      "My muhurtham was at 6 in the morning and they reached by 3 AM without me having to call once. The makeup held through the homam smoke and the whole reception.",
    name: "Divya R.",
    place: "Kundrathur",
  },
  {
    quote:
      "I was worried about looking too fair in the photos because that happened at my sister's wedding. They matched my neck perfectly and the pictures came out exactly like me.",
    name: "Preethi S.",
    place: "Porur",
  },
  {
    quote:
      "They did my makeup, my mother's and my sister's at home, and still finished before time. The jadai alangaram with the flowers was the thing everyone kept asking about.",
    name: "Nandhini K.",
    place: "Tambaram",
  },
];

/* ------------------------------------------------------------------ */
/* Service areas — local SEO                                           */
/* ------------------------------------------------------------------ */

export const areas = [
  "Kundrathur", "Porur", "Poonamallee", "Mangadu", "Kovur", "Manapakkam",
  "Ramapuram", "Vadapalani", "Ashok Nagar", "West Mambalam", "Guindy",
  "Pallavaram", "Chromepet", "Tambaram", "Nandambakkam", "Sriperumbudur",
  "Iyyappanthangal", "Mugalivakkam", "Anna Nagar", "Velachery",
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const faqs = [
  {
    q: "Do you come to my home or wedding venue in Chennai?",
    a: "Yes. Every booking is on-location by default — your home, the wedding hall, the mandapam or your hotel room. We carry the full kit, lighting and a portable chair, and there is no travel charge anywhere inside Chennai city limits.",
  },
  {
    q: "How much does bridal makeup cost in Chennai?",
    a: "Our bridal packages start at ₹7,999 for the Silver package (HD makeup, hairstyle and draping), ₹9,999 for Gold, and ₹14,999 for the Platinum Luxury package which also covers hair extensions, a jewellery set and the groom's makeover. The quoted price is final — nothing is added on the wedding day.",
  },
  {
    q: "Is a makeup trial included before the wedding?",
    a: "A trial is included with the Gold and Platinum packages and can be added to Silver. We run it in daylight, photograph the result on your phone camera, and adjust the shade, lash style and hair shape until you are happy.",
  },
  {
    q: "How early do you arrive for a morning muhurtham?",
    a: "For a 5–7 AM muhurtham we usually start between 2 and 3 AM. You get a written getting-ready schedule a week before so your family, photographer and priest are all working to the same timeline.",
  },
  {
    q: "Do you use HD makeup or airbrush?",
    a: "Both — we pick based on your skin type, the venue lighting and how long the day runs. Airbrush suits oily skin and long outdoor functions; HD gives a richer, more buildable finish for indoor photography. Products are waterproof and transfer-resistant either way.",
  },
  {
    q: "How far in advance should I book?",
    a: "For peak muhurtham dates between January and March, three to six months ahead is safest. Off-season dates are often available within a few weeks. Message us with your date on WhatsApp and we will tell you honestly whether the slot is free.",
  },
  {
    q: "Do you also do makeup for the groom and family?",
    a: "Yes. Groom grooming is included in the Platinum package, and makeup for the mother of the bride, sisters and bridesmaids can be added to any package at a per-person rate agreed upfront.",
  },
];

/* ------------------------------------------------------------------ */
/* Nav                                                                 */
/* ------------------------------------------------------------------ */

// Absolute hrefs so the same nav works from /about as well as the home page.
export const nav = [
  { href: "/chennai/bridal-makeup-artist/", label: "Bridal Makeup" },
  { href: "/chennai/wedding-makeup-artist/", label: "Wedding Makeup" },
  { href: "/chennai/bridal-hair-stylist/", label: "Bridal Hair" },
  { href: "/chennai/bridal-styling/", label: "Styling" },
  { href: "/chennai/bridal-makeup-price/", label: "Pricing" },
  { href: "/about", label: "About" },
];

export const marqueeItems = [
  "Bridal HD Makeup",
  "Jadai Alangaram",
  "Kanjivaram Draping",
  "Airbrush Finish",
  "Muhurtham Ready by 5 AM",
  "Reception Glam",
  "Hair Extensions",
  "On-Location Across Chennai",
];

export type IconName =
  | "star" | "check" | "phone" | "whatsapp" | "instagram" | "arrow"
  | "pin" | "clock" | "sparkle" | "user" | "van" | "drop"
  | "palette" | "rupee" | "google" | "calendar"
  | "menu" | "close" | "chevron";
