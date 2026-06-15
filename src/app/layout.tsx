import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indian Coffee House | Unchahar's Most Beloved Cafe Since 1985",
  description:
    "Visit Indian Coffee House in Unchahar, near NTPC Township. Serving legendary Cold Coffee, Dosa, Pizza, Chole Bhature & more for 35+ years. Rated 4.1★ on Google. Open Mon–Sun 8AM–10PM.",
  keywords: [
    "Indian Coffee House",
    "Unchahar",
    "cafe",
    "cold coffee",
    "dosa",
    "NTPC Township",
    "Raebareli",
    "restaurant",
  ],
  openGraph: {
    title: "Indian Coffee House | Unchahar's Most Beloved Cafe",
    description:
      "Serving legendary Cold Coffee, Dosa, Pizza & more for 35+ years. Rated 4.1★ on Google.",
    url: "https://indiancoffeehouse-unchahar.com",
    siteName: "Indian Coffee House",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indian Coffee House | Unchahar",
    description:
      "Unchahar's most beloved cafe since 1985. Cold Coffee, Dosa, Pizza & more.",
  },
  other: {
    "theme-color": "#1B120D",
  },
};

// JSON-LD structured data for local business SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Indian Coffee House",
  description:
    "Unchahar's most beloved coffee house, serving legendary cold coffee, dosa, pizza, and more since 1985.",
  url: "https://indiancoffeehouse-unchahar.com",
  telephone: "+919876543210",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near NTPC Township",
    addressLocality: "Unchahar",
    addressRegion: "Uttar Pradesh",
    postalCode: "229406",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "26.15",
    longitude: "81.53",
  },
  openingHours: "Mo-Su 08:00-22:00",
  priceRange: "₹",
  servesCuisine: ["Indian", "South Indian", "North Indian", "Cafe"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.1",
    bestRating: "5",
    ratingCount: "150",
  },
  image: "/images/hero/hero-bg.webp",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
