import type { Metadata } from "next";
import { siteAssets, siteOrigin } from "@/data/assets";
import { createSocialMetadata } from "@/lib/seo";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Hero from "@/components/contact/Hero";
import Services from "@/components/contact/Services";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import WhyChooseUs from "@/components/contact/WhyChooseUs";
import FAQ from "@/components/contact/FAQ";
import CTA from "@/components/contact/CTA";
import Footer from "@/components/sections/Footer";
import { siteCopy } from "@/data/content/contact";
import { siteCopy as sharedCopy } from "@/data/content/shared";


const url = `${siteOrigin}/contact`;

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: siteCopy["app_contact_page"]["property_title_001"],

  description:
    siteCopy["app_contact_page"]["property_description_002"],

  keywords: [...siteCopy["app_contact_page"]["list_keywords"]],

  authors: [
    {
      name: siteCopy["app_contact_page"]["property_name_003"],
      url: "https://desaisystems.com",
    },
  ],

  creator: siteCopy["app_contact_page"]["property_name_003"],

  publisher: siteCopy["app_contact_page"]["property_name_003"],

  category: siteCopy["app_contact_page"]["property_category"],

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
    title: siteCopy["app_contact_page"]["property_title_004"],
    description:
      siteCopy["app_contact_page"]["property_description_005"],
    url,
  }),

  icons: {
    icon: siteAssets.brand.favicon,
    shortcut: siteAssets.brand.favicon,
    apple: siteAssets.brand.appleTouchIcon,
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",

  "@type": "ContactPage",

  "@id": `${url}/#webpage`,

  url,

  name: siteCopy["app_contact_page"]["property_name_006"],

  description:
    siteCopy["app_contact_page"]["property_description_007"],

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
      name: siteCopy["app_contact_page"]["property_name_008"],
      item: "https://desaisystems.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: siteCopy["app_contact_page"]["property_name_009"],
      item: url,
    },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",

  "@type": "Organization",

  "@id": "https://desaisystems.com/#organization",

  name: siteCopy["app_contact_page"]["property_name_010"],

  url: "https://desaisystems.com",

  logo: {
    "@type": "ImageObject",
    url: `${siteOrigin}${siteAssets.brand.logo}`,
  },

  image: `${siteOrigin}${siteAssets.brand.logo}`,

  description:
    siteCopy["app_contact_page"]["property_description_011"],

  areaServed: sharedCopy["app_layout"]["list_area_served"],

  sameAs: sharedCopy["app_layout"]["list_same_as"],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema),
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
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <main>
        <Breadcrumbs items={[{ label: siteCopy["app_contact_page"]["property_label_012"], href: "/" }, { label: siteCopy["app_contact_page"]["property_label_013"] }]} />
        <Hero />
        <Services />
        <ContactInfo />
        <ContactForm />
        <WhyChooseUs />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}