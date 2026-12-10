import type { PageInput } from "./types";

/**
 * Pillar 1 — Bridal Makeup Artist (the primary money page) and its clusters.
 * Waterproof / long-wear is deliberately a SECTION of the pillar rather than
 * its own page: it is a property of the makeup, not a separate service.
 */
export const bridalMakeupPages: PageInput[] = [
  /* =================================================================
     PILLAR
     ================================================================= */
  {
    slug: "bridal-makeup-artist",
    kind: "pillar",
    nav: "Bridal Makeup Artist",
    title:
      "Bridal Makeup Artist in Chennai — At Your Venue, ₹7,999+",
    description:
      "Shaarmika's Bridal Studio — certified bridal makeup artist in Chennai. HD, airbrush and natural finishes at your home or venue. Packages from ₹7,999.",

    eyebrow: "Bridal Makeup",
    h1: "Bridal Makeup Artist",
    h1Accent: "in Chennai",
    intro:
      "A certified artist who comes to you, matches the base to your skin in daylight, and stays through the day so the look you approved at 6 AM is still the look in your 11 PM photographs.",
    points: [
      "HD, airbrush & natural finishes",
      "Matched in daylight, not guessed",
      "Same artist from trial to touch-up",
      "At your home, hall or hotel",
    ],
    heroImage: "/img/hero-bridal-makeup-artist-chennai.jpg",
    heroAlt:
      "Bridal makeup artist work in Chennai — bride in a blue Kanjivaram saree with HD bridal makeup and kundan jewellery",

    valueEyebrow: "What You Get",
    valueTitle: "Bridal makeup, done",
    valueAccent: "properly",
    valueLead:
      "Not a product list. These are the six things that actually decide whether a bridal look survives a Chennai wedding day.",
    values: [
      {
        icon: "palette",
        title: "Shade matched to your neck",
        text: "Foundation is mixed and checked in natural light against your jaw and neck, never under a ring light. You photograph as yourself, not a shade paler.",
      },
      {
        icon: "drop",
        title: "Built for humidity",
        text: "Waterproof, transfer-resistant bases with a setting routine tested through Chennai summers and December damp — not a formula that only behaves in an air-conditioned studio.",
      },
      {
        icon: "sparkle",
        title: "Skin prepped first",
        text: "Cleanse, exfoliate, hydrate and prime before a single drop of base. Most makeup that 'breaks' by noon failed at the prep stage, not the product stage.",
      },
      {
        icon: "user",
        title: "A trial you actually see",
        text: "The trial is photographed on your own phone in daylight and flash, so you approve what the camera sees rather than what the mirror flatters.",
      },
      {
        icon: "clock",
        title: "Touch-ups between ceremonies",
        text: "Blotting, lip refresh and lash checks between the muhurtham and the reception, so the last function of the night looks like the first.",
      },
      {
        icon: "van",
        title: "Kit comes to you",
        text: "Full kit, lighting and chair arrive at your home, mandapam or hotel room. No travel charge anywhere inside Chennai city limits.",
      },
    ],

    featureEyebrow: "Long-Wear",
    featureTitle: "Why it still holds at",
    featureAccent: "11 PM",
    featureLead:
      "Waterproof bridal makeup is not one product — it is five decisions made in order. This is the routine every bridal booking follows.",
    featureList: [
      {
        label: "Prep decides everything",
        text: "Oil control where you are oily, hydration where you are dry. A base applied over unprepped skin separates in about four hours regardless of how expensive it is.",
      },
      {
        label: "Thin layers, built up",
        text: "Two thin passes outlast one thick one. Heavy coverage is what cracks around the smile lines by the time the garlands come out.",
      },
      {
        label: "Waterproof where it counts",
        text: "Liner, mascara, lashes and brows are waterproof by default. Tears at the kanyadanam are expected, and nothing below the eye should move.",
      },
      {
        label: "Sealed, then set",
        text: "Setting powder only where you shine, then a setting spray that locks the layers together instead of sitting on top of them.",
      },
      {
        label: "A blot kit you keep",
        text: "You leave with blotting sheets and your exact lip shade, so a refresh between functions takes thirty seconds and does not need us in the room.",
      },
    ],
    featureImage: "/img/bridal-hd-makeup.jpg",
    featureAlt:
      "Long-wear bridal makeup by a Chennai bridal makeup artist — South Indian bride with HD base and kundan choker",

    facts: [
      { k: "Bridal packages from", v: "₹7,999" },
      { k: "Time on the day", v: "2.5 – 3 hrs" },
      { k: "Travel in Chennai", v: "No charge" },
      { k: "Earliest start", v: "From 3 AM" },
    ],

    faqs: [
      {
        q: "How much does a bridal makeup artist cost in Chennai?",
        a: "Our bridal packages start at ₹7,999 and include makeup, hairstyling and saree draping together. Gold is ₹9,999 and adds a pre-bridal facial and premium lashes; Platinum is ₹14,999 and adds hair extensions, a jewellery set and the groom's makeover. The quoted price is final — nothing is added on the wedding day.",
      },
      {
        q: "Do you come to my home or wedding venue?",
        a: "Yes, every booking is on-location by default. We bring the full kit, our own lighting and a portable chair to your home, the mandapam, the hall or your hotel room, and there is no travel charge anywhere inside Chennai city limits.",
      },
      {
        q: "Which is better for me — HD or airbrush?",
        a: "Airbrush suits oily skin and long outdoor functions because it sits lighter and resists sweat. HD gives richer, more buildable coverage and photographs beautifully indoors. We decide at the trial based on your skin type, the venue and how long the day runs.",
      },
      {
        q: "Will the makeup make me look fairer than I am?",
        a: "No. Shades are mixed to your undertone and checked against your neck in daylight before anything goes on your face. A face that is lighter than the neck is the single most common complaint about bridal makeup in photos, and it is entirely avoidable.",
      },
      {
        q: "Is a bridal makeup trial included?",
        a: "A trial is included with the Gold and Platinum packages and can be added to Silver. We run it in daylight, photograph the result on your own phone with and without flash, and adjust shade, lash style and eye intensity until you are happy.",
      },
      {
        q: "How early do you arrive for a morning muhurtham?",
        a: "For a 5–7 AM muhurtham we usually start between 2 and 3 AM. You get a written getting-ready schedule about a week before so your family, photographer and priest are all working to the same timeline.",
      },
      {
        q: "How far in advance should I book a bridal makeup artist?",
        a: "For peak muhurtham dates between January and March, three to six months ahead is safest. Off-season dates are often available within a few weeks. Send your date through the enquiry form and we will tell you honestly whether the slot is free.",
      },
      {
        q: "Do you do makeup for the family and the groom too?",
        a: "Yes. Groom grooming is included in the Platinum package, and makeup for the mother of the bride, sisters and bridesmaids can be added to any package at a per-person rate agreed before you confirm.",
      },
    ],
    related: ["bridal-hair-stylist", "bridal-styling", "bridal-makeup-price"],
  },

  /* =================================================================
     CLUSTERS
     ================================================================= */
  {
    slug: "hd-bridal-makeup",
    nav: "HD Bridal Makeup",
    title:
      "HD Bridal Makeup in Chennai — Flash-Ready, Lasts 14 Hours",
    description:
      "HD bridal makeup in Chennai by Shaarmika's Bridal Studio. Buildable, flash-tested coverage that holds a full wedding day. From ₹7,999, at your venue.",

    eyebrow: "HD Finish",
    h1: "HD Bridal Makeup",
    h1Accent: "in Chennai",
    intro:
      "High-definition makeup is built for the camera — finely milled pigment that reads smooth under flash without turning chalky in the photos your family will keep forever.",
    points: [
      "Flash-tested, no white cast",
      "Buildable, medium to full",
      "Best for indoor mandapams",
      "Sets in 2.5 – 3 hours",
    ],
    heroImage: "/img/bridal-hd-makeup.jpg",
    heroAlt:
      "HD bridal makeup in Chennai — South Indian bride with high-definition base, kundan choker and maang tikka",

    valueEyebrow: "Why HD",
    valueTitle: "Made for the",
    valueAccent: "photographs",
    valueLead:
      "A wedding is documented more heavily than any other day of your life. HD makeup is the finish that holds up to that level of scrutiny.",
    values: [
      {
        icon: "sparkle",
        title: "No flashback",
        text: "The white cast you see in bad wedding photos comes from heavy SPF and silica-loaded products. We test the exact base against a flash at the trial so you never see it on the day.",
      },
      {
        icon: "palette",
        title: "Coverage you can dial",
        text: "HD is buildable — light over healthy skin, heavier over pigmentation, scarring or an old tan line, without the whole face turning into a mask.",
      },
      {
        icon: "drop",
        title: "Blurs texture, keeps skin",
        text: "Fine pigment softens pores and fine lines while still reading like skin in person. Your close family should recognise your face, not a filter.",
      },
      {
        icon: "clock",
        title: "Holds a full day",
        text: "Sealed and set for a 12–14 hour wedding day, with a blot kit for the gap between the muhurtham and the reception.",
      },
      {
        icon: "user",
        title: "Eyes built to read",
        text: "Wedding photos are taken from a distance. Eye work is graded so it looks intentional up close and still registers from the back of the hall.",
      },
      {
        icon: "van",
        title: "Done at your venue",
        text: "The full HD kit travels to you, with our own lighting so the application is never judged under a hall's yellow tube light.",
      },
    ],

    featureEyebrow: "HD vs Airbrush",
    featureTitle: "When HD is the",
    featureAccent: "right call",
    featureLead:
      "Both finishes are good. They are good at different things, and picking the wrong one is why some brides feel their makeup 'did not suit them'.",
    featureList: [
      {
        label: "Choose HD for indoor ceremonies",
        text: "Halls, mandapams and hotel ballrooms are lit unevenly and shot with flash. HD holds its colour under both.",
      },
      {
        label: "Choose HD for heavier coverage",
        text: "If you want acne marks, pigmentation or an uneven tan genuinely covered rather than softened, HD builds further than airbrush does.",
      },
      {
        label: "Choose HD for dry or normal skin",
        text: "It sits comfortably on skin that is not oil-prone and keeps a healthy, slightly dewy finish rather than a flat matte one.",
      },
      {
        label: "Choose airbrush for heat and oil",
        text: "Outdoor muhurthams, beach receptions and very oily skin are where airbrush wins — it is thinner and takes sweat better.",
      },
      {
        label: "Or use both",
        text: "An airbrush base with HD detailing on the eyes and contour is common for long days. We decide together at the trial.",
      },
    ],
    featureImage: "/img/engagement-makeup.jpg",
    featureAlt: "HD bridal makeup detail — soft glam eyes and glass-skin base on a Chennai bride",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Application time", v: "2.5 – 3 hrs" },
      { k: "Best for", v: "Indoor & flash" },
      { k: "Finish", v: "Semi-dewy" },
    ],

    faqs: [
      {
        q: "What is HD bridal makeup?",
        a: "HD stands for high-definition — very finely milled pigments that sit smoothly enough to read well on high-resolution cameras. It blurs texture without looking powdery, which is why it became the default for wedding photography.",
      },
      {
        q: "How much does HD bridal makeup cost in Chennai?",
        a: "HD bridal makeup is included in our Silver package at ₹7,999, which also covers bridal hairstyling and saree draping. The Gold package at ₹9,999 uses a premium HD base and adds a pre-bridal facial and lashes.",
      },
      {
        q: "Will HD makeup cause flashback in photos?",
        a: "Not with the products we use. Flashback comes from heavy SPF, silica and certain setting powders bouncing light back at the camera. We photograph your trial with a direct flash specifically to rule it out before the wedding day.",
      },
      {
        q: "Is HD makeup suitable for oily skin?",
        a: "It can be, with the right prep and a mattifying primer, but if you are very oil-prone and the function is outdoors we will usually recommend airbrush instead. That is a decision we make at the trial, not over the phone.",
      },
      {
        q: "How long does HD bridal makeup last?",
        a: "A full wedding day — roughly 12 to 14 hours — with light blotting. You leave with blotting sheets and your exact lip colour so you can refresh yourself between functions.",
      },
      {
        q: "Does HD makeup look heavy in person?",
        a: "It should not. Coverage is built in thin layers to the level you asked for at the trial. Brides who want a lighter effect on the day usually choose our natural bridal makeup instead, which uses the same prep with far less base.",
      },
      {
        q: "Can HD makeup cover acne scars and pigmentation?",
        a: "Yes — this is where HD is strongest. It builds further than airbrush, so genuine coverage over acne marks, pigmentation and tan lines is achievable without the rest of the face looking heavy.",
      },
      {
        q: "Do I need a trial for HD makeup?",
        a: "We strongly recommend it. The trial is where we test the base against your skin in daylight and under flash, and it is the only reliable way to confirm the finish before the day that cannot be redone.",
      },
    ],
    related: ["airbrush-bridal-makeup", "natural-bridal-makeup"],
  },

  {
    slug: "airbrush-bridal-makeup",
    nav: "Airbrush Bridal Makeup",
    title:
      "Airbrush Bridal Makeup in Chennai — Sweat-Proof & Light",
    description:
      "Airbrush bridal makeup in Chennai by Shaarmika's Bridal Studio. A weightless, sweat-resistant base built for humid, outdoor and 14-hour wedding days.",

    eyebrow: "Airbrush Finish",
    h1: "Airbrush Bridal Makeup",
    h1Accent: "in Chennai",
    intro:
      "A base misted on in micro-thin layers rather than pressed on with a brush — the lightest-feeling bridal finish, and the one that copes best with Chennai heat, sweat and a fourteen-hour day.",
    points: [
      "Feels like nothing on skin",
      "Best for oily & humid days",
      "Transfer-resistant on blouses",
      "Even, poreless finish",
    ],
    heroImage: "/img/hero-traditional-bridal-look.jpg",
    heroAlt:
      "Airbrush bridal makeup in Chennai — bride in maroon silk with an even, lightweight airbrush base and temple jewellery",

    valueEyebrow: "Why Airbrush",
    valueTitle: "Built for a Chennai",
    valueAccent: "wedding day",
    valueLead:
      "Most bridal makeup is designed in cooler, drier places. Airbrush is the finish that behaves when the mandapam is warm and the day starts before sunrise.",
    values: [
      {
        icon: "drop",
        title: "Sweat-resistant by design",
        text: "The formula sets to a water-resistant film rather than sitting wet on the surface, so a warm hall and a homam fire do not lift it.",
      },
      {
        icon: "sparkle",
        title: "Weightless coverage",
        text: "Applied as a fine mist in several passes, so you get an even finish without the feeling of a layer sitting on your face all day.",
      },
      {
        icon: "palette",
        title: "No brush strokes, no patches",
        text: "Nothing touches the skin, so there are no streaks around the nose and jaw — the areas that usually give bridal makeup away in close photos.",
      },
      {
        icon: "user",
        title: "Kind to oily skin",
        text: "If your face is shining by 10 AM on a normal day, this is the base built for you. Oil control is handled at prep and the finish stays put.",
      },
      {
        icon: "clock",
        title: "Transfer-resistant",
        text: "It resists rubbing off on blouse necklines, garlands and the shoulders of everyone who hugs you. That matters more than brides expect.",
      },
      {
        icon: "van",
        title: "Compressor comes to you",
        text: "The full airbrush setup, compressor included, is carried to your venue. There is no need to sit in a salon at 3 AM.",
      },
    ],

    featureEyebrow: "How It Works",
    featureTitle: "What actually happens on",
    featureAccent: "the morning",
    featureLead:
      "Airbrush is a technique, not a shortcut. Here is the sequence, so nothing on the wedding morning is a surprise.",
    featureList: [
      {
        label: "Prep and prime",
        text: "Cleanse, gentle exfoliation, hydration, then a primer chosen for your oil pattern. Airbrush over dry patches is unforgiving, so this stage is not rushed.",
      },
      {
        label: "Shade mixed to your skin",
        text: "Two or three shades are blended into a custom mix and tested on your jawline in daylight before the first full pass.",
      },
      {
        label: "Built in passes",
        text: "Several micro-thin passes rather than one heavy one. Coverage is raised only where you asked for it — usually the centre of the face.",
      },
      {
        label: "Detail work by hand",
        text: "Eyes, brows, contour and lips are done conventionally. Airbrush is for the base; detail still needs a brush and a steady hand.",
      },
      {
        label: "Set for the day",
        text: "Targeted setting powder, a locking spray, and a small kit you keep so a blot between ceremonies takes seconds.",
      },
    ],
    featureImage: "/img/muhurtham-bridal-look.jpg",
    featureAlt: "Airbrush bridal base detail on a South Indian bride photographed in Chennai",

    facts: [
      { k: "Add-on / package", v: "Gold & Platinum" },
      { k: "Application time", v: "2.5 – 3 hrs" },
      { k: "Best for", v: "Oily & outdoor" },
      { k: "Finish", v: "Natural matte" },
    ],

    faqs: [
      {
        q: "What is airbrush bridal makeup?",
        a: "Foundation is thinned and sprayed through a compressor-driven gun in very fine layers, instead of being applied with a brush or sponge. The result is an even, lightweight base with no visible application marks.",
      },
      {
        q: "Is airbrush better than HD for a Chennai wedding?",
        a: "For outdoor functions, very warm halls and oily skin — usually yes, because it is thinner and takes sweat better. For heavy coverage over pigmentation and for indoor flash photography, HD often wins. We choose at the trial.",
      },
      {
        q: "How much does airbrush bridal makeup cost in Chennai?",
        a: "Airbrush is part of our Gold package at ₹9,999 and the Platinum package at ₹14,999, both of which also include hairstyling and draping. It can be added to the Silver package for an agreed difference quoted before you confirm.",
      },
      {
        q: "Does airbrush makeup look too light in photos?",
        a: "Only if the shade is wrong or the coverage was not built up. We mix to your undertone and add passes where you want more, then check the result on camera during the trial.",
      },
      {
        q: "How long does airbrush bridal makeup last?",
        a: "A full wedding day, typically 12 to 14 hours. Its main advantage over the day is not the ceiling on wear time but how well it holds its finish once you start sweating.",
      },
      {
        q: "Will airbrush makeup cover my acne scars?",
        a: "It softens them well and can be built up over specific areas. For deep scarring or strong pigmentation we usually spot-conceal by hand first and then airbrush over the top, which gives coverage without weight everywhere else.",
      },
      {
        q: "Is airbrush makeup safe for sensitive skin?",
        a: "Generally yes — nothing touches or drags the skin, which many sensitive brides find gentler. Tell us about any allergies or active breakouts at the trial and we will patch-test the exact products.",
      },
      {
        q: "Can you do airbrush at my home?",
        a: "Yes. The compressor and full kit travel with us to your home, hall or hotel room anywhere in Chennai, at no extra travel charge inside city limits.",
      },
    ],
    related: ["hd-bridal-makeup", "natural-bridal-makeup"],
  },

  {
    slug: "natural-bridal-makeup",
    nav: "Natural Bridal Makeup",
    title:
      "Natural Bridal Makeup in Chennai — Still Look Like You",
    description:
      "Natural bridal makeup in Chennai by Shaarmika's Bridal Studio. Skin-first prep and light coverage so you look like yourself in every photograph.",

    eyebrow: "Soft & Skin-First",
    h1: "Natural Bridal Makeup",
    h1Accent: "in Chennai",
    intro:
      "For the bride whose biggest fear is looking like someone else in her own album. Lighter coverage, real skin texture left visible, and definition placed only where it earns its keep.",
    points: [
      "Skin still looks like skin",
      "Lightest comfortable coverage",
      "Soft eyes, defined not heavy",
      "Photographs true to life",
    ],
    heroImage: "/img/engagement-makeup.jpg",
    heroAlt:
      "Natural bridal makeup in Chennai — soft glam, glass-skin finish on a South Indian bride",

    valueEyebrow: "The Approach",
    valueTitle: "Less product,",
    valueAccent: "more preparation",
    valueLead:
      "A natural look is harder than a heavy one. It only works when the skin underneath has been properly prepared, because there is no coverage to hide behind.",
    values: [
      {
        icon: "drop",
        title: "Prep does the work",
        text: "Hydration, gentle exfoliation and the right primer give you the glow. Everything after that is just refinement rather than construction.",
      },
      {
        icon: "palette",
        title: "Sheer, targeted coverage",
        text: "Base only where you want evening out. Cheeks, forehead and the bridge of the nose usually stay almost bare so texture reads as skin.",
      },
      {
        icon: "sparkle",
        title: "Cream over powder",
        text: "Cream blush and cream highlight sit into the skin instead of on top, which is what keeps a light look from going flat by afternoon.",
      },
      {
        icon: "user",
        title: "Eyes that stay yours",
        text: "Soft neutral shadow, a fine lash line and individual lashes rather than a strip. Definition without changing the shape of your eye.",
      },
      {
        icon: "clock",
        title: "Still lasts the day",
        text: "Light does not mean fragile. The same waterproof liner, lash and setting routine goes on underneath — you just see less of it.",
      },
      {
        icon: "van",
        title: "Perfect for daytime functions",
        text: "Registrar weddings, engagement lunches and morning muhurthams in natural light are exactly where this finish looks its best.",
      },
    ],

    featureEyebrow: "Who It Suits",
    featureTitle: "Natural is the right choice",
    featureAccent: "when",
    featureLead:
      "Not every bride should be talked into full glam. These are the honest signals that a lighter look will serve you better.",
    featureList: [
      {
        label: "You rarely wear makeup",
        text: "If a full face feels like a costume, the wedding day is the worst possible time to find that out. A lighter look keeps you recognisable to yourself.",
      },
      {
        label: "Your function is in daylight",
        text: "Morning muhurthams, garden ceremonies and lunch receptions are lit by the sun. Heavy coverage reads as heavy coverage in that light.",
      },
      {
        label: "Your skin is genuinely good",
        text: "If there is little to correct, covering it is a waste. We even the tone slightly and let the rest show.",
      },
      {
        label: "You want candid photos to look real",
        text: "Documentary-style wedding photography favours a lighter face. Posed portraits can take more; candids rarely can.",
      },
      {
        label: "But choose fuller coverage if…",
        text: "The venue is dark, the photographer is using heavy flash, or you want pigmentation genuinely covered. Then HD is the honest recommendation and we will say so.",
      },
    ],
    featureImage: "/img/bride-portfolio-01.jpg",
    featureAlt: "Soft natural bridal makeup photographed in daylight at a Chennai wedding venue",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Application time", v: "2 – 2.5 hrs" },
      { k: "Best for", v: "Daylight functions" },
      { k: "Finish", v: "Dewy, sheer" },
    ],

    faqs: [
      {
        q: "What is natural bridal makeup?",
        a: "A skin-first approach — thorough preparation, sheer and targeted base, cream products over powder, and definition only where it is needed. The aim is that people say you look wonderful, not that your makeup looks wonderful.",
      },
      {
        q: "Will natural makeup show up in wedding photographs?",
        a: "Yes, when it is built for the camera. We add slightly more definition than a normal day look because photography flattens features, then check it on your phone at the trial in both daylight and flash.",
      },
      {
        q: "Is natural bridal makeup cheaper?",
        a: "No — it is the same package price. Less product does not mean less work; a light look needs more careful prep and more precise placement, not less.",
      },
      {
        q: "Can I have a natural face with traditional jewellery?",
        a: "Absolutely, and it is one of the most requested combinations. Heavy temple jewellery and a full jadai against a soft face is a deliberate, very current South Indian bridal look.",
      },
      {
        q: "Does natural makeup last as long?",
        a: "Yes. The waterproof liner, lashes, setting powder and locking spray all still go on. The wear routine underneath is identical — you simply see less coverage on top.",
      },
      {
        q: "What if I want it heavier once I see it?",
        a: "That is exactly what the trial is for, and we can also build it up on the wedding morning. Adding coverage is easy; removing it once you are dressed is not, so we always start lighter.",
      },
      {
        q: "Is natural makeup suitable for a reception?",
        a: "Receptions are usually indoors and heavily lit, so most brides go a step stronger for that function. A common plan is natural for the morning muhurtham and fuller glam for the reception.",
      },
      {
        q: "Do you use airbrush for natural makeup?",
        a: "Sometimes. Airbrush at a very light setting gives an excellent sheer finish. For dry or mature skin we often prefer a hand-applied sheer base because it keeps more of a dewy quality.",
      },
    ],
    related: ["hd-bridal-makeup", "south-indian-bridal-makeup"],
  },

  {
    slug: "traditional-bridal-makeup",
    nav: "Traditional Bridal Makeup",
    title:
      "Traditional Bridal Makeup in Chennai — Classic Temple Look",
    description:
      "Traditional bridal makeup in Chennai by Shaarmika's Bridal Studio. Bold eyes, a true red lip and warm tones balanced against gold temple jewellery.",

    eyebrow: "Classic & Bold",
    h1: "Traditional Bridal Makeup",
    h1Accent: "in Chennai",
    intro:
      "The look your grandmother would recognise and your photographer will thank you for — strong eyes, a true red lip, and a face built to stand up to gold, silk and temple jewellery.",
    points: [
      "Strong, defined eyes",
      "Classic red or maroon lip",
      "Balanced against heavy gold",
      "Holds through long rituals",
    ],
    heroImage: "/img/hero-traditional-bridal-look.jpg",
    heroAlt:
      "Traditional bridal makeup in Chennai — bride in maroon silk with temple jewellery, bold eyes and classic red lip",

    valueEyebrow: "The Elements",
    valueTitle: "What makes a look",
    valueAccent: "traditional",
    valueLead:
      "Traditional does not mean dated. It means a specific set of choices that have held up for generations because they photograph well against silk and gold.",
    values: [
      {
        icon: "palette",
        title: "A true red lip",
        text: "Red or deep maroon, lined and blotted so it survives the meal and the garlands. This single choice does more for a traditional look than anything else.",
      },
      {
        icon: "sparkle",
        title: "Defined eyes with kajal",
        text: "Winged liner, waterproof kajal on the waterline and warm shadow. Strong enough to read from the back of the hall without overwhelming your features.",
      },
      {
        icon: "user",
        title: "Brows shaped, not redrawn",
        text: "Groomed and filled to a natural arch. Over-sculpted brows are the fastest way to make a classic look read as modern.",
      },
      {
        icon: "drop",
        title: "Warm, luminous base",
        text: "A warm-toned base that sits comfortably next to gold jewellery, with a soft sheen on the high points rather than a hard highlight.",
      },
      {
        icon: "clock",
        title: "Built for long ceremonies",
        text: "Traditional weddings involve smoke, heat and hours of sitting. Everything is set to survive the homam, not just the photo session after it.",
      },
      {
        icon: "van",
        title: "Styled with the whole look",
        text: "Makeup is balanced against your jadai, maang tikka and jewellery on the day, because those pieces change how much intensity the face can carry.",
      },
    ],

    featureEyebrow: "Balance",
    featureTitle: "Getting the intensity",
    featureAccent: "right",
    featureLead:
      "A traditional bride wears a lot: silk, gold, flowers, a full jadai. The face has to hold its own without competing. That balance is the actual craft.",
    featureList: [
      {
        label: "Jewellery first, then the face",
        text: "We look at your actual jewellery before deciding eye intensity. A full temple set carries more visual weight than a single choker, and the face adjusts accordingly.",
      },
      {
        label: "One feature leads",
        text: "Eyes or lips take the lead — rarely both at maximum. With a strong red lip we soften the eye slightly, and vice versa.",
      },
      {
        label: "Warm over cool",
        text: "Golds, bronzes, coppers and warm browns sit with Kanjivaram silk and gold jewellery. Cool-toned greys tend to fight it.",
      },
      {
        label: "Bindi placement matters",
        text: "Size and placement are matched to your forehead and hairline rather than defaulting to one size. It is a small detail that reads immediately.",
      },
      {
        label: "Blush stays quiet",
        text: "Warm, soft, low on the cheek. Heavy blush is what makes a traditional look tip into theatrical in photographs.",
      },
    ],
    featureImage: "/img/bride-portfolio-05.jpg",
    featureAlt: "Traditional South Indian bride with temple jewellery and classic bridal makeup in Chennai",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Time on the day", v: "2.5 – 3 hrs" },
      { k: "Best for", v: "Muhurtham & temple" },
      { k: "Finish", v: "Warm, luminous" },
    ],

    faqs: [
      {
        q: "What is traditional bridal makeup?",
        a: "A classic set of choices — a warm luminous base, defined eyes with kajal and liner, a true red or maroon lip, and soft warm blush — balanced to sit alongside silk sarees and gold temple jewellery rather than compete with them.",
      },
      {
        q: "Is traditional makeup heavier than other bridal looks?",
        a: "It is usually more defined, particularly around the eyes and lips, but it should not feel heavy on the skin. Definition comes from placement and pigment, not from piling on coverage.",
      },
      {
        q: "Does traditional bridal makeup suit dusky skin tones?",
        a: "Very well. Warm reds, maroons, bronzes and golds are flattering across the range of South Indian skin tones. We mix the base to your undertone so nothing looks ashy or grey.",
      },
      {
        q: "Can I have traditional makeup with a modern outfit?",
        a: "Yes, and many brides do — a strong classic face with a contemporary lehenga or a designer blouse is a deliberate contrast. We adjust the intensity so the two do not clash.",
      },
      {
        q: "Will the red lip stay through the ceremony and meal?",
        a: "It is lined, filled, blotted and set in layers so it wears down evenly rather than patchily. You keep the exact shade with you, so a refresh after the meal takes seconds.",
      },
      {
        q: "How much does traditional bridal makeup cost in Chennai?",
        a: "It is covered by the standard bridal packages — from ₹7,999 for Silver, which also includes bridal hairstyling and saree draping. The style of look does not change the price.",
      },
      {
        q: "Do you also do the bindi, kumkum and jewellery setting?",
        a: "Yes. Bindi placement, kumkum and setting your maang tikka, nathu and jewellery are part of the bridal booking, and jewellery setting is a specific part of our bridal styling service.",
      },
      {
        q: "How does traditional differ from South Indian bridal makeup?",
        a: "There is a lot of overlap. Traditional describes the intensity and the classic elements; South Indian bridal makeup describes the specific regional styling — jadai alangaram, temple jewellery, Kanjivaram draping — that surrounds it.",
      },
    ],
    related: ["south-indian-bridal-makeup", "tamil-bridal-makeup"],
  },

  {
    slug: "south-indian-bridal-makeup",
    nav: "South Indian Bridal Makeup",
    title:
      "South Indian Bridal Makeup Chennai — Makeup, Hair & Drape",
    description:
      "South Indian bridal makeup in Chennai by Shaarmika's Bridal Studio. Makeup, jadai alangaram and Kanjivaram draping by one artist, at your venue.",

    eyebrow: "Regional Styling",
    h1: "South Indian Bridal Makeup",
    h1Accent: "in Chennai",
    intro:
      "A complete South Indian bridal look, not just a face: makeup balanced against temple jewellery, a jadai built with real flowers, and a Kanjivaram drape that holds its pleats through the ceremony.",
    points: [
      "Makeup, jadai & drape together",
      "Tamil, Telugu, Kannada & Malayali",
      "Temple jewellery setting",
      "Real flower jadai alangaram",
    ],
    heroImage: "/img/saree-draping-kanjivaram.jpg",
    heroAlt:
      "South Indian bridal makeup in Chennai — bride in a green Kanjivaram saree with kundan jewellery and bridal styling",

    valueEyebrow: "The Full Look",
    valueTitle: "Three crafts, one",
    valueAccent: "pair of hands",
    valueLead:
      "A South Indian bridal look falls apart when three vendors each do their bit in isolation. Keeping them together is the whole point.",
    values: [
      {
        icon: "palette",
        title: "Makeup that reads against gold",
        text: "Warm-toned base and eye work chosen after we see your actual jewellery, so the face holds its own next to a full temple set.",
      },
      {
        icon: "sparkle",
        title: "Jadai alangaram with real flowers",
        text: "Jasmine, roses and kanakambaram built into the braid with kunjalam and jadai billai, weighted so it sits correctly all day.",
      },
      {
        icon: "user",
        title: "Kanjivaram draped to your shape",
        text: "Pleats set and pinned to your body, not to a standard. Six or nine yards, with the pallu positioned for how you will actually sit and walk.",
      },
      {
        icon: "clock",
        title: "Ordered around your rituals",
        text: "Oonjal, kasi yatra, kanyadanam, muhurtham — the getting-ready order is planned around the ceremony sequence, not the other way round.",
      },
      {
        icon: "drop",
        title: "Holds through the homam",
        text: "Smoke, heat and hours of sitting are planned for. The base, the braid and the drape are all set with that in mind.",
      },
      {
        icon: "van",
        title: "Regional variations respected",
        text: "A Tamil muhurtham, a Telugu pellikuthuru, a Kannada bride and a Malayali wedding are not the same look. We style to the tradition you are actually following.",
      },
    ],

    featureEyebrow: "By Community",
    featureTitle: "Styled to your",
    featureAccent: "own tradition",
    featureLead:
      "South Indian is four states and many communities. These are the differences that actually change what we do on the morning.",
    featureList: [
      {
        label: "Tamil brides",
        text: "Kanjivaram or madisar, a long jadai with kunjalam, maang tikka and nathu, and an early muhurtham that usually means a 2–3 AM start.",
      },
      {
        label: "Telugu brides",
        text: "Pellikuthuru and pellikoduku functions, distinctive jewellery placement and often a lighter face for the daytime rituals with fuller glam for the reception.",
      },
      {
        label: "Kannada brides",
        text: "Ilkal and Mysore silk styling, a characteristic saree drape and a floral bun or braid rather than a full jadai in many families.",
      },
      {
        label: "Malayali brides",
        text: "Kasavu cream-and-gold, deliberately restrained jewellery and a soft, luminous face — over-styling a Kerala bride is the classic mistake.",
      },
      {
        label: "Tell us at the trial",
        text: "Bring photographs of your jewellery, saree and any family customs. The look is planned around them rather than adjusted at the last minute.",
      },
    ],
    featureImage: "/img/jadai-alangaram-flower-work.jpg",
    featureAlt: "Full flower jadai alangaram with kunjalam for a South Indian bride in Chennai",

    facts: [
      { k: "Full look from", v: "₹7,999" },
      { k: "Time on the day", v: "3 – 4 hrs" },
      { k: "Includes", v: "Makeup + hair + drape" },
      { k: "Flowers", v: "You supply, we build" },
    ],

    faqs: [
      {
        q: "What is included in South Indian bridal makeup?",
        a: "The complete look — bridal makeup, hairstyling with jadai alangaram, saree draping and jewellery setting. All of it is done by the same artist, which is why the pieces actually match on the day.",
      },
      {
        q: "Do you do jadai alangaram with real flowers?",
        a: "Yes. Jasmine, roses and kanakambaram are built into the braid with kunjalam and jadai billai. You arrange the flowers with your florist and we build the jadai with them on the morning.",
      },
      {
        q: "Can you drape a madisar saree?",
        a: "Yes, both the Iyer and Iyengar styles. Madisar takes longer than a standard drape, so tell us when you book and we will build the extra time into the schedule.",
      },
      {
        q: "How much does a South Indian bridal look cost in Chennai?",
        a: "From ₹7,999 for the Silver package, which covers makeup, hairstyling and draping. Gold at ₹9,999 adds a pre-bridal facial and lashes; Platinum at ₹14,999 adds hair extensions, a jewellery set and the groom's makeover.",
      },
      {
        q: "How long does the full South Indian bridal look take?",
        a: "Three to four hours for makeup, jadai and draping together. For a 6 AM muhurtham that usually means starting between 2 and 3 AM, and you receive a written schedule beforehand.",
      },
      {
        q: "Do you style Telugu, Kannada and Malayali brides too?",
        a: "Yes. The regional differences in jewellery, drape and hair are real and we style to the tradition your family follows rather than applying one generic South Indian look.",
      },
      {
        q: "Should my makeup be heavy to match temple jewellery?",
        a: "Not necessarily. Heavy jewellery carries a lot of visual weight, so a face that is warm and defined but not overloaded usually photographs better beside it. We decide after seeing the actual set.",
      },
      {
        q: "Do you set the maang tikka, nathu and jewellery?",
        a: "Yes, jewellery setting is part of the booking. Pieces are pinned and weighted so they sit level and stay put through the ceremony instead of sliding through the day.",
      },
    ],
    related: ["tamil-bridal-makeup", "south-indian-bridal-hairstyles", "bridal-saree-draping"],
  },

  {
    slug: "tamil-bridal-makeup",
    nav: "Tamil Bridal Makeup",
    title:
      "Tamil Bridal Makeup in Chennai — Muhurtham Ready by 5 AM",
    description:
      "Tamil bridal makeup in Chennai by Shaarmika's Bridal Studio. Muhurtham looks, madisar draping and jadai alangaram, with 3 AM starts as standard.",

    eyebrow: "Tamil Weddings",
    h1: "Tamil Bridal Makeup",
    h1Accent: "in Chennai",
    intro:
      "Built around how a Tamil kalyanam actually runs — a muhurtham before sunrise, hours of sitting through the homam, and a reception the same evening that needs a second, stronger look.",
    points: [
      "Muhurtham-ready before 5 AM",
      "Madisar & Kanjivaram draping",
      "Jadai alangaram with kunjalam",
      "Second look for the reception",
    ],
    heroImage: "/img/muhurtham-bridal-look.jpg",
    heroAlt:
      "Tamil bridal makeup in Chennai — muhurtham bride in Kanjivaram silk with traditional bridal styling",

    valueEyebrow: "Muhurtham",
    valueTitle: "Planned around the",
    valueAccent: "muhurtham hour",
    valueLead:
      "A Tamil wedding is decided by the muhurtham time. Everything we do on the morning is scheduled backwards from it.",
    values: [
      {
        icon: "clock",
        title: "Backwards from the muhurtham",
        text: "Give us the exact muhurtham time and we build the getting-ready schedule from it, with buffer, and share it a week ahead with your family and photographer.",
      },
      {
        icon: "van",
        title: "We arrive before you wake",
        text: "For a 5–7 AM muhurtham that usually means a 2 to 3 AM start at your home or hall. Early starts are normal for us, not an exception we charge for.",
      },
      {
        icon: "sparkle",
        title: "Jadai for the sitting hours",
        text: "The braid is weighted and secured for a bride who will be seated, garlanded and moved between rituals — not for someone standing still in a studio.",
      },
      {
        icon: "drop",
        title: "Survives the homam",
        text: "Smoke and heat from the fire are hard on a base. Products and setting are chosen with the homam specifically in mind.",
      },
      {
        icon: "user",
        title: "Madisar when you need it",
        text: "Iyer and Iyengar madisar draping, with the extra time built into the plan. Many families want madisar for the muhurtham and a Kanjivaram for the reception.",
      },
      {
        icon: "palette",
        title: "A different reception face",
        text: "Morning rituals and an evening reception need different intensity. The second look is planned at the trial, not improvised at 6 PM.",
      },
    ],

    featureEyebrow: "Your Wedding Days",
    featureTitle: "Every function, in",
    featureAccent: "order",
    featureLead:
      "A Tamil wedding is rarely one event. Here is how we usually plan the looks across the sequence.",
    featureList: [
      {
        label: "Nichayathartham",
        text: "Engagement — lighter, glowing, daytime-friendly. This is where most brides want soft glam rather than a full bridal face.",
      },
      {
        label: "Mehendi & sangeet",
        text: "Fresh and comfortable, easy to keep for hours. Hair off the face, and nothing that will transfer onto anyone's clothes.",
      },
      {
        label: "Muhurtham",
        text: "The full traditional look — strong eyes, classic lip, full jadai alangaram, madisar or Kanjivaram, temple jewellery set and pinned.",
      },
      {
        label: "Reception",
        text: "A different look for the evening: fuller glam, a change of hairstyle, and a lighter drape for a lehenga or designer saree.",
      },
      {
        label: "Touch-ups throughout",
        text: "Between functions we blot, refresh the lip and re-pin the drape, so the last photograph of the night looks like the first one of the morning.",
      },
    ],
    featureImage: "/img/bride-portfolio-04.jpg",
    featureAlt: "Tamil bride with flower jadai and Kanjivaram silk saree at a Chennai wedding hall",

    facts: [
      { k: "Full look from", v: "₹7,999" },
      { k: "Muhurtham start", v: "From 3 AM" },
      { k: "Madisar draping", v: "Available" },
      { k: "Second look", v: "Quoted upfront" },
    ],

    faqs: [
      {
        q: "Do you do makeup for an early morning muhurtham?",
        a: "Yes, that is most of our work. For a 5–7 AM muhurtham we usually start between 2 and 3 AM at your home or hall. Early starts are part of the normal booking, not a surcharge.",
      },
      {
        q: "Can you drape a madisar saree for the muhurtham?",
        a: "Yes, in both the Iyer and Iyengar styles. Madisar takes longer than a Kanjivaram drape, so mention it when you book so the extra time is built into the schedule.",
      },
      {
        q: "How much does Tamil bridal makeup cost in Chennai?",
        a: "From ₹7,999 for Silver, which includes makeup, hairstyling and draping. Gold is ₹9,999 with a pre-bridal facial and premium lashes, and Platinum is ₹14,999 with extensions, a jewellery set and the groom's makeover.",
      },
      {
        q: "Can I have a different look for the muhurtham and the reception?",
        a: "Yes, and most brides do. The second look — different makeup intensity, a changed hairstyle and a fresh drape — is planned at the trial and quoted before you confirm, never added as a surprise.",
      },
      {
        q: "Will the makeup survive the homam smoke and heat?",
        a: "It is chosen for exactly that. A waterproof, transfer-resistant base with a proper setting routine handles the fire and the hours of sitting, and we touch up between rituals.",
      },
      {
        q: "Do you provide the flowers for the jadai?",
        a: "You arrange the flowers with your florist — jasmine, roses and kanakambaram — and we build the jadai alangaram with them on the morning. We will tell you roughly how much to order for your hair length.",
      },
      {
        q: "How far in advance should I book for a muhurtham date?",
        a: "Peak Tamil wedding months fill early. For dates between January and March, or in the Aadi and Margazhi-adjacent auspicious windows, three to six months ahead is safest.",
      },
      {
        q: "Do you travel outside Chennai for Tamil weddings?",
        a: "Yes. Travel is free anywhere inside Chennai city limits, and outstation weddings — Kanchipuram, Sriperumbudur, Mahabalipuram and further — are quoted separately before you confirm.",
      },
    ],
    related: ["south-indian-bridal-makeup", "traditional-bridal-makeup", "madisar-saree-draping"],
  },
];
