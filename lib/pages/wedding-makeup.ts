import type { PageInput } from "./types";

/**
 * Pillar 2 — Wedding Makeup Artist and its clusters.
 * Haldi / mehendi / sangeet pages are deliberately excluded: for a Chennai
 * audience the demand sits with muhurtham, engagement and reception, and
 * muhurtham is covered inside the Tamil Bridal Makeup page instead.
 */
export const weddingMakeupPages: PageInput[] = [
  /* =================================================================
     PILLAR
     ================================================================= */
  {
    slug: "wedding-makeup-artist",
    kind: "pillar",
    nav: "Wedding Makeup Artist",
    title:
      "Wedding Makeup Artist Chennai — Every Function, One Artist",
    description:
      "Wedding makeup artist in Chennai — Shaarmika's Bridal Studio covers engagement, muhurtham and reception, plus family and bridesmaids, at your venue.",

    eyebrow: "Wedding Makeup",
    h1: "Wedding Makeup Artist",
    h1Accent: "in Chennai",
    intro:
      "A wedding is rarely one event. One artist across every function means the looks progress deliberately from engagement to reception, instead of three strangers guessing what the last one did.",
    points: [
      "Every function, one artist",
      "Bride, family & bridesmaids",
      "Looks planned as a sequence",
      "At your home or venue",
    ],
    heroImage: "/img/reception-makeup.jpg",
    heroAlt:
      "Wedding makeup artist in Chennai — bride styled for a wedding function with soft glam makeup and bridal hair",

    valueEyebrow: "Every Function",
    valueTitle: "One artist across the",
    valueAccent: "whole wedding",
    valueLead:
      "Booking function by function is how families end up with a wedding album where the bride looks like a slightly different person in every set.",
    values: [
      {
        icon: "calendar",
        title: "Looks planned as a set",
        text: "We map every function before the first one, so intensity builds towards the muhurtham and reception rather than peaking at the engagement.",
      },
      {
        icon: "user",
        title: "Family and bridesmaids too",
        text: "Mother of the bride, sisters, bridesmaids and the groom can be added to any function at a per-person rate agreed before you confirm.",
      },
      {
        icon: "clock",
        title: "One schedule, not five",
        text: "A single written timeline covers the whole wedding, so nobody is waiting on a makeup artist who is still stuck at another booking.",
      },
      {
        icon: "van",
        title: "We move with you",
        text: "Home for the mehendi, hall for the muhurtham, hotel for the reception. The kit travels; you do not.",
      },
      {
        icon: "palette",
        title: "Your shade stays consistent",
        text: "Once we have matched your base at the trial, that mix is used at every function. No surprises between the engagement and the wedding photos.",
      },
      {
        icon: "rupee",
        title: "Quoted as one booking",
        text: "Multi-function weddings are priced together and agreed upfront, which almost always works out cheaper than booking each event separately.",
      },
    ],

    featureEyebrow: "The Sequence",
    featureTitle: "How the looks",
    featureAccent: "progress",
    featureLead:
      "Each function has a different job. Getting the order right is what makes an album feel like one wedding rather than five photoshoots.",
    featureList: [
      {
        label: "Engagement — soft and glowing",
        text: "The first time both families see you together. Lighter, luminous, daytime-friendly, and deliberately a step below the wedding day.",
      },
      {
        label: "Mehendi & sangeet — comfortable",
        text: "Long hours, movement and heat. Hair off the face, minimal transfer, and nothing you will be fighting with by the second hour.",
      },
      {
        label: "Muhurtham — the full traditional look",
        text: "The peak. Strong eyes, classic lip, full jadai and jewellery, planned around a pre-sunrise start and hours of ritual.",
      },
      {
        label: "Reception — evening glam",
        text: "Indoors and heavily lit, so intensity goes up again. A changed hairstyle and a different drape keep it visually distinct from the morning.",
      },
      {
        label: "Post-wedding functions",
        text: "Grihapravesham and family lunches want something closer to the engagement look — polished but light enough to live in.",
      },
    ],
    featureImage: "/img/party-makeup.jpg",
    featureAlt: "Wedding function makeup and hairstyling by a Chennai wedding makeup artist",

    facts: [
      { k: "Per function from", v: "₹7,999" },
      { k: "Multi-function", v: "Bundled quote" },
      { k: "Family makeup", v: "Per person" },
      { k: "Travel in Chennai", v: "No charge" },
    ],

    faqs: [
      {
        q: "Do you cover all the wedding functions or only the wedding day?",
        a: "All of them — engagement, mehendi, sangeet, muhurtham, reception and post-wedding functions. Booking them together lets us plan the looks as a progression and usually costs less than booking each event separately.",
      },
      {
        q: "How much does a wedding makeup artist cost in Chennai?",
        a: "Bridal packages start at ₹7,999 per function and include makeup, hairstyling and draping. Multi-function weddings are quoted as one booking, and family or bridesmaid makeup is added at a per-person rate agreed before you confirm.",
      },
      {
        q: "Can you do makeup for my family and bridesmaids as well?",
        a: "Yes. Mother of the bride, sisters, bridesmaids and the groom can all be added to any function. Tell us how many people at booking so enough time is built into the schedule.",
      },
      {
        q: "Will one artist manage a large bridal party?",
        a: "For larger groups we bring an assistant so nobody is rushed, but the bride is always done by Thulasi herself. That is fixed regardless of how many other people are being styled.",
      },
      {
        q: "Do you travel between venues on the same day?",
        a: "Yes. A common pattern is the muhurtham at a hall in the morning and the reception at a hotel in the evening, and we move with you. There is no travel charge inside Chennai city limits.",
      },
      {
        q: "How early should I book for the whole wedding?",
        a: "Three to six months for peak season dates between January and March. Multi-function bookings should be confirmed earlier than single ones because they block more of the calendar.",
      },
      {
        q: "Can each function have a different look?",
        a: "That is the intention. We plan the sequence at the trial so the intensity, hairstyle and drape change deliberately across the functions rather than repeating.",
      },
      {
        q: "What if a function timing changes at the last minute?",
        a: "Tell us as soon as you know. Timings shift constantly in Indian weddings and we build buffer into the schedule for it — the earlier we know, the more easily it absorbs.",
      },
    ],
    related: ["bridal-makeup-artist", "bridal-hair-stylist", "bridal-makeup-price"],
  },

  /* =================================================================
     CLUSTERS
     ================================================================= */
  {
    slug: "engagement-makeup-artist",
    nav: "Engagement Makeup",
    title:
      "Engagement Makeup Artist in Chennai — Soft Glam at Home",
    description:
      "Engagement and nichayathartham makeup in Chennai by Shaarmika's Bridal Studio. Soft, glowing daytime looks with hair and draping, done at home.",

    eyebrow: "Engagement",
    h1: "Engagement Makeup Artist",
    h1Accent: "in Chennai",
    intro:
      "The first day both families really look at you together — and usually a daytime one. Lighter, luminous and photographed well in natural light, without spending your wedding look early.",
    points: [
      "Soft glam, daytime-friendly",
      "Glowing in natural light",
      "Easy to refresh yourself",
      "Hair styled to your outfit",
    ],
    heroImage: "/img/engagement-makeup.jpg",
    heroAlt:
      "Engagement makeup artist work in Chennai — nichayathartham bride with soft glam and glass-skin finish",

    valueEyebrow: "The Brief",
    valueTitle: "Polished, but not",
    valueAccent: "the wedding",
    valueLead:
      "The engagement look has a specific job: you should look wonderful and still have somewhere to go on the wedding day.",
    values: [
      {
        icon: "sparkle",
        title: "Glass-skin glow",
        text: "Hydration-led prep with cream products so the skin looks lit from within rather than powdered flat — the finish that photographs best in daylight.",
      },
      {
        icon: "palette",
        title: "Deliberately a step down",
        text: "A softer eye and a lighter lip than your muhurtham look, so the wedding day still feels like a step up when the photos sit side by side.",
      },
      {
        icon: "clock",
        title: "Built for a long lunch",
        text: "Ring exchange, photographs, a meal and hours of meeting relatives. Set to survive all of it, with a lip you can top up in a mirror yourself.",
      },
      {
        icon: "user",
        title: "Hair to suit the outfit",
        text: "Half-up styling for a half-saree, a soft bun for a Kanjivaram, loose waves for a lehenga. Decided against what you are actually wearing.",
      },
      {
        icon: "drop",
        title: "Comfortable for hours",
        text: "Lightweight base and individual lashes rather than a heavy strip, so you are not aware of your own face all afternoon.",
      },
      {
        icon: "van",
        title: "At home before you leave",
        text: "Done at your house so you arrive ready. No sitting in a salon in your engagement outfit before the event.",
      },
    ],

    featureEyebrow: "Getting Ready",
    featureTitle: "A simple",
    featureAccent: "morning",
    featureLead:
      "Engagements run to a tighter, later schedule than weddings. This is how the morning usually goes.",
    featureList: [
      {
        label: "Two to two and a half hours",
        text: "Makeup and hair together. We work backwards from when you need to leave, with a buffer for the inevitable delay.",
      },
      {
        label: "Skin prep first",
        text: "Cleanse, hydrate, prime. On a light-coverage look this matters more than anything else you put on afterwards.",
      },
      {
        label: "Base kept sheer",
        text: "Evened out where you want it, left alone where you do not. Cream blush and cream highlight for a finish that stays alive in photos.",
      },
      {
        label: "Hair after the face",
        text: "So nothing falls onto finished makeup, and so we can balance the hairstyle against how the eyes ended up looking.",
      },
      {
        label: "You keep the lip",
        text: "Your exact shade goes home with you, along with blotting sheets, so refreshing after the meal takes thirty seconds.",
      },
    ],
    featureImage: "/img/bride-portfolio-01.jpg",
    featureAlt: "Engagement makeup and hairstyling for a Chennai bride photographed in daylight",

    facts: [
      { k: "Engagement look from", v: "₹7,999" },
      { k: "Time needed", v: "2 – 2.5 hrs" },
      { k: "Finish", v: "Dewy, soft glam" },
      { k: "Family makeup", v: "Per person" },
    ],

    faqs: [
      {
        q: "How much does engagement makeup cost in Chennai?",
        a: "Our engagement look starts at ₹7,999 and includes makeup, hairstyling and saree or lehenga draping, done at your home or venue. Family makeup can be added at a per-person rate agreed before you confirm.",
      },
      {
        q: "How long does engagement makeup take?",
        a: "Two to two and a half hours for makeup and hair together. We work backwards from your departure time and build in buffer, because engagement mornings almost always run late.",
      },
      {
        q: "Should engagement makeup be lighter than wedding makeup?",
        a: "Usually yes. Engagements are often daytime events, and keeping this look a step softer means the wedding day still reads as a step up when the two sets of photographs sit together.",
      },
      {
        q: "Do you do hairstyling for the engagement too?",
        a: "Yes, it is included. We choose the style against what you are wearing — half-up for a half-saree, a soft bun for a Kanjivaram, loose waves for a lehenga.",
      },
      {
        q: "Can you also do my mother's and sister's makeup?",
        a: "Yes. Tell us how many people when you book so the extra time goes into the schedule, and the per-person rate is agreed upfront.",
      },
      {
        q: "Is a trial needed for engagement makeup?",
        a: "It is optional for the engagement alone. If you are booking us for the wedding as well, we usually treat the engagement as a practical trial for the wedding day look.",
      },
      {
        q: "Will the makeup last through lunch and photos?",
        a: "Yes — it is set with the same waterproof, long-wear routine as bridal makeup, just with lighter coverage. You keep your lip shade and blotting sheets for a quick refresh after the meal.",
      },
      {
        q: "Can I book engagement makeup at short notice?",
        a: "Often, yes. Engagements are less concentrated in peak muhurtham dates than weddings, so short-notice slots are more likely. Send us the date through the enquiry form and we will confirm the same day.",
      },
    ],
    related: ["reception-makeup-artist", "natural-bridal-makeup"],
  },

  {
    slug: "reception-makeup-artist",
    nav: "Reception Makeup",
    title:
      "Reception Makeup Artist Chennai — Built for Stage Lights",
    description:
      "Reception makeup in Chennai by Shaarmika's Bridal Studio. Evening glam graded for hall lighting and flash, with a fresh hairstyle after the muhurtham.",

    eyebrow: "Reception",
    h1: "Reception Makeup Artist",
    h1Accent: "in Chennai",
    intro:
      "Receptions are indoors, brightly lit and shot with flash from every angle on a raised stage. That is a completely different problem from a morning muhurtham, and it needs a different face.",
    points: [
      "Built for hall lighting",
      "Stronger for stage & flash",
      "Second hairstyle & drape",
      "Same-day turnaround",
    ],
    heroImage: "/img/reception-makeup.jpg",
    heroAlt:
      "Reception makeup artist in Chennai — evening bridal glam with defined eyes for stage lighting",

    valueEyebrow: "Evening Light",
    valueTitle: "Why receptions need",
    valueAccent: "more",
    valueLead:
      "Hall lighting washes features out and stage distance flattens them. A face that looked perfect at 6 AM will read as bare from the front row at 8 PM.",
    values: [
      {
        icon: "sparkle",
        title: "Definition that carries",
        text: "Eyes, contour and lips are graded up so your features still register from the back of the hall and on a photographer's zoom lens.",
      },
      {
        icon: "palette",
        title: "Flash-tested colour",
        text: "Every reception is shot with direct flash. Base and highlight are chosen so nothing goes chalky or ashen in those photographs.",
      },
      {
        icon: "user",
        title: "A different hairstyle",
        text: "Usually a change from the morning — a sleek bun, soft waves or a styled half-up — so the two sets of photos are visibly distinct.",
      },
      {
        icon: "clock",
        title: "Turned around the same day",
        text: "After the muhurtham we reset the face and hair completely rather than adding layers on top of a look that has already worn twelve hours.",
      },
      {
        icon: "drop",
        title: "Survives the stage",
        text: "Hot lights, hours of standing and several hundred people greeting you. Set for that, with touch-ups between the photo session and dinner.",
      },
      {
        icon: "van",
        title: "At your hotel or hall",
        text: "We come to wherever you are getting ready, including moving from the morning venue to the evening one with you.",
      },
    ],

    featureEyebrow: "Same Day",
    featureTitle: "Muhurtham morning,",
    featureAccent: "reception night",
    featureLead:
      "The most common booking we take. This is exactly how the turnaround works so nothing is rushed at 6 PM.",
    featureList: [
      {
        label: "Full removal, not a top-up",
        text: "The morning look comes off completely. Twelve hours of wear plus fresh product on top is how brides end up looking heavy in reception photos.",
      },
      {
        label: "Skin gets a reset",
        text: "Cleanse, a cooling mask if there is time, hydration and fresh primer. Ten minutes here changes how the evening base sits.",
      },
      {
        label: "Hair taken down and restyled",
        text: "The jadai comes out, hair is brushed through and set into the evening style. Extensions are re-pinned rather than reused as they were.",
      },
      {
        label: "Stronger, not heavier",
        text: "More definition on the eye and lip; the base stays comfortable. Intensity comes from placement, not from more coverage.",
      },
      {
        label: "Ninety minutes, planned",
        text: "The turnaround is built into your written schedule from the start, so the gap between functions is actually protected.",
      },
    ],
    featureImage: "/img/bride-portfolio-02.jpg",
    featureAlt: "Bride styled for a wedding reception in Chennai with evening glam makeup",

    facts: [
      { k: "Reception look from", v: "₹7,999" },
      { k: "Same-day turnaround", v: "~90 mins" },
      { k: "Best finish", v: "HD, flash-tested" },
      { k: "Second hairstyle", v: "Included" },
    ],

    faqs: [
      {
        q: "How much does reception makeup cost in Chennai?",
        a: "A reception look starts at ₹7,999 including makeup, hairstyling and draping. If you are booking it as a second look on the same day as your muhurtham, it is quoted together with the wedding package before you confirm.",
      },
      {
        q: "Can you do both my muhurtham and reception on the same day?",
        a: "Yes, this is our most common booking. We remove the morning look completely, reset the skin and hair, and build the evening look fresh. The turnaround takes about ninety minutes and is written into your schedule.",
      },
      {
        q: "Should reception makeup be heavier than muhurtham makeup?",
        a: "More defined, yes — but not heavier on the skin. Hall lighting and stage distance flatten features, so eyes and lips are graded up while the base stays comfortable.",
      },
      {
        q: "Will my makeup show up properly in flash photography?",
        a: "That is what it is built for. We avoid the heavy SPF and silica that cause white flashback, and we test the exact base under a direct flash at your trial.",
      },
      {
        q: "Do you change the hairstyle for the reception?",
        a: "Almost always. A change from the morning jadai to a sleek bun, soft waves or a styled half-up is what makes the two sets of photographs look like different events.",
      },
      {
        q: "How long does reception makeup take?",
        a: "About two and a half hours from a clean face, or roughly ninety minutes as a same-day turnaround after the muhurtham, since the prep work is already done.",
      },
      {
        q: "Can you drape my reception lehenga or designer saree?",
        a: "Yes, draping is included. Reception outfits are often lighter and structured differently from a Kanjivaram, so the pinning approach changes accordingly.",
      },
      {
        q: "Do you stay for touch-ups during the reception?",
        a: "For same-day bookings we stay through the stage photo session and touch up before dinner. Longer standby can be arranged and is quoted upfront.",
      },
    ],
    related: ["engagement-makeup-artist", "hd-bridal-makeup"],
  },

  {
    slug: "party-makeup-artist",
    nav: "Party Makeup",
    title:
      "Party Makeup Artist in Chennai — Ready in 90 Minutes",
    description:
      "Party and function makeup in Chennai by Shaarmika's Bridal Studio. Birthdays, sangeet and family events — makeup and hair at home in about 90 minutes.",

    eyebrow: "Parties & Functions",
    h1: "Party Makeup Artist",
    h1Accent: "in Chennai",
    intro:
      "Not every occasion needs a bridal booking. A polished, photograph-ready look for a birthday, an anniversary, a sangeet or a family function — done at home, in about ninety minutes.",
    points: [
      "Ready in about 90 minutes",
      "Done at your home",
      "Short-notice slots",
      "Groups welcome",
    ],
    heroImage: "/img/party-makeup.jpg",
    heroAlt:
      "Party makeup artist in Chennai — event makeup and hairstyling for a family function",

    valueEyebrow: "Occasions",
    valueTitle: "For the days that are not",
    valueAccent: "your wedding",
    valueLead:
      "Most people book a makeup artist once, for a wedding. These are the occasions worth booking one for that are usually missed.",
    values: [
      {
        icon: "sparkle",
        title: "Birthdays & anniversaries",
        text: "Milestone birthdays and anniversary dinners get photographed as much as a function does. A ninety-minute booking changes every picture from the night.",
      },
      {
        icon: "user",
        title: "Sangeet & mehendi guests",
        text: "You are in the family photographs at someone else's wedding all week. Being done properly for it costs less than most people assume.",
      },
      {
        icon: "palette",
        title: "Housewarmings & poojas",
        text: "Grihapravesham and family poojas are daytime events with a lot of relatives and a lot of cameras. A light, warm look suits them best.",
      },
      {
        icon: "calendar",
        title: "Graduations & portfolios",
        text: "Convocation photographs and professional headshots benefit enormously from makeup built for a camera rather than for a mirror.",
      },
      {
        icon: "clock",
        title: "Short notice is fine",
        text: "Party bookings do not compete with muhurtham dates, so same-week slots are often available. Send an enquiry and we will answer the same day.",
      },
      {
        icon: "van",
        title: "Groups at one address",
        text: "Several people getting ready at the same house is straightforward and works out cheaper per person than everyone booking separately.",
      },
    ],

    featureEyebrow: "What To Expect",
    featureTitle: "Ninety minutes,",
    featureAccent: "start to finish",
    featureLead:
      "A party booking is deliberately simpler than a bridal one. Here is the whole thing.",
    featureList: [
      {
        label: "Tell us the occasion and the outfit",
        text: "A daytime pooja and an evening party need different intensity. A photo of what you are wearing is usually all the brief we need.",
      },
      {
        label: "Skin prep, then a light base",
        text: "Cleanse, hydrate, prime and even out. Party makeup should feel comfortable for a whole evening, not just look right at the start of it.",
      },
      {
        label: "One feature leads",
        text: "A defined eye with a soft lip, or a strong lip with a clean eye. Picking one is what keeps an evening look modern rather than overdone.",
      },
      {
        label: "Hair styled to match",
        text: "Blow-dry, waves, a bun or a half-up, chosen against the outfit and the neckline. Included in the booking, not an extra.",
      },
      {
        label: "Set and sent off",
        text: "Locked in with a setting spray, blotting sheets and your lip shade to take with you. You are out of the chair and ready to leave.",
      },
    ],
    featureImage: "/img/bride-portfolio-07.jpg",
    featureAlt: "Party and function makeup look created at home by a Chennai makeup artist",

    facts: [
      { k: "Party makeup from", v: "Quoted on ask" },
      { k: "Time needed", v: "~90 mins" },
      { k: "Includes", v: "Makeup + hair" },
      { k: "Notice", v: "Same week often" },
    ],

    faqs: [
      {
        q: "How much does party makeup cost in Chennai?",
        a: "Party and function makeup is priced per person and depends on the look, the hairstyling and how many people are booking together. Send us the occasion and the date through the enquiry form and you will have a firm quote the same day.",
      },
      {
        q: "How long does party makeup take?",
        a: "About ninety minutes for makeup and hairstyling together. For groups we add roughly an hour per additional person and give you a running order so nobody is sitting around.",
      },
      {
        q: "Do you come to my home for party makeup?",
        a: "Yes, on-location is the default. There is no travel charge inside Chennai city limits, so getting ready at home costs the same as anywhere else.",
      },
      {
        q: "Can you do makeup for several people at one house?",
        a: "Yes, and it is the most economical way to book. Tell us the number of people and the time everyone needs to be ready, and we will build a schedule around it.",
      },
      {
        q: "How far in advance should I book party makeup?",
        a: "A week or two is usually comfortable, and same-week slots are often available because party bookings do not clash with peak muhurtham dates the way bridal bookings do.",
      },
      {
        q: "What should I tell you before the booking?",
        a: "The occasion, the time you need to be ready, and a photo of your outfit. Also mention any skin sensitivities or allergies so we bring the right products.",
      },
      {
        q: "Will party makeup last all evening?",
        a: "Yes. It uses the same waterproof, long-wear routine as bridal makeup with lighter coverage, and you keep blotting sheets and your lip shade for a refresh.",
      },
      {
        q: "Do you do hairstyling as part of party makeup?",
        a: "Yes, hair is included — a blow-dry, waves, a bun or a half-up chosen against your outfit and neckline rather than charged as an add-on.",
      },
    ],
    related: ["baby-shower-makeup-artist", "wedding-guest-makeup-artist"],
  },

  {
    slug: "baby-shower-makeup-artist",
    nav: "Baby Shower Makeup",
    title:
      "Baby Shower Makeup Artist Chennai — Valaikappu at Home",
    description:
      "Valaikappu and seemantham makeup in Chennai by Shaarmika's Bridal Studio. Gentle products, saree draped for your bump and breaks built into the plan.",

    eyebrow: "Valaikappu",
    h1: "Baby Shower Makeup Artist",
    h1Accent: "in Chennai",
    intro:
      "Valaikappu and seemantham are long, warm, heavily photographed days — and you are pregnant through all of it. Everything here is planned around comfort first and photographs second.",
    points: [
      "Comfort-first, gentle products",
      "Saree draped for a bump",
      "Seated styling, frequent breaks",
      "Done at your home",
    ],
    heroImage: "/img/baby-shower-makeup.jpg",
    heroAlt:
      "Baby shower makeup artist in Chennai — valaikappu look with gentle makeup and traditional saree draping",

    valueEyebrow: "Comfort First",
    valueTitle: "Planned around",
    valueAccent: "you, not the clock",
    valueLead:
      "A valaikappu is several hours of sitting, bangles, blessings and relatives. Getting ready for it should not be the hardest part of the day.",
    values: [
      {
        icon: "drop",
        title: "Gentle on pregnancy skin",
        text: "Skin is often more sensitive and more reactive in pregnancy. We keep the product list short, fragrance-light, and patch-test anything new beforehand.",
      },
      {
        icon: "user",
        title: "Draped for your bump",
        text: "The saree is pleated and pinned to sit above and around the bump comfortably, so it holds its shape without any pressure across your middle.",
      },
      {
        icon: "clock",
        title: "Breaks built in",
        text: "You are not expected to sit still for two hours. The schedule assumes you will need to stand, stretch and use the bathroom, and it still finishes on time.",
      },
      {
        icon: "sparkle",
        title: "Light, breathable base",
        text: "Nothing heavy or occlusive. A sheer, luminous finish that lasts the function without feeling like a layer you want to wash off by noon.",
      },
      {
        icon: "palette",
        title: "Hair off your face",
        text: "A secure bun or braid with flowers, styled so nothing needs pushing back all afternoon while your hands are full of bangles.",
      },
      {
        icon: "van",
        title: "At home, always",
        text: "You should not be travelling to a salon for this. The full kit comes to your house at whatever time suits the function.",
      },
    ],

    featureEyebrow: "The Function",
    featureTitle: "What a valaikappu",
    featureAccent: "actually needs",
    featureLead:
      "This function has its own rhythm, quite different from a wedding. Here is what we plan for.",
    featureList: [
      {
        label: "Bangles change everything",
        text: "Your arms will be full and raised repeatedly for photographs. Sleeves, drape and hair are all set with that movement in mind.",
      },
      {
        label: "Daytime, indoors, warm",
        text: "Usually a midday function in a warm room full of people. A light base with proper setting handles that better than heavy coverage.",
      },
      {
        label: "Traditional but not bridal",
        text: "Warm and festive rather than full bridal intensity. Most mothers want to look like themselves at their best, not transformed.",
      },
      {
        label: "Flowers in the hair",
        text: "Jasmine and roses set into a bun or braid. You arrange them with your florist and we build them in on the day.",
      },
      {
        label: "Family in the frame",
        text: "Your mother, mother-in-law and sisters are in every photograph. Their makeup can be added at a per-person rate agreed upfront.",
      },
    ],
    featureImage: "/img/bride-portfolio-09.jpg",
    featureAlt: "Valaikappu baby shower styling with traditional saree and flowers in Chennai",

    facts: [
      { k: "Baby shower look from", v: "Quoted on ask" },
      { k: "Time needed", v: "1.5 – 2 hrs" },
      { k: "Includes", v: "Makeup, hair, drape" },
      { k: "Products", v: "Gentle, patch-tested" },
    ],

    faqs: [
      {
        q: "Is makeup safe during pregnancy?",
        a: "Standard cosmetic makeup applied to the skin is generally considered fine, but sensitivity often increases in pregnancy. We keep the product list short and fragrance-light and patch-test anything new. If you have any concern at all, please check with your doctor first — we are makeup artists, not medical advisers.",
      },
      {
        q: "How much does baby shower makeup cost in Chennai?",
        a: "Valaikappu and seemantham looks are quoted per person and include makeup, hairstyling and saree draping. Send us the date and the function through the enquiry form and you will have a firm price the same day.",
      },
      {
        q: "Can you drape a saree over a baby bump?",
        a: "Yes, and it is a specific skill. Pleats are set and pinned to sit above and around the bump so the drape holds its shape without any pressure across your middle.",
      },
      {
        q: "How long does it take to get ready?",
        a: "About an hour and a half to two hours for makeup, hair and draping, with breaks built into the schedule. You are not expected to sit still throughout.",
      },
      {
        q: "Will the makeup feel heavy through a long function?",
        a: "It should not. We use a light, breathable base with proper setting rather than heavy coverage, precisely because these functions run long in warm rooms.",
      },
      {
        q: "Do you come to my home for a baby shower?",
        a: "Yes, always. You should not be travelling to a salon at this stage, and there is no travel charge inside Chennai city limits.",
      },
      {
        q: "Can you do my mother's and sister's makeup as well?",
        a: "Yes. Family makeup is added at a per-person rate agreed before you confirm — just tell us how many people so the time goes into the schedule.",
      },
      {
        q: "What if I feel unwell on the day?",
        a: "Tell us and we will slow down, take longer breaks or simplify the look. Nothing about the plan is more important than you being comfortable.",
      },
    ],
    related: ["party-makeup-artist", "bridal-saree-draping"],
  },

  {
    slug: "bridesmaid-makeup-artist",
    nav: "Bridesmaid Makeup",
    title:
      "Bridesmaid Makeup in Chennai — Group Rates, On Schedule",
    description:
      "Bridesmaid and bridal party makeup in Chennai by Shaarmika's Bridal Studio. Coordinated looks, per-person pricing, everyone ready before the bride.",

    eyebrow: "Bridal Party",
    h1: "Bridesmaid Makeup Artist",
    h1Accent: "in Chennai",
    intro:
      "A bridal party is a scheduling problem as much as a makeup one. Everyone coordinated, nobody clashing with the bride, and all of it finished before she needs the room.",
    points: [
      "Coordinated, not identical",
      "Scheduled around the bride",
      "Per-person pricing upfront",
      "One venue, one running order",
    ],
    heroImage: "/img/bride-portfolio-03.jpg",
    heroAlt:
      "Bridesmaid makeup artist in Chennai — coordinated group makeup for a wedding party",

    valueEyebrow: "Group Styling",
    valueTitle: "Coordinated, never",
    valueAccent: "identical",
    valueLead:
      "The goal is a bridal party that looks like it belongs together in photographs while each person still looks like herself.",
    values: [
      {
        icon: "palette",
        title: "A shared palette",
        text: "One agreed colour direction across the group — usually taken from the outfits — with the intensity adjusted to each face rather than copied.",
      },
      {
        icon: "user",
        title: "Matched to each person",
        text: "Different skin tones, different features, different comfort levels with makeup. Same palette, individually applied.",
      },
      {
        icon: "clock",
        title: "A real running order",
        text: "You get a written list with a name and a time against each slot, so nobody is sitting around and nobody is rushed at the end.",
      },
      {
        icon: "calendar",
        title: "Finished before the bride",
        text: "The bridal party is scheduled to be done ahead of the bride's final touches, so the room is clear when the photographer arrives.",
      },
      {
        icon: "sparkle",
        title: "A step below the bride",
        text: "Deliberately softer than the bride's look. A bridal party that outshines the bride in her own photographs is a failure of planning.",
      },
      {
        icon: "rupee",
        title: "Priced per person, upfront",
        text: "You know the total before the day. Nothing is added because someone's friend decided to join at the last minute.",
      },
    ],

    featureEyebrow: "Logistics",
    featureTitle: "How a group booking",
    featureAccent: "runs",
    featureLead:
      "Six people in one hotel room on a wedding morning goes badly without a plan. This is the plan.",
    featureList: [
      {
        label: "Numbers confirmed a week ahead",
        text: "Final headcount seven days before, so the right number of artists and the right amount of time is blocked. Late additions are the main cause of delays.",
      },
      {
        label: "An assistant for larger parties",
        text: "Beyond three or four people we bring an assistant. The bride is still always done by Thulasi herself — that does not change.",
      },
      {
        label: "Roughly 45 minutes each",
        text: "Makeup and hair per person, a little longer for anyone who wants a more detailed look. The running order reflects the real timings.",
      },
      {
        label: "One address, one setup",
        text: "Everyone in the same place. Splitting the party across two houses doubles the travel and is the fastest way to lose an hour.",
      },
      {
        label: "Bride goes last",
        text: "Her final touches, drape and jewellery setting happen once everyone else is finished and out of the way.",
      },
    ],
    featureImage: "/img/bride-portfolio-06.jpg",
    featureAlt: "Wedding party group makeup and hairstyling in Chennai",

    facts: [
      { k: "Per person", v: "Quoted upfront" },
      { k: "Time per person", v: "~45 mins" },
      { k: "Assistant from", v: "4+ people" },
      { k: "Headcount by", v: "7 days before" },
    ],

    faqs: [
      {
        q: "How much does bridesmaid makeup cost in Chennai?",
        a: "It is priced per person and depends on the number of people and whether hairstyling is included. Tell us the headcount when you book and you will have a firm total before you confirm — nothing is added on the day.",
      },
      {
        q: "How long does makeup take for each bridesmaid?",
        a: "About forty-five minutes each for makeup and hair. We give you a written running order with a name and a time against each slot so nobody waits and nobody is rushed.",
      },
      {
        q: "How many people can you get ready in one morning?",
        a: "With an assistant, comfortably five or six alongside the bride. Beyond that we would want a second assistant, which we will tell you honestly when you share the headcount.",
      },
      {
        q: "Will the bridesmaids all look the same?",
        a: "No. We work to one shared colour palette, usually drawn from the outfits, but apply it to suit each person's features and skin tone. Coordinated, not uniform.",
      },
      {
        q: "Do the bridesmaids get done before or after the bride?",
        a: "Before. The bride's final touches, draping and jewellery setting happen last so the room is clear and calm when the photographer starts.",
      },
      {
        q: "Can everyone get ready at the hotel or the hall?",
        a: "Yes. We come to one address with the full kit. Keeping the whole party in one place rather than splitting across two houses saves an hour or more.",
      },
      {
        q: "What if someone joins at the last minute?",
        a: "Tell us as early as you can. We hold a little buffer, but a late addition on the morning itself may not be possible without pushing the bride's schedule, which we will not do.",
      },
      {
        q: "Do you do hairstyling for bridesmaids too?",
        a: "Yes, hair is part of the per-person booking — blow-dry, waves, a bun or a half-up, chosen against each outfit and neckline.",
      },
    ],
    related: ["wedding-guest-makeup-artist", "party-makeup-artist"],
  },

  {
    slug: "wedding-guest-makeup-artist",
    nav: "Wedding Guest Makeup",
    title:
      "Wedding Guest Makeup in Chennai — Ready in an Hour",
    description:
      "Wedding guest makeup in Chennai by Shaarmika's Bridal Studio. Makeup and hair at home in about an hour, priced well below bridal rates.",

    eyebrow: "Guests & Family",
    h1: "Wedding Guest Makeup Artist",
    h1Accent: "in Chennai",
    intro:
      "You are in a hundred photographs at someone else's wedding. A one-hour booking at home, at a fraction of a bridal price, is the least talked-about upgrade to a wedding season.",
    points: [
      "Ready in about an hour",
      "Done at home before you leave",
      "Suits the outfit you have",
      "Short-notice friendly",
    ],
    heroImage: "/img/bride-portfolio-08.jpg",
    heroAlt:
      "Wedding guest makeup artist in Chennai — polished guest look with hairstyling done at home",

    valueEyebrow: "Why Bother",
    valueTitle: "You are in the photos",
    valueAccent: "too",
    valueLead:
      "Guests get photographed constantly at Indian weddings and almost never plan for it. This is the low-effort fix.",
    values: [
      {
        icon: "clock",
        title: "About an hour",
        text: "Makeup and hair together, done at home before you leave. Faster than getting to a salon and back, and you arrive ready.",
      },
      {
        icon: "rupee",
        title: "A fraction of bridal pricing",
        text: "Guest bookings are priced well below bridal packages. Most people are surprised at how modest the cost actually is.",
      },
      {
        icon: "palette",
        title: "Matched to your outfit",
        text: "Send a photo of the saree or lehenga and we bring shades that work with it, rather than a generic evening look.",
      },
      {
        icon: "user",
        title: "Comfortable all night",
        text: "Light enough to wear through a ceremony, a meal and a late drive home without wanting to scrub it off in the car.",
      },
      {
        icon: "sparkle",
        title: "Photographs properly",
        text: "Enough definition to register under hall lighting and flash, without looking made-up in person.",
      },
      {
        icon: "van",
        title: "Groups at one house",
        text: "Sisters, cousins and friends getting ready together works out cheapest per person and is genuinely the nicest way to do it.",
      },
    ],

    featureEyebrow: "Which Function",
    featureTitle: "Different events,",
    featureAccent: "different faces",
    featureLead:
      "Not every wedding invitation calls for the same look. Here is roughly how we pitch each one.",
    featureList: [
      {
        label: "Muhurtham — daytime and warm",
        text: "Early, bright and often outdoors or in an open hall. Lighter coverage with warm tones photographs best in that light.",
      },
      {
        label: "Reception — evening and lit",
        text: "Indoors under stage lighting with flash photography everywhere. More definition on the eye and lip is worth it here.",
      },
      {
        label: "Engagement — soft and polished",
        text: "Usually a daytime lunch event. Glowing and understated, with hair that survives a few hours of conversation.",
      },
      {
        label: "Sangeet — built for movement",
        text: "You will be dancing. Waterproof everything, hair secured off the face, and a lip that will not need constant attention.",
      },
      {
        label: "Multiple functions in a week",
        text: "Attending three events for the same wedding is common. Book them together and we vary the look so your photos are not identical.",
      },
    ],
    featureImage: "/img/bride-portfolio-05.jpg",
    featureAlt: "Wedding guest makeup and hairstyling look created at home in Chennai",

    facts: [
      { k: "Guest makeup from", v: "Quoted on ask" },
      { k: "Time needed", v: "~60 mins" },
      { k: "Includes", v: "Makeup + hair" },
      { k: "Notice", v: "Often same week" },
    ],

    faqs: [
      {
        q: "How much does wedding guest makeup cost in Chennai?",
        a: "Guest makeup is priced per person and sits well below bridal package pricing. Send an enquiry with the function and date and you will have a firm quote the same day — there is no obligation.",
      },
      {
        q: "How long does guest makeup take?",
        a: "About an hour for makeup and hairstyling together. For a group at one house we allow roughly an hour each and send you a running order.",
      },
      {
        q: "Do you come to my home?",
        a: "Yes, that is the point of it. We come to you before you leave for the function, and there is no travel charge inside Chennai city limits.",
      },
      {
        q: "Can a few of us book together?",
        a: "Yes, and it is the most economical option. Sisters, cousins and friends getting ready at one address works out cheaper per person than everyone booking separately.",
      },
      {
        q: "What should I send you before the booking?",
        a: "A photo of your outfit, the function type and the time you need to be ready. That is enough for us to bring the right shades and plan the hairstyle.",
      },
      {
        q: "Will guest makeup last through the whole evening?",
        a: "Yes. It uses the same long-wear routine as our bridal work with lighter coverage, and you keep blotting sheets and your lip shade for a refresh after the meal.",
      },
      {
        q: "Can I book at short notice?",
        a: "Often, yes. Guest bookings do not compete with peak muhurtham dates, so same-week and sometimes next-day slots are available. Ask and we will answer honestly.",
      },
      {
        q: "Is hairstyling included?",
        a: "Yes — a blow-dry, waves, a bun or a half-up chosen against your outfit and neckline is part of the booking rather than an add-on.",
      },
    ],
    related: ["party-makeup-artist", "bridesmaid-makeup-artist"],
  },
];
