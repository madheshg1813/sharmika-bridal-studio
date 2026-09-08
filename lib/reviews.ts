/**
 * Google Business Profile reviews.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  HOW TO ADD REVIEWS
 *  1. Open the Google Business Profile → Reviews.
 *  2. For each one, copy the reviewer's name, the star rating, the date and
 *     the review text into the `reviews` array below, verbatim.
 *  3. Set `aggregate` to the rating and review count Google shows.
 *  That is the whole job — the section and the Review/AggregateRating schema
 *  turn themselves on as soon as the array is non-empty.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * Nothing here may be invented. `Review` markup asserts to Google that a real
 * named person left this feedback; fabricated entries are a structured-data
 * policy violation and risk a manual action on the whole domain. An empty
 * array is the correct state until the real text is pasted in — the site
 * renders perfectly well without it.
 */

export type Review = {
  /** As displayed on Google. */
  author: string;
  /** 1–5, as given. */
  rating: number;
  /** ISO date (YYYY-MM-DD) of the review. Approximate month is fine. */
  date: string;
  /** The review text, unedited. Trim only whitespace. */
  text: string;
  /** Optional — the neighbourhood, only if the reviewer stated it. */
  place?: string;
};

export const reviews: Review[] = [
  // ← paste real Google reviews here, e.g.
  // {
  //   author: "Divya R",
  //   rating: 5,
  //   date: "2026-02-14",
  //   text: "…exactly as written on Google…",
  // },
];

/**
 * The star rating and review count shown on the Google Business Profile.
 * Leave as null until you can read the real numbers off the profile —
 * AggregateRating is only emitted when this is filled in AND `reviews` is
 * non-empty.
 */
export const aggregate: { rating: number; count: number } | null = null;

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
