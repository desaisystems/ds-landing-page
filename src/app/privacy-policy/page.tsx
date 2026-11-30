import type { Metadata } from "next";
import { createSocialMetadata } from "@/lib/seo";
import { siteAssets } from "@/data/assets";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Hero from "@/components/privacy/Hero";
import Introduction from "@/components/privacy/Introduction";
import InformationCollected from "@/components/privacy/InformationCollected";
import HowWeUseInformation from "@/components/privacy/HowWeUseInformation";
import DataSecurity from "@/components/privacy/DataSecurity";
import Cookies from "@/components/privacy/Cookies";
import UserRights from "@/components/privacy/UserRights";
import ThirdPartyServices from "@/components/privacy/ThirdPartyServices";
import PolicyUpdates from "@/components/privacy/PolicyUpdates";
import CTA from "@/components/privacy/CTA";
import Footer from "@/components/sections/Footer";
import { siteCopy } from "@/data/content/privacy";


const url = "https://desaisystems.com/privacy-policy";

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: siteCopy["app_privacy_policy_page"]["property_title_001"],

  description:
    siteCopy["app_privacy_policy_page"]["property_description_002"],

  keywords: [...siteCopy["app_privacy_policy_page"]["list_keywords"]],

  authors: [
    {
      name: siteCopy["app_privacy_policy_page"]["property_name_003"],
      url: "https://desaisystems.com",
    },
  ],

  creator: siteCopy["app_privacy_policy_page"]["property_name_003"],

  publisher: siteCopy["app_privacy_policy_page"]["property_name_003"],

  category: siteCopy["app_privacy_policy_page"]["property_category"],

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
    title: siteCopy["app_privacy_policy_page"]["property_title_004"],
    description:
      siteCopy["app_privacy_policy_page"]["property_description_005"],
    url,
  }),

  icons: {
    icon: siteAssets.brand.favicon,
    shortcut: siteAssets.brand.favicon,
    apple: siteAssets.brand.appleTouchIcon,
  },
};

const privacyPolicySchema = {
  "@context": "https://schema.org",

  "@type": "WebPage",

  "@id": `${url}/#webpage`,

  url,

  name: siteCopy["app_privacy_policy_page"]["property_name_006"],

  description:
    siteCopy["app_privacy_policy_page"]["property_description_007"],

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
      name: siteCopy["app_privacy_policy_page"]["property_name_008"],
      item: "https://desaisystems.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: siteCopy["app_privacy_policy_page"]["property_name_009"],
      item: url,
    },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(privacyPolicySchema),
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
          items={[{ label: siteCopy["app_privacy_policy_page"]["property_label_010"], href: "/" }, { label: siteCopy["app_privacy_policy_page"]["property_label_011"] }]}
        />
        <Hero />
        <Introduction />
        <InformationCollected />
        <HowWeUseInformation />
        <DataSecurity />
        <Cookies />
        <UserRights />
        <ThirdPartyServices />
        <PolicyUpdates />
        <CTA />
      </main>

      <Footer />
    </>
  );
}