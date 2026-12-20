import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/data/site-config";
import { indexable, siteUrl } from "@/lib/site-url";

const cormorant = localFont({
  variable: "--font-cormorant",
  src: [
    { path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  display: "swap",
});

const inter = localFont({
  variable: "--font-inter",
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
});

// ── Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.siteName,
    template: `%s | ${siteConfig.ownerName}`,
  },
  description: siteConfig.metaDescription,
  alternates: {
    canonical: "/",
    languages: {
      "es-PE": "/",
    },
  },
  keywords: [
    "constructor viviendas",
    "maestro de obra",
    "construcción residencial",
    siteConfig.city,
    siteConfig.region,
    siteConfig.country,
  ],
  authors: [{ name: siteConfig.ownerName }],
  creator: siteConfig.ownerName,
  publisher: siteConfig.businessName,
  category: "construcción residencial",
  robots: {
    index: indexable,
    follow: true,
    googleBot: {
      index: indexable,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: siteUrl,
    siteName: siteConfig.siteName,
    title: siteConfig.siteName,
    description: siteConfig.metaDescription,
    images: [
      {
        url: siteConfig.ogImage,
        alt: siteConfig.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.siteName,
    description: siteConfig.metaDescription,
    images: [siteConfig.ogImage],
  },
  // Geo meta for local SEO
  other: {
    "geo.region": siteConfig.geoRegion,
    "geo.placename": siteConfig.city,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f5ee",
};

// ── Root Layout ───────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-PE"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <body>
        {/* Skip link for keyboard accessibility */}
        <a href="#main-content" className="sr-only focusable">
          Saltar al contenido principal
        </a>

        {children}
      </body>
    </html>
  );
}
