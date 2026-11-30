import type { Metadata } from "next";
import { createSocialMetadata } from "@/lib/seo";
import { siteAssets } from "@/data/assets";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Hero from "@/components/terms/Hero";
import Introduction from "@/components/terms/Introduction";
import Services from "@/components/terms/Services";
import Legal from "@/components/terms/Legal";
import BusinessTerms from "@/components/terms/BusinessTerms";
import UpdatesContact from "@/components/terms/UpdatesContact";
import CTA from "@/components/terms/CTA";
import Footer from "@/components/sections/Footer";
import { siteCopy } from "@/data/content/terms";


const url = "https://desaisystems.com/terms-and-conditions";

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: siteCopy["app_terms_and_conditions_page"]["property_title_001"],

  description:
    siteCopy["app_terms_and_conditions_page"]["property_description_002"],

  keywords: [...siteCopy["app_terms_and_conditions_page"]["list_keywords"]],

  authors: [
    {
      name: siteCopy["app_terms_and_conditions_page"]["property_name_003"],
      url: "https://desaisystems.com",
    },
  ],

  creator: siteCopy["app_terms_and_conditions_page"]["property_name_003"],

  publisher: siteCopy["app_terms_and_conditions_page"]["property_name_003"],

  category: siteCopy["app_terms_and_conditions_page"]["property_category"],

  alternates: {
    canonical: url,
  },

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

  ...createSocialMetadata({
    title: siteCopy["app_terms_and_conditions_page"]["property_title_004"],
    description:
      siteCopy["app_terms_and_conditions_page"]["property_description_005"],
    url,
  }),

  icons: {
    icon: siteAssets.brand.favicon,
    shortcut: siteAssets.brand.favicon,
    apple: siteAssets.brand.appleTouchIcon,
  },
};

const termsPageSchema = {
  "@context": "https://schema.org",

  "@type": "WebPage",

  "@id": `${url}/#webpage`,

  url,

  name: siteCopy["app_terms_and_conditions_page"]["property_name_006"],

  description:
    siteCopy["app_terms_and_conditions_page"]["property_description_007"],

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
      name: siteCopy["app_terms_and_conditions_page"]["property_name_008"],
      item: "https://desaisystems.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: siteCopy["app_terms_and_conditions_page"]["property_name_009"],
      item: url,
    },
  ],
};

export default function TermsConditionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(termsPageSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <main>
        <Breadcrumbs
          items={[
            { label: siteCopy["app_terms_and_conditions_page"]["property_label_010"], href: "/" },
            { label: siteCopy["app_terms_and_conditions_page"]["property_label_011"] },
          ]}
        />
        <Hero />
        <Introduction />
        <Services />
        <Legal />
        <BusinessTerms />
        <UpdatesContact />
        <CTA />
      </main>

      <Footer />
    </>
  );
}