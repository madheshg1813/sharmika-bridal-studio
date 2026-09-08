import type { PageInput } from "./types";

/**
 * Pillar 4 — Bridal Styling (draping and jewellery), kept deliberately separate
 * from hairstyling. Madisar has its own page because it is genuinely offered in
 * both Iyer and Iyengar styles; if that ever stops being true, fold it back into
 * the saree draping page rather than leaving a thin page live.
 */
export const bridalStylingPages: PageInput[] = [
  /* =================================================================
     PILLAR
     ================================================================= */
  {
    slug: "bridal-styling",
    kind: "pillar",
    nav: "Bridal Styling",
    title:
      "Bridal Styling in Chennai — Draping & Jewellery Setting",
    description:
      "Bridal styling in Chennai by Shaarmika's Bridal Studio. Saree and dupatta draping plus jewellery setting, pinned to hold through every ceremony.",

    eyebrow: "Bridal Styling",
    h1: "Bridal Styling",
    h1Accent: "in Chennai",
    intro:
      "Makeup and hair get the attention, but draping and jewellery setting are what people actually see from across a hall. Pleats that stay sharp and jewellery that sits level, all day.",
    points: [
      "Draped to your body, not a standard",
      "Madisar, Kanjivaram & lehenga",
      "Jewellery set and weighted",
      "Re-pinned between functions",
    ],
    heroImage: "/img/saree-draping-service.jpg",
    heroAlt:
      "Bridal styling in Chennai — bride in a green Kanjivaram silk saree with professional draping and jewellery",

    valueEyebrow: "The Finishing Craft",
    valueTitle: "What styling actually",
    valueAccent: "decides",
    valueLead:
      "A perfect face above a badly pinned drape reads as a badly styled bride. This is the half of the job that gets talked about least.",
    values: [
      {
        icon: "user",
        title: "Pleats set to your height",
        text: "Number and depth of pleats are set to your height and the saree's border, so the fall breaks at the right point on your foot rather than pooling.",
      },
      {
        icon: "sparkle",
        title: "Pallu positioned for photographs",
        text: "The pallu is arranged for how you will actually stand and sit through the ceremony, and pinned so it holds that shape when you are moved.",
      },
      {
        icon: "palette",
        title: "Jewellery set level",
        text: "Maang tikka centred to your parting, nathu weighted so it does not drag, necklaces layered so they sit flat instead of riding up.",
      },
      {
        icon: "drop",
        title: "Pinned for movement",
        text: "You will be lifted, garlanded, seated and turned. Pinning is planned for that, not for standing still in front of a mirror.",
      },
      {
        icon: "clock",
        title: "Re-pinned between functions",
        text: "Silk settles and slips over hours. We re-set the drape between the muhurtham and the reception rather than leaving you to tug at it.",
      },
      {
        icon: "van",
        title: "Any fabric, any style",
        text: "Kanjivaram, madisar, half-saree, Gujarati, lehenga and dupatta. Each behaves differently and each is pinned differently.",
      },
    ],

    featureEyebrow: "Before The Day",
    featureTitle: "Bring these and the",
    featureAccent: "drape works",
    featureLead:
      "Most draping problems on a wedding morning are supply problems, not skill problems. Five things to sort in advance.",
    featureList: [
      {
        label: "Get the blouse fitted early",
        text: "A blouse that does not fit cannot be rescued by draping. Have the final fitting at least two weeks out, wearing the actual jewellery.",
      },
      {
        label: "Pre-pleat heavy Kanjivarams",
        text: "Very stiff new silk holds a pleat far better if it has been pressed into shape beforehand. Ask your tailor or send it for pre-pleating.",
      },
      {
        label: "Bring a proper petticoat",
        text: "Matched in colour, correct length, with a drawstring that holds. This unglamorous item is the foundation the entire drape hangs from.",
      },
      {
        label: "Safety pins are not enough",
        text: "We bring bridal pins, but bring your own too. A heavy nine-yard drape uses more pins than most brides expect.",
      },
      {
        label: "Have your jewellery in one box",
        text: "Everything in one place, untangled, before the morning. Ten minutes hunting for a missing nathu at 4 AM costs the schedule far more than it should.",
      },
    ],
    featureImage: "/img/saree-draping-kanjivaram.jpg",
    featureAlt: "Kanjivaram bridal saree draped and pinned by a bridal stylist in Chennai",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Draping time", v: "30 – 60 mins" },
      { k: "Madisar", v: "Allow 60+ mins" },
      { k: "Re-pinning", v: "Between functions" },
    ],

    faqs: [
      {
        q: "Is saree draping included with bridal makeup?",
        a: "Yes. Every package from ₹7,999 includes makeup, hairstyling and draping together. Draping is never charged as a separate add-on for a bridal booking.",
      },
      {
        q: "How long does bridal saree draping take?",
        a: "Thirty to sixty minutes for a standard Kanjivaram or lehenga. A madisar takes over an hour, so tell us at booking and the extra time goes into the schedule.",
      },
      {
        q: "Do you drape madisar sarees?",
        a: "Yes, in both the Iyer and Iyengar styles. It is a nine-yard drape with a completely different structure, and it needs to be planned for rather than added on the morning.",
      },
      {
        q: "Will the pleats hold through the whole ceremony?",
        a: "They are pinned to hold through sitting, being garlanded and being moved. Silk does settle over hours, so we re-pin between functions rather than leaving you adjusting it yourself.",
      },
      {
        q: "Do you set the bridal jewellery too?",
        a: "Yes — maang tikka, nathu, necklaces, waist belt and hair jewellery are all set and weighted as part of the booking so they sit level and stay put.",
      },
      {
        q: "What should I bring for the draping?",
        a: "The saree, a well-fitted blouse, a matching petticoat with a working drawstring, plenty of safety pins, and all your jewellery together in one box.",
      },
      {
        q: "Can you drape a lehenga dupatta?",
        a: "Yes, in several styles — single-side, double dupatta, over the head or belt-set. We will show you the options at the trial against your actual outfit.",
      },
      {
        q: "Can I book draping on its own without makeup?",
        a: "Yes, draping-only bookings are possible and are quoted separately. Tell us the outfit and the function and you will have a price the same day.",
      },
    ],
    related: ["bridal-saree-draping", "bridal-makeup-artist", "bridal-hair-stylist"],
  },

  /* =================================================================
     CLUSTERS
     ================================================================= */
  {
    slug: "bridal-saree-draping",
    nav: "Bridal Saree Draping",
    title:
      "Bridal Saree Draping Chennai — Pleats That Stay Sharp",
    description:
      "Bridal saree draping in Chennai by Shaarmika's Bridal Studio. Kanjivaram, half-saree and lehenga drapes pinned to your shape and easy to sit in.",

    eyebrow: "Saree Draping",
    h1: "Bridal Saree Draping",
    h1Accent: "in Chennai",
    intro:
      "A heavy Kanjivaram is difficult fabric. Draping one so it holds sharp pleats through a ceremony — without pulling at the blouse or dragging at the shoulder — is a genuine skill.",
    points: [
      "Kanjivaram, silk & half-saree",
      "Pleats set to your height",
      "Pallu pinned for photos",
      "Comfortable to sit in",
    ],
    heroImage: "/img/saree-draping-kanjivaram.jpg",
    heroAlt:
      "Bridal saree draping in Chennai — bride in a green Kanjivaram saree with kundan jewellery, professionally draped",

    valueEyebrow: "Drape Styles",
    valueTitle: "Six drapes we do",
    valueAccent: "regularly",
    valueLead:
      "Each of these hangs differently and needs a different pinning plan. The choice usually follows the function and the community.",
    values: [
      {
        icon: "sparkle",
        title: "Classic Tamil Kanjivaram",
        text: "Six yards, crisp pleats, pallu over the left shoulder and pinned flat so the border pattern reads clearly in photographs.",
      },
      {
        icon: "user",
        title: "Half-saree (langa voni)",
        text: "For the ritu kala samskara and younger family members. Skirt, blouse and davani set so the davani sits without slipping all evening.",
      },
      {
        icon: "palette",
        title: "Seedha pallu",
        text: "Pallu taken over the right shoulder and spread across the front. Shows off heavy pallu work, and common for North Indian style receptions.",
      },
      {
        icon: "drop",
        title: "Butterfly pallu",
        text: "Narrow, gathered pleats at the shoulder. Lighter and more modern — a reception choice, particularly with a georgette or lighter silk.",
      },
      {
        icon: "clock",
        title: "Gujarati drape",
        text: "Pallu front to back over the right shoulder, spread across the chest. Requested for mixed-community weddings and some receptions.",
      },
      {
        icon: "van",
        title: "Reception & designer sarees",
        text: "Lighter fabrics need entirely different pinning from a stiff Kanjivaram — they slip where silk holds, so the approach changes.",
      },
    ],

    featureEyebrow: "The Fabric",
    featureTitle: "Why a Kanjivaram",
    featureAccent: "fights you",
    featureLead:
      "Heavy silk is beautiful and uncooperative. Understanding how it behaves is most of what good draping is.",
    featureList: [
      {
        label: "Weight pulls the drape down",
        text: "A nine-hundred-gram saree drags at the shoulder over hours. Weight is taken at the waist and the shoulder is pinned to relieve it.",
      },
      {
        label: "Stiff silk will not hold a fold",
        text: "New Kanjivaram resists pleating until it has been worked. Pre-pleating or pressing beforehand makes an enormous difference on the morning.",
      },
      {
        label: "Zari borders slip on themselves",
        text: "Metallic borders are slippery. Pleats need pinning through the border, not just at the waistband, or they open as you walk.",
      },
      {
        label: "You have to be able to sit",
        text: "A muhurtham involves hours of sitting cross-legged. The drape is set with that in mind, not for a standing portrait.",
      },
      {
        label: "It settles as the day goes",
        text: "Silk relaxes with body heat. Re-pinning between functions is normal and expected, and it takes about five minutes.",
      },
    ],
    featureImage: "/img/bride-portfolio-02.jpg",
    featureAlt: "Bride in a draped silk saree at her wedding venue in Chennai",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Draping time", v: "30 – 45 mins" },
      { k: "Styles", v: "6 regular drapes" },
      { k: "Draping only", v: "Quoted on ask" },
    ],

    faqs: [
      {
        q: "How much does bridal saree draping cost in Chennai?",
        a: "It is included in every bridal package from ₹7,999, alongside makeup and hairstyling. Draping-only bookings without makeup are also possible and quoted separately.",
      },
      {
        q: "How long does it take to drape a bridal Kanjivaram?",
        a: "Thirty to forty-five minutes for a standard six-yard Kanjivaram. Heavier sarees and a madisar take longer, and that time is built into your schedule.",
      },
      {
        q: "What should I bring for the draping?",
        a: "The saree, a well-fitted blouse, a matching petticoat with a working drawstring, and plenty of safety pins. We bring bridal pins as well, but heavy silk uses more than most people expect.",
      },
      {
        q: "Should I get my Kanjivaram pre-pleated?",
        a: "For a new, very stiff silk it genuinely helps — the pleats sit sharper and the drape takes less time on the morning. Your tailor can do it, or a pre-pleating service.",
      },
      {
        q: "Will the drape be comfortable to sit in?",
        a: "That is a design constraint we work to. A muhurtham means hours of sitting, often cross-legged, so the drape is set for that rather than for standing photographs.",
      },
      {
        q: "Can you do a butterfly or seedha pallu?",
        a: "Yes, along with Gujarati, half-saree and classic Tamil drapes. We will show you the options against your actual saree at the trial.",
      },
      {
        q: "Do you re-drape between the muhurtham and reception?",
        a: "Yes. Silk settles over hours and the reception outfit is usually different anyway, so a fresh drape is part of the same-day turnaround.",
      },
      {
        q: "Can you drape a saree for my mother or sister too?",
        a: "Yes, family draping can be added at a per-person rate agreed before you confirm. Tell us the numbers at booking so the time is in the schedule.",
      },
    ],
    related: ["madisar-saree-draping", "bridal-dupatta-draping", "bridal-styling"],
  },

  {
    slug: "madisar-saree-draping",
    nav: "Madisar Draping",
    title:
      "Madisar Draping in Chennai — Iyer & Iyengar, at Home",
    description:
      "Madisar saree draping in Chennai by Shaarmika's Bridal Studio. Traditional nine-yard Iyer and Iyengar drapes for muhurtham and family ceremonies.",

    eyebrow: "Nine Yards",
    h1: "Madisar Saree Draping",
    h1Accent: "in Chennai",
    intro:
      "The nine-yard madisar is a different garment from a six-yard saree, not a longer one. Draped correctly it is comfortable for hours of ritual; draped badly it is unwearable by the second hour.",
    points: [
      "Iyer & Iyengar styles",
      "True nine-yard draping",
      "Comfortable for long rituals",
      "Muhurtham & seemantham",
    ],
    heroImage: "/img/bride-portfolio-05.jpg",
    heroAlt:
      "Madisar saree draping in Chennai — traditional nine-yard Tamil bridal drape with temple jewellery",

    valueEyebrow: "Two Traditions",
    valueTitle: "Iyer and Iyengar are",
    valueAccent: "not the same",
    valueLead:
      "They look similar to an outsider and are noticeably different to your family. Tell us which one your household follows.",
    values: [
      {
        icon: "user",
        title: "Iyer madisar",
        text: "Pleats taken at the back, pallu over the left shoulder, and a distinctive kachcham tuck. The more commonly requested of the two.",
      },
      {
        icon: "sparkle",
        title: "Iyengar madisar",
        text: "Pleats and tuck arranged differently, with the pallu taken over the right shoulder. Getting this wrong is immediately obvious to elders in the family.",
      },
      {
        icon: "clock",
        title: "Allow real time",
        text: "A madisar takes over an hour to drape properly. It cannot be squeezed into the slot planned for a Kanjivaram, so it goes into the schedule at booking.",
      },
      {
        icon: "drop",
        title: "Built to move in",
        text: "Madisar is a working drape — it was made to be lived in. Set correctly you can sit, kneel and walk through a full ceremony comfortably.",
      },
      {
        icon: "palette",
        title: "Seemantham and family ceremonies",
        text: "Not only for brides. Madisar is worn for seemantham, upanayanam and family functions, and we drape for all of them.",
      },
      {
        icon: "van",
        title: "For mothers and elders too",
        text: "Often the bride wears a Kanjivaram and her mother or grandmother wants madisar. That can be added at a per-person rate.",
      },
    ],

    featureEyebrow: "Practicalities",
    featureTitle: "What a madisar",
    featureAccent: "requires",
    featureLead:
      "This drape has stricter requirements than a standard saree, and getting them wrong on the morning is difficult to recover from.",
    featureList: [
      {
        label: "A true nine-yard saree",
        text: "Nine yards, not a six-yard saree with extra fabric. A traditional madisar saree is woven for this drape and behaves accordingly.",
      },
      {
        label: "No petticoat",
        text: "A traditional madisar is worn without one. If you would prefer a petticoat for comfort, tell us in advance because it changes how the tuck is set.",
      },
      {
        label: "The right blouse",
        text: "Ideally a traditional short-sleeved blouse. A modern deep-back or heavily structured blouse fights the drape at the shoulder.",
      },
      {
        label: "Wash and starch beforehand",
        text: "A lightly starched cotton or soft silk madisar holds its shape far better. Very stiff new silk is harder work for both of us.",
      },
      {
        label: "Practise sitting in it",
        text: "If you have never worn one, do a trial drape and sit down in it. The way you sit and stand in a madisar is genuinely different.",
      },
    ],
    featureImage: "/img/bride-portfolio-04.jpg",
    featureAlt: "Traditional nine-yard madisar drape for a Tamil ceremony in Chennai",

    facts: [
      { k: "Madisar draping", v: "Quoted on ask" },
      { k: "Draping time", v: "60 – 75 mins" },
      { k: "Styles", v: "Iyer & Iyengar" },
      { k: "Saree", v: "True 9 yards" },
    ],

    faqs: [
      {
        q: "What is a madisar saree?",
        a: "A traditional nine-yard Tamil Brahmin drape, worn without a petticoat and tucked between the legs so it can be moved in freely. It is structurally a different garment from a six-yard saree, not simply a longer one.",
      },
      {
        q: "Do you drape both Iyer and Iyengar madisar?",
        a: "Yes. The pleating, the tuck and which shoulder the pallu goes over all differ between the two. Tell us which your family follows when you book.",
      },
      {
        q: "How long does madisar draping take?",
        a: "Sixty to seventy-five minutes, noticeably longer than a Kanjivaram. It has to be booked as a madisar so the extra time is in the getting-ready schedule from the start.",
      },
      {
        q: "Do I need a petticoat for a madisar?",
        a: "Traditionally no — it is worn without one. If you would prefer to wear one for comfort, tell us in advance because it changes how the tuck is set.",
      },
      {
        q: "Can I wear a madisar for the muhurtham and a Kanjivaram for the reception?",
        a: "Yes, and it is a common plan. The change is part of the same-day turnaround and is quoted together with your package before you confirm.",
      },
      {
        q: "Is a madisar comfortable to wear all day?",
        a: "When it is draped properly, yes — it was designed as everyday working wear. Discomfort almost always comes from a drape that is too tight at the waist or tucked at the wrong depth.",
      },
      {
        q: "Can you drape a madisar for my mother or grandmother?",
        a: "Yes, and we are often asked to. It is added at a per-person rate agreed before you confirm — just include them in the headcount when you book.",
      },
      {
        q: "What kind of saree do I need?",
        a: "A genuine nine-yard madisar saree, ideally cotton or soft silk and lightly starched. Very stiff new silk is harder to set and takes longer on the morning.",
      },
    ],
    related: ["bridal-saree-draping", "tamil-bridal-makeup", "bridal-styling"],
  },

  {
    slug: "bridal-jewellery-setting",
    nav: "Jewellery Setting",
    title:
      "Bridal Jewellery Setting Chennai — Nothing Slips All Day",
    description:
      "Bridal jewellery setting in Chennai by Shaarmika's Bridal Studio. Maang tikka, nathu, haram and waist belt set level and weighted for the full day.",

    eyebrow: "Jewellery",
    h1: "Bridal Jewellery Setting",
    h1Accent: "in Chennai",
    intro:
      "Every bride owns beautiful jewellery. Far fewer wear it well — because a maang tikka that sits crooked or a necklace that rides up ruins photographs that nothing else can fix.",
    points: [
      "Centred, level and secured",
      "Weighted so nothing drags",
      "Layered without tangling",
      "Checked between functions",
    ],
    heroImage: "/img/bride-portfolio-07.jpg",
    heroAlt:
      "Bridal jewellery setting in Chennai — temple jewellery, maang tikka and necklaces set on a South Indian bride",

    valueEyebrow: "Piece By Piece",
    valueTitle: "Six pieces, six",
    valueAccent: "problems",
    valueLead:
      "Each of these fails in its own specific way over a long day. Each has a specific fix.",
    values: [
      {
        icon: "sparkle",
        title: "Maang tikka",
        text: "Centred to your actual parting rather than the middle of your forehead, and anchored into the hairstyle so it cannot slide as you move.",
      },
      {
        icon: "drop",
        title: "Nathu",
        text: "The nose ring carries real weight and pulls. A support chain to the hair takes the load so it does not drag on the piercing all day.",
      },
      {
        icon: "user",
        title: "Layered necklaces",
        text: "Choker, short haram and long haram have to sit flat at different lengths. Adjusted and secured so nothing rides up over the choker.",
      },
      {
        icon: "palette",
        title: "Waist belt (oddiyanam)",
        text: "Set over the drape at the right height so it holds the saree in place rather than cutting into it — it is structural as well as decorative.",
      },
      {
        icon: "clock",
        title: "Ear jewellery and mattal",
        text: "Jimikkis are heavy. Ear support and mattal chains hooked into the hair transfer the weight so your earlobes survive the day.",
      },
      {
        icon: "van",
        title: "Hair jewellery",
        text: "Rakodi, nagar, jadai billai and kunjalam set into the hairstyle in the right order and the right sequence down the braid.",
      },
    ],

    featureEyebrow: "Before The Day",
    featureTitle: "Prepare the jewellery,",
    featureAccent: "not just the outfit",
    featureLead:
      "The wedding morning is not the time to discover a broken clasp. Five things worth doing a week ahead.",
    featureList: [
      {
        label: "Check every clasp and hook",
        text: "Rented and heirloom pieces often have tired clasps. Test each one a week out and get anything doubtful repaired.",
      },
      {
        label: "Untangle and box it all together",
        text: "One box, everything separated, nothing knotted. Hunting for a missing mattal at 4 AM costs the schedule more than it should.",
      },
      {
        label: "Bring it to the trial",
        text: "Seeing the actual jewellery is how we decide makeup intensity and hairstyle. Photographs of it are second best but still useful.",
      },
      {
        label: "Try the heavy pieces on",
        text: "Wear the nathu and the full necklace set for twenty minutes beforehand. If something is genuinely painful, better to know now.",
      },
      {
        label: "Tell us what is rented",
        text: "Rented sets often have to go back the same night. We will set them so they can be removed quickly without damaging the hairstyle.",
      },
    ],
    featureImage: "/img/bride-portfolio-03.jpg",
    featureAlt: "South Indian bride with temple jewellery set for a wedding in Chennai",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Setting time", v: "15 – 25 mins" },
      { k: "Jewellery set", v: "In Platinum" },
      { k: "Re-checked", v: "Between functions" },
    ],

    faqs: [
      {
        q: "Is jewellery setting included in the bridal package?",
        a: "Yes. Setting your maang tikka, nathu, necklaces, waist belt and hair jewellery is part of every bridal booking from ₹7,999 and is not charged separately.",
      },
      {
        q: "Do you provide bridal jewellery?",
        a: "A jewellery set is included in the Platinum package at ₹14,999. Otherwise you bring your own or rented pieces and we set them.",
      },
      {
        q: "How do you stop a heavy nathu from hurting?",
        a: "A support chain runs from the nose ring into the hair so the weight is carried by the hairstyle rather than the piercing. It makes the difference between a comfortable day and a painful one.",
      },
      {
        q: "How do you keep layered necklaces sitting flat?",
        a: "Each layer is adjusted to a different length and secured at the back so they cannot ride up over one another. Without that, a choker and haram will fight each other within an hour.",
      },
      {
        q: "Should I bring my jewellery to the trial?",
        a: "Yes, please do. Seeing the actual pieces is how we decide the makeup intensity and hairstyle, because a full temple set carries very different visual weight from a single choker.",
      },
      {
        q: "Can you set rented jewellery?",
        a: "Yes, and we will set it so it can be removed quickly and safely at the end of the night, since rented sets usually have to go back the same day.",
      },
      {
        q: "How long does jewellery setting take?",
        a: "Fifteen to twenty-five minutes for a full bridal set, done after the hairstyle and the drape so everything can be positioned against them.",
      },
      {
        q: "Will you check it during the day?",
        a: "Yes. Jewellery shifts as you move, so we re-check and re-secure between functions along with the drape and the hairstyle.",
      },
    ],
    related: ["bridal-styling", "south-indian-bridal-makeup", "traditional-bridal-makeup"],
  },

  {
    slug: "bridal-dupatta-draping",
    nav: "Dupatta Draping",
    title:
      "Bridal Dupatta Draping in Chennai — Hands-Free Styling",
    description:
      "Bridal dupatta draping in Chennai by Shaarmika's Bridal Studio. Single, double and veil lehenga drapes pinned so you never have to hold it up.",

    eyebrow: "Lehenga Styling",
    h1: "Bridal Dupatta Draping",
    h1Accent: "in Chennai",
    intro:
      "A lehenga is only as good as its dupatta. The way it is pinned decides your silhouette in every photograph — and whether you spend the evening holding it up with one hand.",
    points: [
      "Single, double & veil styles",
      "Pinned to stay hands-free",
      "Shows the blouse work",
      "Reception & sangeet",
    ],
    heroImage: "/img/bride-portfolio-01.jpg",
    heroAlt:
      "Bridal dupatta draping in Chennai — lehenga dupatta styled and pinned for a wedding reception",

    valueEyebrow: "Drape Options",
    valueTitle: "Five ways to wear",
    valueAccent: "a dupatta",
    valueLead:
      "The right one depends on your blouse, your jewellery and whether you need both hands free.",
    values: [
      {
        icon: "sparkle",
        title: "Single-side drape",
        text: "Over one shoulder, pinned at the shoulder and waist. The simplest and the most photographed — it keeps your silhouette clean.",
      },
      {
        icon: "user",
        title: "Double dupatta",
        text: "One over the head, one on the shoulder. Fuller, more traditional and the usual choice for the actual ceremony rather than the reception.",
      },
      {
        icon: "palette",
        title: "Veil style over the head",
        text: "Pinned into the hairstyle so it frames the face without slipping back. Needs anchoring into the hair, not just onto the blouse.",
      },
      {
        icon: "drop",
        title: "Belt-set drape",
        text: "Held with a waist belt over the lehenga. Defines the waist and keeps the fabric completely out of your hands all evening.",
      },
      {
        icon: "clock",
        title: "Cape or open-front",
        text: "Pinned at both shoulders and left open. Modern, comfortable and particularly good for sangeet where you will be moving.",
      },
      {
        icon: "van",
        title: "Pinned into the hair",
        text: "Any head drape is anchored into the hairstyle itself. Pinning to the blouse alone is why dupattas slide backwards through an evening.",
      },
    ],

    featureEyebrow: "Getting It Right",
    featureTitle: "Show the work you",
    featureAccent: "paid for",
    featureLead:
      "Brides routinely spend heavily on a blouse and then cover it entirely. A few decisions prevent that.",
    featureList: [
      {
        label: "Look at the blouse first",
        text: "Heavy back work means the dupatta goes to the front or one side. Covering an embroidered back with fabric wastes the outfit.",
      },
      {
        label: "Match the drape to your jewellery",
        text: "A statement necklace needs the dupatta off the chest. A simple neckline can carry a fuller front drape without looking crowded.",
      },
      {
        label: "Pleat the fall, do not bunch it",
        text: "Neat pleats at the shoulder read as intentional. A bunched dupatta reads as an accident in every photograph.",
      },
      {
        label: "Decide about your hands",
        text: "If you are dancing or eating, choose a belt-set or cape drape. If you are being photographed seated, a head drape is fine.",
      },
      {
        label: "Bring the actual dupatta",
        text: "Net, silk and organza behave completely differently. We will pin it correctly once we can feel the weight of the real fabric.",
      },
    ],
    featureImage: "/img/reception-makeup.jpg",
    featureAlt: "Reception lehenga and dupatta styling for a bride in Chennai",

    facts: [
      { k: "Included from", v: "Silver ₹7,999" },
      { k: "Draping time", v: "15 – 30 mins" },
      { k: "Styles", v: "5 regular drapes" },
      { k: "Best for", v: "Reception & sangeet" },
    ],

    faqs: [
      {
        q: "Is dupatta draping included with bridal makeup?",
        a: "Yes. Draping — saree or lehenga dupatta — is included in every bridal package from ₹7,999 alongside makeup and hairstyling.",
      },
      {
        q: "Which dupatta style suits my lehenga?",
        a: "It depends on your blouse and your jewellery. Heavy back work means a front or single-side drape; a statement necklace means keeping the dupatta off the chest. We decide against the actual outfit.",
      },
      {
        q: "Will the dupatta stay in place without holding it?",
        a: "Yes, when it is pinned properly. Head drapes are anchored into the hairstyle rather than only onto the blouse, which is the usual reason a dupatta slides backwards.",
      },
      {
        q: "Can I have a double dupatta?",
        a: "Yes — one over the head and one on the shoulder. It is fuller and more traditional, and better suited to the ceremony than to a reception where you will be moving a lot.",
      },
      {
        q: "How long does dupatta draping take?",
        a: "Fifteen to thirty minutes depending on the style. A double dupatta or a veil pinned into the hairstyle takes longer than a simple single-side drape.",
      },
      {
        q: "Can you drape a dupatta for dancing at a sangeet?",
        a: "Yes. A belt-set or cape drape keeps the fabric completely out of your hands and stays put while you move, which a loose shoulder drape will not.",
      },
      {
        q: "Should I bring the dupatta to the trial?",
        a: "If you can, yes. Net, silk and organza all behave differently, and the pinning plan is much more reliable once we have handled the actual fabric.",
      },
      {
        q: "Can you drape a saree pallu like a dupatta?",
        a: "Yes, seedha pallu and butterfly pallu drapes achieve a similar effect with a saree. We will show you both against your outfit.",
      },
    ],
    related: ["bridal-saree-draping", "reception-makeup-artist", "bridal-styling"],
  },
];
