/**
 * Google Business Profile reviews — real, transcribed verbatim.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  ADDING OR UPDATING
 *  Open the Google Business Profile → Reviews, and copy author, rating, date
 *  and text across exactly as written. Then update `aggregate` to the rating
 *  and count Google shows at the top of the profile.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * Two rules that are not negotiable:
 *
 *   1. Nothing here may be invented, and nothing may be edited for tone,
 *      grammar or length. `Review` markup asserts to Google that a named
 *      person wrote these words. Rewriting them — even to fix a typo — makes
 *      the assertion false. The originals contain "muartist", "gud" and
 *      "bridel"; they stay.
 *   2. `aggregate` must match the profile. Inflating it is the single most
 *      common cause of a structured-data manual action on a local business.
 *
 * Dates are month-precision because that is all Google exposes publicly — it
 * shows "11 months ago", not a date. "2025-10" is valid ISO 8601 and valid
 * schema.org; inventing a day would be more precise than the source.
 */

export type Review = {
  /** As displayed on Google. */
  author: string;
  /** 1–5, as given. */
  rating: number;
  /** ISO 8601. Month precision ("2025-10") is correct here — see above. */
  date: string;
  /** The review text, unedited. */
  text: string;
  /** Only if the reviewer stated it. None of them did. */
  place?: string;
};

export const reviews: Review[] = [
  {
    author: "sudhakar boppana",
    rating: 5,
    date: "2025-10",
    text: "I had a wonderful experience at Shaarmika Beauty Parlour & Bridal Studio. The team was well-prepared and friendly, which immediately made me feel comfortable. They truly listened to my preferences and were very willing to adapt the look to suit my style and comfort. The final bridal makeup was absolutely beautiful – it was flattering, long-lasting, and looked great in photos. I received so many compliments on the big day! Their pricing is also quite reasonable given the quality of service, making it excellent value for money. Highly recommend this studio for anyone looking for a reliable and professional bridal makeup service.",
  },
  {
    author: "Balaji Shanmugam",
    rating: 5,
    date: "2025-10",
    text: "Shaarmika's Bridal Studio did my makeup for my sister wedding. She is an excellent makeup artist, professional and personable. She has an amazing spirit, easy to communicate with and is very responsive. Shaarmika's went an extra mile by respectfully listening to my requests and suggesting what would work best for us. She knew exactly the look I was aiming for and that's what we got. I would recommend Shaarmika's without any hesitation!",
  },
  {
    author: "Duraikkannu Anand",
    rating: 5,
    date: "2025-10",
    text: "As rightly said makeup is an art and what better to choose Shaarmika's Bridal studio for my big day . She was extremely professional and very sweet she did ask my choice and did include my opinion of makeup that I wanted she made sure I got my element done right. Thanks for dolling me up for my day and making me look absolutely stunning from tip to toe my hardwork and effort did make me look absolutely gorgeous . Would choose over and over again in all my future endeavors lots of love and as an artist she is amazing her work does speak the magic. ❤️ 💕",
  },
  {
    author: "SRIVIDHYA R",
    rating: 5,
    date: "2025-10",
    text: "I had an incredible experience with Shaarmika's bridal studio. Not only is she an extremely talented and Professional Artist, she is also a really down to earth person. She curated very personalized Makeup Looks for each of my Wedding function which was all done so well. Not only did I look different, she still managed to keep all the looks very natural and neat. Rekha, was also very helpful and made valuable suggestions for my outfits and jewellery. I had a really wonderful experience with her and I am super Happy to have chosen her for my Wedding Makeup. My family and I were very concerned about safety and hygiene. But, Rekha and her Team were extremely mindful about this. They were all wearing Masks, kept sanitising their hands & tools. This was indeed a great relief. Also, something else I have to mention here is that, there were a quite a lot of people from my family who wished to get dressed, but, at the same time we did not want to hire multiple artists or have a large team. And this issue was handled very professionally by Shaarmika's. There were compliments galore from family and friends and I have to thank Shaarmika's for this. I totally recommend her for her creativity, flexibility and her positive attitude and wish her lots of Good Luck.",
  },
  {
    author: "Arun Kumar",
    rating: 4,
    date: "2025-10",
    text: "This review is long pending and I absolutely do not have excuse for this! But Shaarmika's Bridal studio- I must say is an amazing muartist and a super cool, forever young at heart human! The patience and her calm demeanour she showcases while at work to create wonders is unmatchable. Her professionalism exudes from the way she organizes her things to the way she wraps her work for the day with a photo shoot for the bride. Not to miss the fact that Ive made a friend for life whom I can count and bank on- is for sure, awesome. Thank you For the best moments you give the brides to make their day extra special. You are truly an amazing soul and your work is no doubt the best ever! Loads of love and hugs, you GO GIRL! 😍 😘",
  },
  {
    author: "Vedha Moorthy",
    rating: 5,
    date: "2025-10",
    text: "I don't usually do this kind of thing, but I'm glad I did. The service helped me look and feel my best on the big day.",
  },
  {
    author: "suji hari",
    rating: 5,
    date: "2025-10",
    text: "Really loved your work the service was excellent and the look was gorgeous yet natural",
  },
  {
    author: "Shwetha Stalin",
    rating: 5,
    date: "2026-03",
    text: "Her work was very satisfying and friendly in nature",
  },
  {
    author: "priya aradhana",
    rating: 5,
    date: "2025-10",
    text: "Excellent work done by Shaarmika's beauty parlour",
  },
  {
    author: "Khushboo",
    rating: 5,
    date: "2025-09",
    text: "Got good experience with her i love her makeup its really gud",
  },
];

/**
 * The rating and count shown at the top of the Google Business Profile.
 *
 * Note this is 12, while `reviews` holds 10. Two are not transcribed: one is
 * truncated behind Google's "More" link, and one was not on screen. The count
 * must still say 12, because that is what the profile says — the aggregate
 * describes the profile, not this file.
 */
export const aggregate: { rating: number; count: number } | null = {
  rating: 4.9,
  count: 12,
};

/** Whether there is anything real to show. Drives both UI and schema. */
export const hasReviews = reviews.length > 0;

/**
 * Google does not show review stars in search results for a business marking
 * up reviews of *itself* ("self-serving reviews", excluded since 2019). The
 * markup is still worth shipping: it is valid schema.org, it is read by
 * assistants and LLM crawlers, and it is what Google asks for if the reviews
 * are ever surfaced through a third party. Do not expect rich-result stars.
 */
export function reviewSchema(businessId: string) {
  // undefined rather than [] so JSON.stringify drops the key entirely.
  if (!hasReviews) return undefined;

  return reviews.map((r) => ({
    "@type": "Review",
    itemReviewed: { "@id": businessId },
    author: { "@type": "Person", name: r.author },
    datePublished: r.date,
    reviewRating: {
      "@type": "Rating",
      ratingValue: r.rating,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: r.text,
  }));
}

export function aggregateRatingSchema() {
  if (!hasReviews || !aggregate) return undefined;

  return {
    "@type": "AggregateRating",
    ratingValue: aggregate.rating,
    reviewCount: aggregate.count,
    bestRating: 5,
    worstRating: 1,
  };
}
