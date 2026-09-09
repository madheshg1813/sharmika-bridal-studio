import Script from "next/script";
import { analytics } from "@/lib/site";

/**
 * Google Analytics 4.
 *
 * Two deliberate choices:
 *
 * `afterInteractive` rather than pasting the snippet into <head>. Google's
 * instructions say "immediately after the <head> element", which is written for
 * plain HTML; in Next that would block hydration on a third-party request. This
 * strategy loads gtag.js once the page is interactive, so the tag cannot cost
 * anything in Core Web Vitals — which is itself a ranking signal, and this site
 * is built to compete on exactly that.
 *
 * Production only. Without this guard every `npm run dev` session would file
 * real sessions against the property, and a handful of developer visits badly
 * skews the numbers for a business that gets a few hundred a month.
 *
 * No SPA route tracking is needed: every link on this site is a plain <a>, so
 * each navigation is a full document load and gtag sends its own page_view.
 * If a next/link is ever introduced, that stops being true and route changes
 * will need to be sent manually.
 */
export default function Analytics() {
  const id = analytics.ga4;
  if (!id || process.env.NODE_ENV !== "production") return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}
