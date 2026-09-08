import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { contact, site } from "@/lib/site";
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
    images: [
      {
        url: "/img/hero-bridal-makeup-artist-chennai.jpg",
        width: 912,
        height: 1368,
        alt: "Bride styled by Shaarmika's Bridal Studio, Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bridal Services in Chennai | Shaarmika's Bridal Studio",
    description,
    images: ["/img/hero-bridal-makeup-artist-chennai.jpg"],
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
      <body>{children}</body>
    </html>
  );
}

/* ------------------------------------------------------------------ */
/* JSON-LD                                                             */
/* ------------------------------------------------------------------ */

function structuredData() {
  const { address, geo, phones, social } = contact;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["BeautySalon", "LocalBusiness"],
        "@id": `${site.url}/#business`,
        name: site.name,
        legalName: site.legalName,
        description,
        url: site.url,
        image: `${site.url}/img/hero-bridal-makeup-artist-chennai.jpg`,
        telephone: phones.map((p) => p.tel),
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
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": `${site.url}/#business` },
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
