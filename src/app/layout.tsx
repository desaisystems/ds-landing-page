import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import { createSocialMetadata } from "@/lib/seo";
import { siteAssets, siteOrigin } from "@/data/assets";
import { siteCopy } from "@/data/content/shared";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = siteOrigin;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteCopy["app_layout"]["property_title_003"],
    template: "%s",
  },

  applicationName: siteCopy["app_layout"]["property_name_002"],

  description:
    siteCopy["app_layout"]["property_description_001"],

  keywords: [...siteCopy["app_layout"]["list_keywords"]],

  authors: [
    {
      name: siteCopy["app_layout"]["property_name_002"],
      url: siteUrl,
    },
  ],

  creator: siteCopy["app_layout"]["property_name_002"],

  publisher: siteCopy["app_layout"]["property_name_002"],

  category: siteCopy["app_layout"]["property_category_009"],

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  ...createSocialMetadata({
    title: siteCopy["app_layout"]["property_title_003"],
    description:
      siteCopy["app_layout"]["property_description_004"],
    url: siteUrl,
  }),

  icons: {
    icon: [
      {
        url: siteAssets.brand.favicon32,
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: siteAssets.brand.favicon16,
        type: "image/png",
        sizes: "16x16",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: siteAssets.brand.faviconDark32,
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: siteAssets.brand.faviconDark16,
        type: "image/png",
        sizes: "16x16",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: siteAssets.brand.favicon,
        sizes: "any",
        media: "(prefers-color-scheme: light)",
      },
    ],
    apple: siteAssets.brand.appleTouchIcon,
  },

  // Add these after verifying ownership
  // verification: {
  //   google: "YOUR_GOOGLE_SEARCH_CONSOLE_CODE",
  //   bing: "YOUR_BING_CODE",
  // },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1422" },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",

  "@type": "Organization",

  "@id": `${siteUrl}/#organization`,

  name: siteCopy["app_layout"]["property_name_005"],

  url: siteUrl,

  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}${siteAssets.brand.logo}`,
  },

  image: `${siteUrl}${siteAssets.brand.logo}`,

  description:
    siteCopy["app_layout"]["property_description_006"],

  founder: {
    "@type": "Person",
    "@id": "https://desaisystems.com/about-us/#neel-desai",
    name: "Neel Desai",
    jobTitle: "Founder",
  },

  foundingLocation: {
    "@type": "Place",
    name: siteCopy["app_layout"]["property_name_007"],
  },

  areaServed: siteCopy["app_layout"]["list_area_served"],

  contactPoint: {
    "@type": "ContactPoint",
    email: siteCopy["app_layout"]["property_contact_email"],
    contactType: siteCopy["app_layout"]["property_contact_type"],
    areaServed: siteCopy["app_layout"]["list_contact_areas"],
    availableLanguage: siteCopy["app_layout"]["property_language"],
  },

  knowsAbout: siteCopy["app_layout"]["list_knows_about"],

  sameAs: siteCopy["app_layout"]["list_same_as"],
};

const websiteSchema = {
  "@context": "https://schema.org",

  "@type": "WebSite",

  "@id": `${siteUrl}/#website`,

  url: siteUrl,

  name: siteCopy["app_layout"]["property_name_008"],

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },

  inLanguage: "en",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script id="gtm" strategy="afterInteractive">
          {`
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-M8485NB3');
    `}
        </Script>

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M8485NB3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        <Navbar />

        {children}
      </body>
    </html>
  );
}
