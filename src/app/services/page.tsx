import type { Metadata } from "next";
import { createSocialMetadata } from "@/lib/seo";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Hero from "@/components/services/Hero";
import ServicesGrid from "@/components/services/ServicesGrid";
import Process from "@/components/services/Process";
import Technologies from "@/components/services/Technologies";
import Industries from "@/components/services/Industries";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import FAQ from "@/components/services/FAQ";
import CTA from "@/components/services/CTA";
import Footer from "@/components/sections/Footer";
import { services } from "@/data/services";
import { siteCopy } from "@/data/content/services";
import { createFaqPageSchema } from "@/lib/structured-data";


const url = "https://desaisystems.com/services";
const servicesFaqSchema = createFaqPageSchema([
  {
    question: siteCopy["components_services_FAQ"]["property_question_001"],
    answer: siteCopy["components_services_FAQ"]["property_answer_002"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_003"],
    answer: siteCopy["components_services_FAQ"]["property_answer_004"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_005"],
    answer: siteCopy["components_services_FAQ"]["property_answer_006"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_007"],
    answer: siteCopy["components_services_FAQ"]["property_answer_008"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_009"],
    answer: siteCopy["components_services_FAQ"]["property_answer_010"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_011"],
    answer: siteCopy["components_services_FAQ"]["property_answer_012"],
  },
]);

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: siteCopy["app_services_page"]["property_title_001"],

  description:
    siteCopy["app_services_page"]["property_description_002"],

  keywords: [...siteCopy["app_services_page"]["list_keywords"]],

  authors: [
    {
      name: siteCopy["app_services_page"]["property_name_003"],
      url: "https://desaisystems.com",
    },
  ],

  creator: siteCopy["app_services_page"]["property_name_003"],

  publisher: siteCopy["app_services_page"]["property_name_003"],

  category: siteCopy["app_services_page"]["property_category"],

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
    title: siteCopy["app_services_page"]["property_title_004"],
    description:
      siteCopy["app_services_page"]["property_description_005"],
    url,
  }),

};

const servicesPageSchema = {
  "@context": "https://schema.org",

  "@type": "CollectionPage",

  "@id": `${url}/#webpage`,

  url,

  name: siteCopy["app_services_page"]["property_name_006"],

  description:
    siteCopy["app_services_page"]["property_description_007"],

  isPartOf: {
    "@type": "WebSite",
    "@id": "https://desaisystems.com/#website",
  },

  about: {
    "@id": "https://desaisystems.com/#organization",
  },
};

const servicesListSchema = {
  "@context": "https://schema.org",

  "@type": "ItemList",

  name: siteCopy["app_services_page"]["property_name_008"],

  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.title,
    url: `${url}/${service.slug}`,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",

  "@type": "BreadcrumbList",

  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: siteCopy["app_services_page"]["property_name_009"],
      item: "https://desaisystems.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: siteCopy["app_services_page"]["property_name_010"],
      item: url,
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesPageSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesListSchema),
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesFaqSchema) }}
      />

      <main>
        <Breadcrumbs items={[{ label: siteCopy["app_services_page"]["property_label_011"], href: "/" }, { label: siteCopy["app_services_page"]["property_label_012"] }]} />
        <Hero />
        <ServicesGrid />
        <Process />
        <Technologies />
        <Industries />
        <WhyChooseUs />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}