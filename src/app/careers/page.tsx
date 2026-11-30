import type { Metadata } from "next";
import { siteAssets, siteOrigin } from "@/data/assets";
import { createSocialMetadata } from "@/lib/seo";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Hero from "@/components/careers/Hero";
import WhyJoin from "@/components/careers/WhyJoin";
import LifeAtDesai from "@/components/careers/LifeAtDesai";
import Technologies from "@/components/careers/Technologies";
import OpenPositions from "@/components/careers/OpenPositions";
import HiringProcess from "@/components/careers/HiringProcess";
import Benefits from "@/components/careers/Benefits";
import FAQ from "@/components/careers/FAQ";
import CTA from "@/components/careers/CTA";
import Footer from "@/components/sections/Footer";
import { siteCopy } from "@/data/content/careers";


const url = `${siteOrigin}/careers`;

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: siteCopy["app_careers_page"]["property_title_001"],

  description:
    siteCopy["app_careers_page"]["property_description_002"],

  keywords: [...siteCopy["app_careers_page"]["list_keywords"]],

  authors: [
    {
      name: siteCopy["app_careers_page"]["property_name_003"],
      url: "https://desaisystems.com",
    },
  ],

  creator: siteCopy["app_careers_page"]["property_name_003"],

  publisher: siteCopy["app_careers_page"]["property_name_003"],

  category: siteCopy["app_careers_page"]["property_category"],

  alternates: {
    canonical: url,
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
    title: siteCopy["app_careers_page"]["property_title_004"],
    description:
      siteCopy["app_careers_page"]["property_description_005"],
    url,
  }),

  icons: {
    icon: siteAssets.brand.favicon,
    shortcut: siteAssets.brand.favicon,
    apple: siteAssets.brand.appleTouchIcon,
  },
};

const careersPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",

  "@id": `${url}/#webpage`,

  url,

  name: siteCopy["app_careers_page"]["property_name_006"],

  description:
    siteCopy["app_careers_page"]["property_description_007"],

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
      name: siteCopy["app_careers_page"]["property_name_008"],
      item: "https://desaisystems.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: siteCopy["app_careers_page"]["property_name_009"],
      item: url,
    },
  ],
};

const hiringOrganizationSchema = {
  "@context": "https://schema.org",

  "@type": "Organization",

  "@id": "https://desaisystems.com/#organization",

  name: siteCopy["app_careers_page"]["property_name_010"],

  url: "https://desaisystems.com",

  logo: {
    "@type": "ImageObject",
    url: `${siteOrigin}${siteAssets.brand.logo}`,
  },

  image: `${siteOrigin}${siteAssets.brand.logo}`,

  description:
    siteCopy["app_careers_page"]["property_description_011"],

  sameAs: [
    "https://linkedin.com/company/desaisystems",
    "https://github.com/desaisystems",
    "https://x.com/desaisystems",
  ],
};

export default function CareersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(careersPageSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hiringOrganizationSchema),
        }}
      />

      <main>
        <Breadcrumbs items={[{ label: siteCopy["app_careers_page"]["property_label_012"], href: "/" }, { label: siteCopy["app_careers_page"]["property_label_013"] }]} />
        <Hero />
        <WhyJoin />
        <LifeAtDesai />
        <Technologies />
        <OpenPositions />
        <HiringProcess />
        <Benefits />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}