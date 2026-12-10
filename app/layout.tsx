import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import Analytics from "@/components/Analytics";
import EnquiryModal from "@/components/EnquiryModal";
import { aggregateRatingSchema, reviewSchema } from "@/lib/reviews";
import { artist, contact, site } from "@/lib/site";
import "./globals.css";

// Poppins is a static family, so the weights actually used are listed
// explicitly. Inter is variable — omitting `weight` ships one file covering
// the whole range, which the in-between body weights rely on.
const display = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-display",
  preload: true,
});

const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
  preload: true,
});

const description =
  "Shaarmika's Bridal Studio, Kundrathur — complete bridal services in Chennai: makeup, hairstyling, saree draping and pre-bridal care. Packages from ₹7,999.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Bridal Services in Chennai | Shaarmika's Bridal Studio",
    template: `%s | ${site.name}`,
  },
  description,
  // Deliberately broad. The exact-match "bridal makeup artist in Chennai" phrase
  // is reserved for the dedicated service page.
  keywords: [
    "bridal services in Chennai",
    "bridal services Kundrathur",
    "bridal studio in Chennai",
    "bridal studio Kundrathur",
    "bridal beauty services Chennai",
    "wedding makeup and hairstyling Chennai",
    "jadai alangaram Chennai",
    "saree draping Chennai",
    "pre-bridal packages Chennai",
    "muhurtham bridal styling",
    "bridal packages Kundrathur",
    "bridal services Porur Poonamallee Tambaram",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "Bridal Services in Chennai | Shaarmika's Bridal Studio",
    description,
    // og:image comes from app/opengraph-image.tsx — a 1200x630 card. Setting
    // `images` here would override it with the portrait hero again.
  },
  twitter: {
    card: "summary_large_image",
    title: "Bridal Services in Chennai | Shaarmika's Bridal Studio",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "Beauty & Wedding Services",
};

export const viewport: Viewport = {
  themeColor: "#DB5209",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <script
          type="application/ld+json"
          // Structured data is static and author-controlled.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }}
        />
      </head>
      <body>
        {children}
        <EnquiryModal />
        <Analytics />
      </body>
    </html>
  );
}

/* ------------------------------------------------------------------ */
/* JSON-LD                                                             */
/* ------------------------------------------------------------------ */

function structuredData() {
  const { address, geo, social } = contact;
  const businessId = `${site.url}/#business`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["BeautySalon", "HealthAndBeautyBusiness", "LocalBusiness"],
        "@id": businessId,
        name: site.name,
        alternateName: site.legalName,
        legalName: site.legalName,
        description,
        slogan: site.tagline,
        url: site.url,
        image: [
          `${site.url}/img/hero-bridal-makeup-artist-chennai.jpg`,
          `${site.url}/img/bridal-hairstyling-braid.jpg`,
          `${site.url}/img/saree-draping-kanjivaram.jpg`,
        ],
        logo: {
          "@type": "ImageObject",
          "@id": `${site.url}/#logo`,
          url: `${site.url}/img/logo-full.png`,
          caption: site.name,
        },
        // No telephone on purpose: every enquiry goes through the booking form.
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "reservations",
            url: `${site.url}/#book`,
            availableLanguage: ["Tamil", "English"],
            areaServed: "IN",
          },
        ],
        potentialAction: {
          "@type": "ReserveAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${site.url}/#book`,
            actionPlatform: [
              "https://schema.org/DesktopWebPlatform",
              "https://schema.org/MobileWebPlatform",
            ],
          },
          result: { "@type": "Reservation", name: "Bridal makeup booking enquiry" },
        },
        founder: { "@id": `${site.url}/#artist` },
        employee: { "@id": `${site.url}/#artist` },
        knowsLanguage: ["ta", "en-IN"],
        paymentAccepted: "Cash, UPI, Bank transfer",
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        address: {
          "@type": "PostalAddress",
          streetAddress: address.street,
          addressLocality: address.locality,
          addressRegion: address.region,
          postalCode: address.postalCode,
          addressCountry: address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
        hasMap: social.google,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday", "Tuesday", "Wednesday", "Thursday",
              "Friday", "Saturday", "Sunday",
            ],
            opens: "07:00",
            closes: "21:00",
          },
        ],
        sameAs: [social.instagram, social.google, social.justdial],
        areaServed: [
          { "@type": "City", name: "Chennai" },
          { "@type": "Place", name: "Kundrathur" },
          { "@type": "Place", name: "Porur" },
          { "@type": "Place", name: "Poonamallee" },
          { "@type": "Place", name: "Tambaram" },
        ],
        makesOffer: [
          offer("Bridal HD & Airbrush Makeup"),
          offer("Bridal Hairstyling & Jadai Alangaram"),
          offer("Saree & Lehenga Draping"),
          offer("Engagement & Reception Makeup"),
          offer("Party, Baby Shower & Function Makeup"),
          offer("Pre-Bridal, Groom & Family Makeover"),
        ],
        aggregateRating: aggregateRatingSchema(),
        review: reviewSchema(businessId),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Bridal Packages",
          itemListElement: [
            pkgOffer("Silver Package — Essential Bridal", 7999),
            pkgOffer("Gold Package — Complete Muhurtham", 9999),
            pkgOffer("Platinum Luxury Package — Luxury Wedding", 14999),
          ],
        },
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#artist`,
        name: artist.name,
        jobTitle: artist.role,
        description: `${artist.credential} with ${artist.experience} of experience in bridal makeup, hairstyling and draping in Chennai.`,
        worksFor: { "@id": businessId },
        knowsAbout: [
          "Bridal makeup",
          "HD and airbrush makeup",
          "Jadai alangaram",
          "South Indian bridal hairstyling",
          "Kanjivaram saree draping",
          "Madisar draping",
        ],
        url: `${site.url}/about`,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description,
        inLanguage: "en-IN",
        publisher: { "@id": businessId },
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: site.url,
        name: "Bridal Services in Chennai | Shaarmika's Bridal Studio",
        description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": businessId },
        primaryImageOfPage: `${site.url}/img/hero-bridal-makeup-artist-chennai.jpg`,
        inLanguage: "en-IN",
      },
    ],
  };
}

function offer(name: string) {
  return {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, serviceType: name, areaServed: "Chennai" },
  };
}

function pkgOffer(name: string, price: number) {
  return {
    "@type": "Offer",
    name,
    price: String(price),
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  };
}
