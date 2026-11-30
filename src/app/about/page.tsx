import type { Metadata } from "next";
import { siteAssets, siteOrigin } from "@/data/assets";
import { createSocialMetadata } from "@/lib/seo";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Hero from "@/components/about/Hero";
import Story from "@/components/about/Story";
import MissionVision from "@/components/about/MissionVision";
import Values from "@/components/about/Values";
import Process from "@/components/about/Process";
import Industries from "@/components/about/Industries";
import FAQ from "@/components/about/FAQ";
import CTA from "@/components/about/CTA";
import Footer from "@/components/sections/Footer";
import { siteCopy } from "@/data/content/about";

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: siteCopy["app_about_page"]["property_title_001"],

  description:
    siteCopy["app_about_page"]["property_description_002"],

  keywords: [...siteCopy["app_about_page"]["list_keywords"]],

  authors: [
    {
      name: siteCopy["app_about_page"]["property_name_003"],
      url: "https://desaisystems.com",
    },
  ],

  creator: siteCopy["app_about_page"]["property_name_003"],

  publisher: siteCopy["app_about_page"]["property_name_003"],

  category: siteCopy["app_about_page"]["property_category"],

  alternates: {
    canonical: "https://desaisystems.com/about",
  },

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
    title: siteCopy["app_about_page"]["property_title_004"],
    description:
      siteCopy["app_about_page"]["property_description_005"],
    url: "https://desaisystems.com/about",
  }),

  icons: {
    icon: siteAssets.brand.favicon,
    shortcut: siteAssets.brand.favicon,
    apple: siteAssets.brand.appleTouchIcon,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",

  "@id": "https://desaisystems.com/#organization",

  name: siteCopy["app_about_page"]["property_name_006"],

  url: "https://desaisystems.com",

  logo: {
    "@type": "ImageObject",
    url: `${siteOrigin}${siteAssets.brand.logo}`,
  },

  image: `${siteOrigin}${siteAssets.brand.logo}`,

  description:
    siteCopy["app_about_page"]["property_description_007"],

  foundingLocation: {
    "@type": "Place",
    name: siteCopy["app_about_page"]["property_name_008"],
  },

  areaServed: {
    "@type": "Place",
    name: siteCopy["app_about_page"]["property_name_009"],
  },

  sameAs: [
    "https://linkedin.com/company/desaisystems",
    "https://github.com/desaisystems",
    "https://x.com/desaisystems",
  ],
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",

  "@id": "https://desaisystems.com/about/#webpage",

  url: "https://desaisystems.com/about",

  name: siteCopy["app_about_page"]["property_name_010"],

  description:
    siteCopy["app_about_page"]["property_description_011"],

  isPartOf: {
    "@type": "WebSite",
    "@id": "https://desaisystems.com/#website",
  },

  about: {
    "@id": "https://desaisystems.com/#organization",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",

  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: siteCopy["app_about_page"]["property_name_012"],
      item: "https://desaisystems.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: siteCopy["app_about_page"]["property_name_013"],
      item: "https://desaisystems.com/about",
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <main>
        <Breadcrumbs items={[{ label: siteCopy["app_about_page"]["property_label_014"], href: "/" }, { label: siteCopy["app_about_page"]["property_label_015"] }]} />
        <Hero />
        <Story />
        <MissionVision />
        <Values />
        <Process />
        <Industries />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}