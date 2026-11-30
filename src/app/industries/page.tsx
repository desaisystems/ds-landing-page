import type { Metadata } from "next";

import Footer from "@/components/sections/Footer";
import IndustryDirectory from "@/components/industries/IndustryDirectory";
import { industries } from "@/data/industries";
import { createSocialMetadata } from "@/lib/seo";

const siteUrl = "https://desaisystems.com";
const url = `${siteUrl}/industries`;
const title = "Industries We Serve | Custom Software Solutions";
const description =
  "Desai Systems builds custom software for healthcare, finance, e-commerce, education, manufacturing, logistics, real estate, hospitality, and more.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "industry-specific software development",
    "custom software solutions by industry",
    "healthcare software development",
    "fintech software development",
    "manufacturing software development",
    "logistics software development",
  ],
  alternates: { canonical: url },
  ...createSocialMetadata({ title, description, url }),
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${url}/#webpage`,
  url,
  name: title,
  description,
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: { "@id": `${siteUrl}/#organization` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: industries.map((industry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: industry.name,
      url: `${url}/${industry.slug}`,
    })),
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Industries", item: url },
  ],
};

export default function IndustriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <IndustryDirectory />
      <Footer />
    </>
  );
}
