import type { PageInput } from "./types";

/**
 * Pillar 5 — Pricing.
 *
 * Deliberately ONE page. Splitting into /bridal-makeup-packages/,
 * /hd-makeup-price/ and /airbrush-makeup-price/ would cannibalise itself —
 * all three target the same intent and would compete for the same query.
 * Everything lives here until Search Console shows genuinely independent
 * demand for a package-specific page.
 */
export const pricingPages: PageInput[] = [
  {
    slug: "bridal-makeup-price",
    kind: "pillar",
    nav: "Bridal Makeup Price",
    title:
      "Bridal Makeup Price in Chennai — Packages from ₹7,999",
    description:
      "Bridal makeup price in Chennai — Shaarmika's Bridal Studio lists every rate: HD, airbrush, hair, draping, trial and travel. Packages from ₹7,999.",

    eyebrow: "Pricing",
    h1: "Bridal Makeup Price",
    h1Accent: "in Chennai",
    intro:
      "Every rate we charge, published. Makeup, hair and draping are bundled into one price so you are not negotiating add-ons while your mehendi is still drying.",
    points: [
      "Packages from ₹7,999",
      "Hair & draping included",
      "No travel charge in Chennai",
      "Quoted before you confirm",
    ],
    heroImage: "/img/bridal-packages-poster.jpg",
    heroAlt:
      "Bridal makeup price list in Chennai — Shaarmika's Bridal Studio packages from ₹7,999",

    valueEyebrow: "What Costs What",
    valueTitle: "Rates, openly",
    valueAccent: "listed",
    valueLead:
      "Most studios will not quote until you call. Here is ours in full — the three bridal packages, and what the individual services cost when booked on their own.",
    values: [
      {
        icon: "rupee",
        title: "Silver — ₹7,999",
        text: "Bridal HD makeup, bridal hairstyle and saree or lehenga draping, done at your venue. Suits a registrar wedding or a single-ceremony day.",
      },
      {
        icon: "sparkle",
        title: "Gold — ₹9,999",
        text: "Premium HD or airbrush makeup, advanced hairstyle, draping, plus a pre-bridal facial and premium lashes. Our most-booked package.",
      },
      {
        icon: "palette",
        title: "Platinum — ₹14,999",
        text: "Signature glass-skin makeup, advanced hairstyle, full draping, hair extensions and premium lashes, a bridal jewellery set, and the groom's makeover.",
      },
      {
        icon: "user",
        title: "Engagement & reception",
        text: "From ₹7,999 per function, including makeup, hair and draping. Booked together with the wedding day, multi-function weddings are quoted as one lower total.",
      },
      {
        icon: "clock",
        title: "Family, bridesmaids & guests",
        text: "Priced per person and well below bridal rates. Party, baby shower and guest bookings are quoted on the day you ask, with no obligation.",
      },
      {
        icon: "van",
        title: "Travel — ₹0 in Chennai",
        text: "No travel charge anywhere inside Chennai city limits. Outstation weddings are quoted separately and always before you confirm.",
      },
    ],

    featureEyebrow: "The Fine Print",
    featureTitle: "What is not on the",
    featureAccent: "price list",
    featureLead:
      "The charges that surprise brides elsewhere. Here is our position on each, in writing, before you book.",
    featureList: [
      {
        label: "Trial charges",
        text: "A trial is included with Gold and Platinum. On Silver it can be added for an agreed amount, quoted upfront — never charged automatically.",
      },
      {
        label: "Early morning starts",
        text: "No surcharge. A 2 or 3 AM start for a morning muhurtham is normal work for us, not an exception we bill for.",
      },
      {
        label: "Second look on the same day",
        text: "A reception look after the muhurtham is quoted with your package before you confirm. It is never added to the bill afterwards.",
      },
      {
        label: "Flowers and jewellery",
        text: "Flowers come from your florist. Jewellery is yours or rented, except in Platinum which includes one set. We do not mark either up.",
      },
      {
        label: "Outstation travel",
        text: "Weddings outside Chennai are quoted with travel and accommodation stated separately, so you can see exactly what the travel portion costs.",
      },
    ],
    featureImage: "/img/hero-bridal-makeup-artist-chennai.jpg",
    featureAlt: "Bride styled by Shaarmika's Bridal Studio, Chennai — bridal package work",

    facts: [
      { k: "Packages from", v: "₹7,999" },
      { k: "Most booked", v: "Gold ₹9,999" },
      { k: "Travel in Chennai", v: "₹0" },
      { k: "Advance to hold", v: "Agreed upfront" },
    ],

    faqs: [
      {
        q: "How much does bridal makeup cost in Chennai?",
        a: "Our packages are ₹7,999 for Silver, ₹9,999 for Gold and ₹14,999 for Platinum. All three include bridal makeup, hairstyling and saree or lehenga draping together, done at your home or venue.",
      },
      {
        q: "What is the difference between the three packages?",
        a: "Silver covers HD makeup, hairstyle and draping. Gold adds a premium base, a pre-bridal facial and premium lashes. Platinum adds hair extensions, a bridal jewellery set and the groom's makeover on top of that.",
      },
      {
        q: "Does the price include hairstyling and saree draping?",
        a: "Yes, in every package. Makeup, hair and draping are treated as one job rather than three separately billed services, which is why the packages are quoted as a single figure.",
      },
      {
        q: "Is HD or airbrush makeup more expensive?",
        a: "Neither changes the package price on its own. Airbrush comes as standard with Gold and Platinum; on Silver it can be added for an agreed difference quoted before you confirm.",
      },
      {
        q: "Do you charge for a makeup trial?",
        a: "A trial is included with Gold and Platinum. On the Silver package it can be added for an agreed amount, and we will tell you that amount before you book rather than after.",
      },
      {
        q: "Do you charge travel or early morning fees?",
        a: "There is no travel charge anywhere inside Chennai city limits, and no surcharge for early morning starts — a 3 AM start for a muhurtham is normal. Outstation weddings are quoted separately with travel stated openly.",
      },
      {
        q: "How much is makeup for family members and bridesmaids?",
        a: "It is priced per person and sits well below the bridal rate. Tell us how many people at booking and you will have a firm total before you confirm — nothing is added on the day.",
      },
      {
        q: "How much advance is needed to hold a date?",
        a: "An advance holds your date and is agreed when you book, along with the balance schedule. Both are confirmed in writing on WhatsApp so there is a record you can refer back to.",
      },
    ],
    related: [
      "bridal-makeup-artist",
      "wedding-makeup-artist",
      "hd-bridal-makeup",
      "airbrush-bridal-makeup",
    ],
  },
];
