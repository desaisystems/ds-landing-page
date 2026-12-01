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
    canonical: "https://desaisystems.com/about-us",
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
    url: "https://desaisystems.com/about-us",
  }),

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

  founder: {
    "@type": "Person",
    "@id": "https://desaisystems.com/about-us/#neel-desai",
    name: "Neel Desai",
    jobTitle: "Founder",
    image: `${siteOrigin}/images/neel-desai.png`,
    description: "Neel Desai is the founder of Desai Systems and an MCA graduate from CHARUSAT University.",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "CHARUSAT University",
    },
    worksFor: {
      "@id": "https://desaisystems.com/#organization",
    },
  },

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

  "@id": "https://desaisystems.com/about-us/#webpage",

  url: "https://desaisystems.com/about-us",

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

  mainEntity: {
    "@id": "https://desaisystems.com/about-us/#neel-desai",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",

  "@id": "https://desaisystems.com/about-us/#neel-desai-profile",

  url: "https://desaisystems.com/about-us",

  name: "Neel Desai - Founder of Desai Systems",

  description: "Neel Desai is the founder of Desai Systems and an MCA graduate from CHARUSAT University.",

  mainEntity: {
    "@type": "Person",
    "@id": "https://desaisystems.com/about-us/#neel-desai",
    name: "Neel Desai",
    alternateName: "Desai Systems Founder Neel Desai",
    jobTitle: "Founder",
    image: `${siteOrigin}/images/neel-desai.png`,
    description: "Founder of Desai Systems and MCA graduate from CHARUSAT University.",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "CHARUSAT University",
    },
    worksFor: {
      "@type": "Organization",
      "@id": "https://desaisystems.com/#organization",
      name: "Desai Systems",
      url: "https://desaisystems.com",
    },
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
      item: "https://desaisystems.com/about-us",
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
          __html: JSON.stringify(personSchema),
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