import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import MobileCTA from "@/components/MobileCTA";
import { ScrollProgress } from "@/components/motion";
import { img, photos, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Luxury Homes, Estates & Penthouses`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["luxury real estate", "luxury homes for sale", "estates", "penthouses", "waterfront homes", "private viewing", "home valuation"],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Luxury Homes, Estates & Penthouses`,
    description: site.description,
    images: [{ url: img(photos.hero, 1200), width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0E1A2B",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: site.name,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: { "@type": "PostalAddress", streetAddress: site.hq.line1, addressLocality: "Atlanta", addressRegion: "GA", postalCode: "30305", addressCountry: "US" },
    areaServed: site.markets,
  };
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileCTA />
        </SmoothScroll>
      </body>
    </html>
  );
}
