import type { Metadata } from "next";
import { notFound } from "next/navigation";

import IndustryDetail from "@/components/industries/IndustryDetail";
import { getIndustry, industries } from "@/data/industries";
import { services } from "@/data/services";
import { siteCopy } from "@/data/content/shared";
import { createSocialMetadata } from "@/lib/seo";
import { createFaqPageSchema } from "@/lib/structured-data";

const siteUrl = "https://desaisystems.com";
type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    return {
      title: "Industry Software Solutions | Desai Systems",
      robots: { index: false, follow: false },
    };
  }

  const url = `${siteUrl}/industries/${industry.slug}`;

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    keywords: industry.keywords,
    alternates: { canonical: url },
    ...createSocialMetadata({
      title: industry.metaTitle,
      description: industry.metaDescription,
      url,
    }),
  };
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    notFound();
  }

  const url = `${siteUrl}/industries/${industry.slug}`;
  const relatedServices = industry.relatedServiceSlugs
    .map((serviceSlug) =>
      services.find((service) => service.slug === serviceSlug),
    )
    .filter((service) => service !== undefined);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: industry.title,
    description: industry.metaDescription,
    serviceType: industry.name,
    url,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: siteCopy["app_layout"]["list_area_served"],
  };
  const faqSchema = createFaqPageSchema(industry.faqs);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Industries",
        item: `${siteUrl}/industries`,
      },
      { "@type": "ListItem", position: 3, name: industry.name, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <IndustryDetail industry={industry} relatedServices={relatedServices} />
    </>
  );
}
