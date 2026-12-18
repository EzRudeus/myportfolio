import type { Metadata, Viewport } from "next";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "@fontsource/press-start-2p/latin-400.css";
import Script from "next/script";

import { brandContent, seoContent, socialLinks, themeContent } from "@/lib/site-data";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(brandContent.siteUrl),
  title: {
    default: seoContent.defaultTitle,
    template: seoContent.titleTemplate,
  },
  alternates: {
    canonical: "/",
  },
  description: seoContent.description,
  applicationName: brandContent.applicationName,
  authors: [{ name: brandContent.name, url: brandContent.siteUrl }],
  category: "technology",
  creator: brandContent.name,
  manifest: "/manifest.webmanifest",
  icons: { icon: brandContent.logoImage, apple: brandContent.logoImage },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: seoContent.keywords,
  openGraph: {
    title: brandContent.name,
    description: seoContent.description,
    url: brandContent.siteUrl,
    siteName: brandContent.name,
    locale: seoContent.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: brandContent.name,
    description: seoContent.description,
  },
};

export const viewport: Viewport = {
  themeColor: themeContent.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: brandContent.name,
    url: brandContent.siteUrl,
    description: seoContent.description,
    alternateName: brandContent.shortName,
    jobTitle: brandContent.tagline,
    image: new URL(brandContent.logoImage, brandContent.siteUrl).href,
    sameAs: socialLinks.map(link => link.href).filter(url => url.startsWith("https://")),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brandContent.name,
    url: brandContent.siteUrl,
    description: seoContent.description,
    inLanguage: seoContent.locale,
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full scroll-smooth"
    >
      <body id="site-top" className="min-h-full bg-background text-foreground">
        <Script
          id="rudeus-structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
        {children}
      </body>
    </html>
  );
}
