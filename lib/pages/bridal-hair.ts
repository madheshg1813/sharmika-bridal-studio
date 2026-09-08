import type { PageInput } from "./types";

/**
 * Pillar 3 — Bridal Hair Stylist and its clusters.
 * South Indian bridal hairstyles is the highest-value cluster here: poola jada,
 * jasmine work, kunjalam and temple accessories give Google strong regional
 * context that a generic "bridal hairstyles" page cannot.
 */
export const bridalHairPages: PageInput[] = [
  /* =================================================================
     PILLAR
     ================================================================= */
  {
    slug: "bridal-hair-stylist",
    kind: "pillar",
    nav: "Bridal Hair Stylist",
    title:
      "Bridal Hair Stylist in Chennai — Jadai, Buns & Extensions",
    description:
      "Bridal hair stylist in Chennai — Shaarmika's Bridal Studio styles jadai alangaram, buns, braids and extensions built to hold a full wedding day.",

    eyebrow: "Bridal Hair",
    h1: "Bridal Hair Stylist",
    h1Accent: "in Chennai",
    intro:
      "Bridal hair is engineering as much as styling. It has to carry flowers, jewellery and a full jadai through garlands, hugs and fourteen hours — and still hold its shape in the last photograph.",
    points: [
      "Jadai, buns & braid work",
      "Extensions for volume & length",
      "Built to hold all day",
      "Styled at your venue",
    ],
    heroImage: "/img/bridal-hairstyling-braid.jpg",
    heroAlt:
      "Bridal hair stylist in Chennai — traditional South Indian bridal braid with jasmine and jadai billai",

    valueEyebrow: "The Craft",
    valueTitle: "Hair that survives the",
    valueAccent: "whole day",
    valueLead:
      "Almost every bridal hairstyle looks good at 6 AM. The difference shows at 9 PM, and that difference is decided by six things.",
    values: [
      {
        icon: "sparkle",
        title: "A foundation that holds",
        text: "Sectioning, backcombing and a secure base before anything decorative goes on. A jadai only stays put if the structure underneath was built for the weight.",
      },
      {
        icon: "drop",
        title: "Weight distributed properly",
        text: "Flowers, kunjalam and jadai billai are heavy. Weight is spread down the braid rather than loaded at the crown, which is what causes headaches by afternoon.",
      },
      {
        icon: "user",
        title: "Extensions blended, not stuck on",
        text: "Matched to your colour and blended into your own hair for length and volume. A visible join in a close-up photograph is unforgivable.",
      },
      {
        icon: "clock",
        title: "Set for garlands and hugs",
        text: "The garland exchange pulls at everything. The style is secured for that specific moment, not just for standing still.",
      },
      {
        icon: "palette",
        title: "Balanced with the face",
        text: "Hair is styled after makeup so the shape can be judged against how the eyes ended up looking, and against the jewellery you are actually wearing.",
      },
      {
        icon: "van",
        title: "Done where you are",
        text: "Full styling kit, extensions and pins come to your home, hall or hotel. Nothing about bridal hair improves by doing it in a salon at 3 AM.",
      },
    ],

    featureEyebrow: "Your Hair",
    featureTitle: "Worked with what you",
    featureAccent: "actually have",
    featureLead:
      "Bridal hair Pinterest boards assume waist-length, thick hair. Most brides do not have that, and it is not a problem.",
    featureList: [
      {
        label: "Fine or thin hair",
        text: "Volume is built with backcombing, padding and clip-in extensions. A full jadai is entirely achievable on fine hair — it just takes longer.",
      },
      {
        label: "Short or shoulder-length hair",
        text: "Extensions give the length for a traditional braid. Alternatively a structured bun with flowers is often a better and more comfortable choice.",
      },
      {
        label: "Very thick or curly hair",
        text: "The opposite problem: control and smoothing rather than volume. Prepped and set so the braid stays sleek rather than expanding through the day.",
      },
      {
        label: "Chemically treated hair",
        text: "Coloured, straightened or keratin-treated hair behaves differently under heat. Tell us at the trial so we adjust the products and the heat setting.",
      },
      {
        label: "Wash the night before",
        text: "Day-old hair holds a style far better than freshly washed hair. Wash the night before, skip heavy conditioner at the roots, and arrive dry.",
      },
    ],
    featureImage: "/img/hairstyling-messy-braid.jpg",
    featureAlt: "Messy bridal braid with pearl hair pins styled by a Chennai bridal hair stylist",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Styling time", v: "1 – 1.5 hrs" },
      { k: "Extensions", v: "Platinum package" },
      { k: "Flowers", v: "You supply" },
    ],

    faqs: [
      {
        q: "How much does a bridal hair stylist cost in Chennai?",
        a: "Bridal hairstyling is included in all our packages from ₹7,999, alongside makeup and saree draping. Hair extensions are included in the Platinum package at ₹14,999 or can be added to the others for an agreed difference.",
      },
      {
        q: "How long does bridal hairstyling take?",
        a: "One to one and a half hours on its own. A full jadai alangaram with flowers takes longer, and that time is built into your written getting-ready schedule.",
      },
      {
        q: "Can you style short or thin hair for a wedding?",
        a: "Yes. Extensions give length and padding gives volume, so a traditional braid is achievable on most hair. For very short hair a structured bun with flowers is often the better and more comfortable option.",
      },
      {
        q: "Do you provide hair extensions?",
        a: "Yes — extensions are included in the Platinum package and can be added to any other package. They are colour-matched and blended into your own hair rather than clipped on visibly.",
      },
      {
        q: "Should I wash my hair before the wedding?",
        a: "Wash it the night before, not on the morning. Day-old hair grips a style much better. Skip heavy conditioner and serum at the roots, and arrive completely dry.",
      },
      {
        q: "Will the hairstyle hold through the whole day?",
        a: "It is built to. The base is sectioned and secured for the weight it will carry, and we re-pin between functions so the garland exchange and the hugs do not undo it.",
      },
      {
        q: "Do you do a different hairstyle for the reception?",
        a: "Yes, and most brides want one. The morning jadai comes out, hair is brushed through and set into a fresh evening style — usually a sleek bun or soft waves.",
      },
      {
        q: "Do you supply the flowers for the hair?",
        a: "No, you arrange those with your florist — jasmine, roses and kanakambaram. We will tell you roughly how much to order for your hair length, and we build them in on the morning.",
      },
    ],
    related: ["bridal-makeup-artist", "bridal-styling", "south-indian-bridal-hairstyles"],
  },

  /* =================================================================
     CLUSTERS
     ================================================================= */
  {
    slug: "bridal-hairstyles",
    nav: "Bridal Hairstyles",
    title:
      "Bridal Hairstyles in Chennai — Which Suits Your Saree",
    description:
      "Bridal hairstyles in Chennai by Shaarmika's Bridal Studio. Braids, buns and half-up styles chosen against your neckline, jewellery and function.",

    eyebrow: "Choosing a Style",
    h1: "Bridal Hairstyles",
    h1Accent: "in Chennai",
    intro:
      "The right bridal hairstyle is decided by three things you already know: your hair type, your neckline and which function it is for. Everything else is decoration.",
    points: [
      "Braids, buns & half-up",
      "Matched to your neckline",
      "Different look per function",
      "Works on real hair lengths",
    ],
    heroImage: "/img/hairstyling-messy-braid.jpg",
    heroAlt:
      "Bridal hairstyles in Chennai — messy bridal braid with pearl pins on a blue Kanjivaram saree",

    valueEyebrow: "The Options",
    valueTitle: "Six styles, and who",
    valueAccent: "each suits",
    valueLead:
      "Rather than a mood board, here is the honest version — what each style demands and who it actually works for.",
    values: [
      {
        icon: "sparkle",
        title: "Traditional jadai",
        text: "The full South Indian braid with flowers and kunjalam. Needs length or extensions, and is the natural choice for a muhurtham.",
      },
      {
        icon: "user",
        title: "Messy braid",
        text: "A softer, textured plait with pinned flowers. Very forgiving on fine hair and much lighter to wear through a long day.",
      },
      {
        icon: "palette",
        title: "Volume bun",
        text: "Padded, sleek and secure. The best option for short hair, for receptions, and for anyone who dislikes weight hanging down their back.",
      },
      {
        icon: "drop",
        title: "Floral bun",
        text: "A bun wrapped in jasmine or roses. Traditional, comfortable and particularly good for valaikappu and daytime functions.",
      },
      {
        icon: "clock",
        title: "Half-up styling",
        text: "Hair down with the front secured. Suits engagements and lighter functions, but not a full day of ritual — it will not survive garlands.",
      },
      {
        icon: "van",
        title: "Soft waves",
        text: "Reception favourite with a lehenga or a designer saree. Needs a heat-set and setting spray to hold in Chennai humidity.",
      },
    ],

    featureEyebrow: "How To Choose",
    featureTitle: "Let the neckline",
    featureAccent: "decide",
    featureLead:
      "Most brides choose a hairstyle from photographs and then fight with it on the day. Start from the outfit instead.",
    featureList: [
      {
        label: "Heavy embroidered blouse",
        text: "Put the hair up. A bun or a braid pulled forward keeps the back of the blouse visible — you paid for that work, it should be in the photographs.",
      },
      {
        label: "Backless or deep-back blouse",
        text: "A braid worn to the front or a high bun. Hair covering an open back defeats the design entirely.",
      },
      {
        label: "High-neck or closed blouse",
        text: "You have freedom here. Loose waves and half-up styles work because there is nothing behind the hair to hide.",
      },
      {
        label: "Heavy jewellery on the neck",
        text: "A full temple set needs hair off the neck so nothing competes or tangles. Up is almost always the right answer.",
      },
      {
        label: "Then check the function",
        text: "Anything down or half-up struggles through a full muhurtham. Save those for the engagement or the reception.",
      },
    ],
    featureImage: "/img/bride-portfolio-06.jpg",
    featureAlt: "Bridal hairstyle with flowers styled for a wedding in Chennai",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Styling time", v: "1 – 1.5 hrs" },
      { k: "Second style", v: "Quoted upfront" },
      { k: "Trial", v: "Gold & Platinum" },
    ],

    faqs: [
      {
        q: "Which bridal hairstyle suits my face shape?",
        a: "Face shape matters less than most articles suggest. Your neckline, your jewellery and the length of the function have far more influence on what actually works — that is where we start.",
      },
      {
        q: "What is the best hairstyle for a muhurtham?",
        a: "A jadai or a secured bun. Anything worn down or half-up will not survive the garland exchange, the sitting and the hours of ritual that a muhurtham involves.",
      },
      {
        q: "Can I have a different hairstyle for each function?",
        a: "Yes, and it makes the photographs from each event look distinct. The second style is planned at the trial and quoted before you confirm.",
      },
      {
        q: "How long does bridal hairstyling take?",
        a: "One to one and a half hours for most styles. A full jadai alangaram with flower work takes longer, and that is written into your getting-ready schedule.",
      },
      {
        q: "Will my hairstyle hold in Chennai humidity?",
        a: "It is set for it. Heat-setting, the right products and secure pinning are what stop a style dropping, and we re-pin between functions as well.",
      },
      {
        q: "Can you do bridal hairstyles on short hair?",
        a: "Yes. Extensions provide length for a braid, and padded buns work beautifully on short hair. Send us a photo of your hair and we will tell you honestly what will and will not work.",
      },
      {
        q: "Do I need to bring anything for my hairstyle?",
        a: "Your flowers, ordered from your florist, and any hair accessories such as jadai billai, kunjalam or pins you want used. We bring everything else.",
      },
      {
        q: "Is hairstyling included with bridal makeup?",
        a: "Yes. All our bridal packages from ₹7,999 include makeup, hairstyling and draping together — hair is never charged as a separate add-on.",
      },
    ],
    related: ["south-indian-bridal-hairstyles", "bridal-bun-hairstyles", "bridal-braid-hairstyles"],
  },

  {
    slug: "south-indian-bridal-hairstyles",
    nav: "South Indian Hairstyles",
    title:
      "South Indian Bridal Hairstyles — Jadai & Poola Jada",
    description:
      "South Indian bridal hairstyles in Chennai by Shaarmika's Bridal Studio. Jadai alangaram, poola jada, jasmine work, kunjalam and temple hair jewellery.",

    eyebrow: "Jadai Alangaram",
    h1: "South Indian Bridal Hairstyles",
    h1Accent: "in Chennai",
    intro:
      "Jadai alangaram, poola jada and jasmine work are their own discipline — real flowers, temple hair jewellery and a braid engineered to hold several hundred grams for fourteen hours.",
    points: [
      "Jadai alangaram & poola jada",
      "Real jasmine & kanakambaram",
      "Kunjalam & jadai billai set",
      "Weighted to sit correctly",
    ],
    heroImage: "/img/jadai-alangaram-flower-work.jpg",
    heroAlt:
      "South Indian bridal hairstyle in Chennai — full flower jadai alangaram with kunjalam for a Tamil bride",

    valueEyebrow: "The Elements",
    valueTitle: "What goes into a",
    valueAccent: "full jadai",
    valueLead:
      "A traditional South Indian bridal braid is assembled from parts, in order. Every one of them changes how it sits and how long it holds.",
    values: [
      {
        icon: "sparkle",
        title: "Jadai billai",
        text: "The graduated temple-motif plates pinned down the length of the braid. Placed largest to smallest so the taper follows your natural braid shape.",
      },
      {
        icon: "drop",
        title: "Poola jada — the flower braid",
        text: "Jasmine, kanakambaram and roses arranged in bands down the plait. The Telugu poola jada is denser and more sculptural than a Tamil jadai; both are built the same way underneath.",
      },
      {
        icon: "user",
        title: "Kunjalam at the tail",
        text: "The gold tassels that finish the braid and give it weight so it hangs straight instead of curling forward as you move.",
      },
      {
        icon: "palette",
        title: "Nagar and rakodi at the crown",
        text: "The crown pieces that anchor the whole arrangement. Set first, because everything below hangs off the tension they create.",
      },
      {
        icon: "clock",
        title: "Gajra and veni",
        text: "Jasmine strings wrapped around a bun or laid along the braid. Light, fragrant and the fastest way to make a simple style look complete.",
      },
      {
        icon: "van",
        title: "Temple jewellery balance",
        text: "The hair is styled against your actual maang tikka, nathu and necklace so nothing sits on top of anything else.",
      },
    ],

    featureEyebrow: "Flowers",
    featureTitle: "Ordering your",
    featureAccent: "flowers",
    featureLead:
      "Brides consistently under-order. Here is what to ask your florist for, so the jadai is not half-empty by the last section.",
    featureList: [
      {
        label: "Jasmine — order by the muzham",
        text: "For a full-length jadai, budget around six to eight muzham of jasmine. Ask for it strung, not loose, and collected on the morning rather than the night before.",
      },
      {
        label: "Kanakambaram for contrast",
        text: "The orange firecracker flower that gives a Tamil jadai its colour bands against white jasmine. Two to three muzham is usually enough.",
      },
      {
        label: "Roses for the crown and bands",
        text: "Twenty to thirty individual roses, stems trimmed short. Red and deep pink hold their colour under hall lighting better than pale shades.",
      },
      {
        label: "Keep them cool, not cold",
        text: "A damp cloth in a basket at room temperature. Refrigerating jasmine browns the petals, and it will show in every close-up.",
      },
      {
        label: "Tell your florist the time",
        text: "For a 3 AM start the flowers need to arrive by 2:30. Florists who are told 'morning' routinely deliver at 7, and by then the jadai is finished.",
      },
    ],
    featureImage: "/img/bride-portfolio-04.jpg",
    featureAlt: "Tamil bride with a full flower jadai alangaram at a Chennai wedding hall",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Jadai build time", v: "1.5 – 2 hrs" },
      { k: "Jasmine needed", v: "~6–8 muzham" },
      { k: "Extensions", v: "If length needed" },
    ],

    faqs: [
      {
        q: "What is jadai alangaram?",
        a: "The traditional South Indian bridal braid decoration — jadai billai plates, flowers, a rakodi or nagar at the crown and kunjalam tassels at the tail, assembled onto a braid built to carry the weight.",
      },
      {
        q: "What is the difference between jadai and poola jada?",
        a: "They are regional versions of the same idea. The Tamil jadai typically alternates jasmine and kanakambaram in bands along the braid with billai plates; the Telugu poola jada is usually denser and more sculptural, built almost entirely from flowers.",
      },
      {
        q: "How many flowers do I need for a jadai?",
        a: "For a full-length jadai, roughly six to eight muzham of strung jasmine, two to three of kanakambaram and twenty to thirty roses. We will confirm the amount once we have seen your hair length at the trial.",
      },
      {
        q: "Do you supply the flowers and jadai billai?",
        a: "No — flowers come from your florist and the billai, kunjalam and rakodi are usually family pieces or rented with your jewellery. We build everything you bring into the braid on the morning.",
      },
      {
        q: "Can I have a jadai if my hair is short?",
        a: "Yes, with extensions for length. They are colour-matched and blended in, and once the flowers and billai are on, the join is not visible.",
      },
      {
        q: "How long does a full jadai take to build?",
        a: "One and a half to two hours on top of the base hairstyling, which is why muhurtham mornings start so early. It is written into your schedule so nothing gets rushed.",
      },
      {
        q: "Is a full jadai heavy to wear?",
        a: "It has real weight, but distribution is what matters. We spread it down the braid rather than loading the crown, which is what prevents the headaches brides sometimes describe.",
      },
      {
        q: "Will the flowers stay fresh all day?",
        a: "Jasmine and kanakambaram hold well if they are collected on the morning and kept at room temperature under a damp cloth. Refrigerating them causes browning, so please do not.",
      },
    ],
    related: ["bridal-braid-hairstyles", "south-indian-bridal-makeup", "tamil-bridal-makeup"],
  },

  {
    slug: "bridal-bun-hairstyles",
    nav: "Bridal Bun Hairstyles",
    title:
      "Bridal Bun Hairstyles Chennai — Works on Short Hair Too",
    description:
      "Bridal bun hairstyles in Chennai by Shaarmika's Bridal Studio. Volume, floral and sleek buns that hold all day and work even on short hair.",

    eyebrow: "Bun Styling",
    h1: "Bridal Bun Hairstyles",
    h1Accent: "in Chennai",
    intro:
      "The most practical bridal hairstyle there is: nothing to catch on a garland, nothing sitting against your neck, and the one option that works on genuinely short hair.",
    points: [
      "Works on short hair",
      "Nothing to catch on garlands",
      "Cooler through long functions",
      "Reception & muhurtham",
    ],
    heroImage: "/img/bride-portfolio-03.jpg",
    heroAlt:
      "Bridal bun hairstyle in Chennai — volume bun with flowers for a South Indian bride",

    valueEyebrow: "Bun Types",
    valueTitle: "Four buns, four",
    valueAccent: "different jobs",
    valueLead:
      "Bun is not one hairstyle. These four behave completely differently and suit different functions.",
    values: [
      {
        icon: "sparkle",
        title: "Volume bun",
        text: "Padded underneath for height and shape. The workhorse — photographs well from every angle and holds heavy hair jewellery without sagging.",
      },
      {
        icon: "drop",
        title: "Floral bun",
        text: "Wrapped in jasmine gajra or roses. Traditional, fragrant and the natural pairing with a Kanjivaram and temple jewellery.",
      },
      {
        icon: "palette",
        title: "Sleek low bun",
        text: "Smooth, polished and modern. The reception choice with a lehenga or a designer saree, particularly with statement earrings.",
      },
      {
        icon: "user",
        title: "Braided bun",
        text: "A plait coiled and pinned into a bun shape. Gives texture and detail from behind, and holds better than a twisted bun on fine hair.",
      },
      {
        icon: "clock",
        title: "Comfortable for hours",
        text: "Weight sits at the back of the head rather than hanging. Most brides who have worn both say a bun is noticeably easier over a full day.",
      },
      {
        icon: "van",
        title: "Cooler in a warm hall",
        text: "Hair completely off the neck makes a genuine difference through a Chennai afternoon function. It is not a small thing.",
      },
    ],

    featureEyebrow: "Making It Hold",
    featureTitle: "Why buns",
    featureAccent: "collapse",
    featureLead:
      "A dropped bun by mid-afternoon is almost always one of these five failures. All of them are avoidable.",
    featureList: [
      {
        label: "Freshly washed hair",
        text: "Clean hair is slippery and will not grip. Wash the night before and arrive dry — this single change fixes most bun problems.",
      },
      {
        label: "No structure underneath",
        text: "A bun needs a secured base and padding to build against. Twisting hair and pinning it is not a bridal hairstyle; it is a lunchtime one.",
      },
      {
        label: "Wrong pins, too few",
        text: "U-pins to shape, bobby pins to anchor, and considerably more of both than feels reasonable. Pins should cross, not sit parallel.",
      },
      {
        label: "Flowers added too early",
        text: "Gajra goes on after the bun is fully set, never woven in as you build. Otherwise it drags the shape down as the flowers settle.",
      },
      {
        label: "Never re-checked",
        text: "We re-pin between functions. Any bun worn for twelve hours will loosen; the fix is a two-minute check, not a different hairstyle.",
      },
    ],
    featureImage: "/img/bride-portfolio-09.jpg",
    featureAlt: "Floral bridal bun with jasmine gajra styled in Chennai",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Styling time", v: "45 – 75 mins" },
      { k: "Works on", v: "Short hair too" },
      { k: "Padding", v: "Colour-matched" },
    ],

    faqs: [
      {
        q: "Is a bun suitable for a muhurtham?",
        a: "Yes, very much so. Many families prefer a jadai for the muhurtham, but a floral or volume bun is entirely traditional, more comfortable, and holds jewellery just as well.",
      },
      {
        q: "Can you do a bridal bun on short hair?",
        a: "Yes — this is the main reason to choose a bun. With colour-matched padding and a few extensions, a full bun shape is achievable on hair as short as chin length.",
      },
      {
        q: "How long does a bridal bun take?",
        a: "Forty-five to seventy-five minutes depending on the type and how much flower work goes into it. That is generally faster than a full jadai.",
      },
      {
        q: "Will the bun stay up all day?",
        a: "It will if it is built on a proper base with enough pins and re-checked between functions. Wash your hair the night before rather than the morning — that is the biggest single factor.",
      },
      {
        q: "Can I have flowers on a bun?",
        a: "Yes. Jasmine gajra wrapped around the bun, or roses pinned into it. Order the flowers through your florist and we will set them once the bun is fully secured.",
      },
      {
        q: "Which bun suits a reception?",
        a: "A sleek low bun usually. It is polished, modern, keeps the neckline clear for statement earrings, and reads as clearly different from a morning jadai in photographs.",
      },
      {
        q: "Is a bun cooler than a braid?",
        a: "Noticeably, yes. Hair completely off the neck makes a real difference through a warm Chennai function, which is why many brides switch to a bun for the evening.",
      },
      {
        q: "Do you use padding or a donut?",
        a: "Colour-matched padding where volume is needed. It is always covered completely by your own hair, so nothing shows in photographs from any angle.",
      },
    ],
    related: ["bridal-braid-hairstyles", "bridal-hairstyles", "bridal-hair-extensions"],
  },

  {
    slug: "bridal-braid-hairstyles",
    nav: "Bridal Braid Hairstyles",
    title:
      "Bridal Braid Hairstyles Chennai — Jadai to Messy Braids",
    description:
      "Bridal braid hairstyles in Chennai by Shaarmika's Bridal Studio. Traditional jadai, messy, fishtail and side braids secured for the garland exchange.",

    eyebrow: "Braid Work",
    h1: "Bridal Braid Hairstyles",
    h1Accent: "in Chennai",
    intro:
      "The braid is the South Indian bridal hairstyle — but there is a wide range between a tight traditional jadai and a soft textured plait, and they suit very different brides.",
    points: [
      "Traditional to messy braids",
      "Flowers & billai worked in",
      "Extensions for length",
      "Held for the full day",
    ],
    heroImage: "/img/bridal-hairstyling-braid.jpg",
    heroAlt:
      "Bridal braid hairstyle in Chennai — traditional South Indian braid with jasmine and rose jadai work",

    valueEyebrow: "Braid Styles",
    valueTitle: "From tight tradition to",
    valueAccent: "soft texture",
    valueLead:
      "Where you sit on this range is mostly about how traditional the function is and how much weight you want to wear.",
    values: [
      {
        icon: "sparkle",
        title: "Classic jadai braid",
        text: "Tight, sleek and built to carry a full alangaram of flowers and billai. The muhurtham standard, and the heaviest of the options.",
      },
      {
        icon: "drop",
        title: "Messy braid",
        text: "Loosened and textured after plaiting, with flowers pinned rather than woven. Much lighter, very forgiving on fine hair, and currently the most requested.",
      },
      {
        icon: "user",
        title: "Fishtail braid",
        text: "A finer, more intricate weave that photographs beautifully from behind. Needs reasonable length and a little more time.",
      },
      {
        icon: "palette",
        title: "Side-swept braid",
        text: "Worn over one shoulder. The right answer with a backless or heavily embroidered blouse, and a reception favourite.",
      },
      {
        icon: "clock",
        title: "Braided crown detail",
        text: "Small braids taken back from the hairline into the main plait. Adds detail at the front, where most close-up photographs are taken.",
      },
      {
        icon: "van",
        title: "Any of them, with extensions",
        text: "Every style here works on shorter hair once colour-matched extensions are blended in for length and body.",
      },
    ],

    featureEyebrow: "Wear & Hold",
    featureTitle: "Surviving the",
    featureAccent: "garland exchange",
    featureLead:
      "The maalai maatral is the single hardest moment for bridal hair. A braid takes the full force of it.",
    featureList: [
      {
        label: "Anchor the crown first",
        text: "The crown section is secured independently before the braid is started, so a pull on the plait cannot drag the front of the hairstyle back.",
      },
      {
        label: "Braid tension, then release",
        text: "Plaited firmly and then loosened deliberately in controlled places. A braid that is loosened as it is made is one that unravels.",
      },
      {
        label: "Weight at the tail",
        text: "Kunjalam is not only decorative. The weight keeps the braid hanging straight and stops it swinging forward when you are lifted or turned.",
      },
      {
        label: "Flowers pinned, not tied",
        text: "Individually pinned so a single flower coming loose does not take a whole band with it.",
      },
      {
        label: "Re-checked between rituals",
        text: "We check and re-pin after the garland exchange and before the photo session. Two minutes, and it is why the last photos still look like the first.",
      },
    ],
    featureImage: "/img/bride-portfolio-08.jpg",
    featureAlt: "Bridal braid decorated with fresh flowers for a traditional Tamil wedding",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Braid + flowers", v: "1.5 – 2 hrs" },
      { k: "Extensions", v: "If length needed" },
      { k: "Flowers", v: "You supply" },
    ],

    faqs: [
      {
        q: "Which braid is best for a South Indian wedding?",
        a: "A classic jadai braid for the muhurtham if you want the full traditional look, or a messy braid if you would rather something lighter and softer. Both take flowers and billai; the messy version is considerably more comfortable.",
      },
      {
        q: "Can you do a bridal braid on short hair?",
        a: "Yes, with colour-matched extensions blended into your own hair. Once the flowers and jadai billai are set, there is no visible join.",
      },
      {
        q: "How long does a bridal braid with flowers take?",
        a: "One and a half to two hours including the flower work, on top of the base preparation. That time is written into your getting-ready schedule.",
      },
      {
        q: "Will a braid survive the garland exchange?",
        a: "It will if the crown is anchored separately before the braid is started. That is the specific failure point, and it is the first thing we secure.",
      },
      {
        q: "What is a messy braid and who does it suit?",
        a: "A plait that is loosened and textured after it is made, with flowers pinned in rather than woven through. It suits fine hair, long days and brides who find a tight jadai too heavy.",
      },
      {
        q: "Can I wear a braid with a backless blouse?",
        a: "Yes — a side-swept braid over one shoulder is the usual solution. It keeps the back visible while still giving you a traditional braid in the photographs.",
      },
      {
        q: "Do you use jadai billai and kunjalam?",
        a: "Yes, if you bring them. They are usually family pieces or rented with your jewellery, and we set them into the braid on the morning.",
      },
      {
        q: "Is a braid heavier than a bun?",
        a: "With a full alangaram, yes noticeably. That weight is what keeps it hanging correctly, but if it concerns you, a messy braid or a bun is the more comfortable choice.",
      },
    ],
    related: ["south-indian-bridal-hairstyles", "bridal-bun-hairstyles", "bridal-hair-extensions"],
  },

  {
    slug: "bridal-hair-extensions",
    nav: "Bridal Hair Extensions",
    title:
      "Bridal Hair Extensions in Chennai — Clip-In, Same Day",
    description:
      "Bridal hair extensions in Chennai by Shaarmika's Bridal Studio. Colour-matched clip-ins fitted on the morning for length and volume, with no damage.",

    eyebrow: "Length & Volume",
    h1: "Bridal Hair Extensions",
    h1Accent: "in Chennai",
    intro:
      "The unglamorous secret behind most full-length bridal jadais. Fitted on the morning, blended into your own hair, and removed the same night — no commitment, no damage.",
    points: [
      "Clip-in, fitted on the day",
      "Colour-matched to your hair",
      "Length or volume, or both",
      "Removed the same night",
    ],
    heroImage: "/img/bride-portfolio-06.jpg",
    heroAlt:
      "Bridal hair extensions in Chennai — long braided bridal hairstyle created with blended extensions",

    valueEyebrow: "Why Extensions",
    valueTitle: "What they actually",
    valueAccent: "solve",
    valueLead:
      "Extensions are not about pretending to have different hair. They solve four specific structural problems on a wedding morning.",
    values: [
      {
        icon: "user",
        title: "Length for a full jadai",
        text: "A traditional alangaram needs a certain braid length to look proportioned. Extensions get you there without growing your hair for two years.",
      },
      {
        icon: "sparkle",
        title: "Volume for fine hair",
        text: "A thin braid disappears under heavy billai and flowers. Added body makes the plait wide enough to carry the decoration properly.",
      },
      {
        icon: "drop",
        title: "Even taper",
        text: "Layered hair braids to an uneven, wispy tail. Extensions fill the lower sections so the braid tapers cleanly into the kunjalam.",
      },
      {
        icon: "palette",
        title: "Colour matched",
        text: "Matched to your mid-lengths and ends rather than your roots, which is where they will actually sit. Mismatched extensions are obvious in flash photography.",
      },
      {
        icon: "clock",
        title: "Fitted in 15 minutes",
        text: "Clip-ins go in as part of the hairstyling, before the braid or bun is built. It adds very little to the morning schedule.",
      },
      {
        icon: "van",
        title: "No damage, no commitment",
        text: "Clip-in only. Nothing is glued, taped or bonded, and everything comes out the same night without touching your own hair.",
      },
    ],

    featureEyebrow: "Practicalities",
    featureTitle: "What to know",
    featureAccent: "beforehand",
    featureLead:
      "Five honest points brides usually only discover on the wedding morning.",
    featureList: [
      {
        label: "Match at the trial, not the day",
        text: "Colour matching under your own lighting, at the trial, is the only reliable way. Matching at 3 AM under a hall tube light is guesswork.",
      },
      {
        label: "Bring them if you own them",
        text: "Extensions are included in the Platinum package. If you already own a set, bring them and we will work with those instead.",
      },
      {
        label: "They add real weight",
        text: "A full set plus flowers plus billai is a noticeable load. If you have neck or shoulder issues, tell us and we will build lighter.",
      },
      {
        label: "Wash and dry them beforehand",
        text: "If they are your own and have been worn before, wash them a few days ahead. Old product build-up stops them blending.",
      },
      {
        label: "Removal is part of the service",
        text: "For same-day reception turnarounds we take them out and re-set them for the evening style rather than leaving them in all day.",
      },
    ],
    featureImage: "/img/hairstyling-messy-braid.jpg",
    featureAlt: "Bridal hair with extensions blended into a braided style in Chennai",

    facts: [
      { k: "Included in", v: "Platinum ₹14,999" },
      { k: "Add-on", v: "Quoted upfront" },
      { k: "Fitting time", v: "~15 mins" },
      { k: "Type", v: "Clip-in only" },
    ],

    faqs: [
      {
        q: "Do you provide hair extensions or should I buy my own?",
        a: "Extensions are included in the Platinum package at ₹14,999 and can be added to any other package for an agreed difference. If you already own a set you are welcome to bring it and we will work with that.",
      },
      {
        q: "Will hair extensions damage my hair?",
        a: "We only use clip-ins. Nothing is glued, taped or bonded, and they come out the same night. The main risk with any extension is pulling, and clip-ins are the gentlest option available.",
      },
      {
        q: "Will the extensions be visible in photographs?",
        a: "Not when they are matched and fitted properly. We colour-match to your mid-lengths and ends at the trial rather than on the wedding morning, which is where mismatches usually come from.",
      },
      {
        q: "How much length can extensions add?",
        a: "Comfortably six to ten inches, which is normally the difference between a braid that looks short under a full jadai and one that looks proportioned.",
      },
      {
        q: "Are extensions heavy to wear?",
        a: "A full set has real weight, and with flowers and billai on top it is noticeable. We can build a lighter version if you have neck or shoulder concerns — just say so at the trial.",
      },
      {
        q: "Can extensions be used for a bun as well?",
        a: "Yes. They add the volume that makes a padded bun look full and natural, and they are often more useful for a bun than for a braid on very fine hair.",
      },
      {
        q: "How long does fitting take on the wedding morning?",
        a: "About fifteen minutes as part of the hairstyling, before the braid or bun is built. It adds very little to the overall schedule.",
      },
      {
        q: "Can you remove them before the reception?",
        a: "Yes, and we usually do. For a same-day turnaround the extensions come out, hair is brushed through, and they are re-set for the evening style rather than being left in all day.",
      },
    ],
    related: ["bridal-bun-hairstyles", "bridal-braid-hairstyles", "bridal-hair-stylist"],
  },
];
