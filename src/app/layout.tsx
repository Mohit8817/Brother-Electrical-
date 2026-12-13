import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConversionWidgets } from "@/components/ConversionWidgets";
import { SITE_CONFIG } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.businessName} | Electrician & Plumber in Lucknow`,
    template: `%s | ${SITE_CONFIG.businessName}`,
  },
  description:
    "Reliable home electrical, plumbing, and maintenance services in Lucknow, Uttar Pradesh. Book home wiring, MCB installation, geyser fitting, bathroom plumbing, and repairs.",
  keywords: [
    "Electrician in Lucknow",
    "Plumbing Services in Lucknow",
    "Home Electrical Repair Lucknow",
    "MCB Installation in Lucknow",
    "Geyser Installation in Lucknow",
    "Home Maintenance Services Lucknow",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.businessName,
    title: `${SITE_CONFIG.businessName} — Lucknow`,
    description:
      "Electrical, plumbing, and home maintenance services for homes and offices across Lucknow, Uttar Pradesh.",
    images: [
      {
        url: "/images/shop-signboard.jpeg",
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.businessName,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.businessName,
    slogan: SITE_CONFIG.tagline,
    url: SITE_CONFIG.siteUrl,
    telephone: "+918009406087",
    areaServed: {
      "@type": "City",
      name: "Lucknow",
      containedInPlace: {
        "@type": "State",
        name: "Uttar Pradesh",
      },
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.streetAddress,
      addressLocality: "Lucknow",
      addressRegion: "UP",
      addressCountry: "IN",
    },
    serviceType: [
      "Electrical Services",
      "Plumbing Services",
      "Home Maintenance Services",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ConversionWidgets />
      </body>
    </html>
  );
}
