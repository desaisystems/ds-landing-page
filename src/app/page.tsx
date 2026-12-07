import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs"
import Process from "@/components/sections/DevelopementProcess"
import type { Metadata } from "next";
import { createSocialMetadata } from "@/lib/seo";
import Industries from "@/components/sections/Industries";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Technologies from "@/components/sections/Technologies";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import { siteCopy } from "@/data/content/home";
import { createFaqPageSchema } from "@/lib/structured-data";

const siteUrl = "https://desaisystems.com";

const homepageWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteUrl}/#webpage`,
  url: siteUrl,
  name: siteCopy["app_page"]["property_title_001"],
  description: siteCopy["app_page"]["property_description_002"],
  isPartOf: {
    "@id": `${siteUrl}/#website`,
  },
  about: {
    "@id": `${siteUrl}/#organization`,
  },
  inLanguage: "en",
};

const homepageBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
  ],
};

const homepageFaqSchema = createFaqPageSchema([
  {
    question: siteCopy["components_sections_FAQ"]["property_question_001"],
    answer: siteCopy["components_sections_FAQ"]["property_answer_002"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_003"],
    answer: siteCopy["components_sections_FAQ"]["property_answer_004"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_005"],
    answer: siteCopy["components_sections_FAQ"]["property_answer_006"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_007"],
    answer: siteCopy["components_sections_FAQ"]["property_answer_008"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_009"],
    answer: siteCopy["components_sections_FAQ"]["property_answer_010"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_011"],
    answer: siteCopy["components_sections_FAQ"]["property_answer_012"],
  },
]);


export const metadata: Metadata = {
  title: siteCopy["app_page"]["property_title_001"],

  description:
    siteCopy["app_page"]["property_description_002"],

  keywords: [
    "Desai Systems",
    "software development company",
    "software development company in India",
    "custom software development",
    "web development",
    "mobile app development",
    "AI solutions",
    "SaaS development",
    "enterprise software",
  ],

  alternates: {
    canonical: "/",
  },
  ...createSocialMetadata({
    title: siteCopy["app_page"]["property_title_003"],
    description:
      siteCopy["app_page"]["property_description_004"],
    url: "https://desaisystems.com",
  }),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageWebPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageBreadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema) }}
      />
      <main>
        <Hero/>
        <Services/>
        <WhyChooseUs/>
        <Process/>
        <Industries/>
        <FeaturedProjects/>
        <Technologies/>
        <FAQ/>
        <CTA/>
        <Footer/>
      </main>
    </>
  );
}