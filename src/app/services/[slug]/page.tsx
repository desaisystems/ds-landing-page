import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Container from "@/components/layout/Container";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Footer from "@/components/sections/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/data/services";
import { createSocialMetadata } from "@/lib/seo";
import { createFaqPageSchema } from "@/lib/structured-data";
import { siteCopy } from "@/data/content/shared";


const siteUrl = "https://desaisystems.com";

type ServicePageProps = PageProps<"/services/[slug]">;

function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {
      title: siteCopy["app_services_slug_page"]["property_title_001"],
      robots: { index: false, follow: false },
    };
  }

  const url = `${siteUrl}/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: url,
    },
    ...createSocialMetadata({
      title: service.metaTitle,
      description: service.metaDescription,
      url,
    }),
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;
  const url = `${siteUrl}/services/${service.slug}`;
  const relatedServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    serviceType: service.title,
    url,
    image: `${siteUrl}${service.image}`,
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    areaServed: siteCopy["app_layout"]["list_area_served"],
  };
  const faqSchema = createFaqPageSchema(service.faqs);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: siteCopy["app_services_slug_page"]["property_name_005"],
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: siteCopy["app_services_slug_page"]["property_name_006"],
        item: `${siteUrl}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: url,
      },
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main>
        <Breadcrumbs
          items={[
            { label: siteCopy["app_services_slug_page"]["property_label_007"], href: "/" },
            { label: siteCopy["app_services_slug_page"]["property_label_008"], href: "/services" },
            { label: service.shortTitle },
          ]}
        />
        <section className="overflow-hidden bg-blue-50 py-14 sm:py-18 lg:py-24">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <span
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                    color: "var(--ds-systems)",
                  }}
                >
                  <Icon size={18} aria-hidden="true" />
                  {siteCopy["app_services_slug_page"]["text_009"]}</span>
                <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[var(--ds-desai)] sm:text-5xl lg:text-6xl">
                  {service.title}
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-700">
                  {service.summary}
                </p>
                <p className="mt-4 leading-7 text-gray-600">
                  {siteCopy["app_services_slug_page"]["text_010"]}</p>
                <ButtonLink
                  href="/contact-us"
                  className="mt-8"
                >
                  {siteCopy["app_services_slug_page"]["text_011"]}{service.shortTitle} {siteCopy["app_services_slug_page"]["text_012"]}</ButtonLink>
              </div>

              <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-blue-100">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-white py-14 sm:py-18 lg:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                {siteCopy["app_services_slug_page"]["text_013"]}</p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl">
                {service.title} {siteCopy["app_services_slug_page"]["text_014"]}</h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                {service.introduction}
              </p>
              {service.exampleEngagement && (
                <p className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 px-6 py-5 leading-7 text-gray-700">
                  {service.exampleEngagement}
                </p>
              )}
            </div>
          </Container>
        </section>

        <section
          className="bg-gray-50 py-14 sm:py-18 lg:py-20"
          aria-labelledby="solutions-heading"
        >
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                {siteCopy["app_services_slug_page"]["text_015"]}</p>
              <h2
                id="solutions-heading"
                className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl"
              >
                {siteCopy["app_services_slug_page"]["text_016"]}</h2>
              <p className="mt-5 text-lg leading-8 text-gray-600">
                {siteCopy["app_services_slug_page"]["text_017"]}</p>
            </div>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {service.solutions.map((solution) => (
                <li
                  key={solution.title}
                  className="rounded-2xl border border-gray-200 bg-white p-7 sm:p-8"
                >
                  <h3 className="text-xl font-bold text-[var(--ds-desai)]">
                    {solution.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-600">
                    {solution.description}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section
          className="bg-gray-50 py-14 sm:py-18 lg:py-20"
          aria-labelledby="capabilities-heading"
        >
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="capabilities-heading"
                className="text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl"
              >
                {siteCopy["app_services_slug_page"]["text_018"]}{service.shortTitle.toLowerCase()} {siteCopy["app_services_slug_page"]["text_019"]}</h2>
              <p className="mt-5 text-lg leading-8 text-gray-600">
                {siteCopy["app_services_slug_page"]["text_020"]}</p>
            </div>

            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {service.capabilities.map((capability, index) => (
                <li
                  key={capability.title}
                  className="rounded-2xl border border-gray-200 bg-white p-7 sm:p-8"
                >
                  <span className="text-sm font-bold text-[var(--ds-systems)]">
                    {siteCopy["app_services_slug_page"]["text_021"]}{index + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[var(--ds-desai)]">
                    {capability.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-600">
                    {capability.description}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section
          className="bg-white py-14 sm:py-18 lg:py-20"
          aria-labelledby="deliverables-heading"
        >
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                {siteCopy["app_services_slug_page"]["text_022"]}</p>
              <h2
                id="deliverables-heading"
                className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl"
              >
                {siteCopy["app_services_slug_page"]["text_023"]}</h2>
              <p className="mt-5 text-lg leading-8 text-gray-600">
                {siteCopy["app_services_slug_page"]["text_024"]}</p>
            </div>
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {service.projectDeliverables.map((deliverable, index) => (
                <li
                  key={deliverable.title}
                  className="flex gap-5 rounded-2xl bg-blue-50 p-6 sm:p-7"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[var(--ds-systems)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ds-desai)]">
                      {deliverable.title}
                    </h3>
                    <p className="mt-2 leading-7 text-gray-600">
                      {deliverable.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="bg-white py-14 sm:py-18 lg:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl">
                  {siteCopy["app_services_slug_page"]["text_025"]}</h2>
                <p className="mt-5 leading-7 text-gray-600">
                  {siteCopy["app_services_slug_page"]["text_026"]}</p>
              </div>
              <ul className="space-y-4">
                {service.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex gap-3 rounded-xl bg-blue-50 p-4 leading-7 text-gray-700"
                  >
                    <span
                      className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--ds-systems)]"
                      aria-hidden="true"
                    />
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section
          className="bg-gray-50 py-14 sm:py-18 lg:py-20"
          aria-labelledby="process-heading"
        >
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="process-heading"
                className="text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl"
              >
                {siteCopy["app_services_slug_page"]["text_027"]}</h2>
              <p className="mt-5 text-lg leading-8 text-gray-600">
                {siteCopy["app_services_slug_page"]["text_028"]}</p>
            </div>
            <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {service.process.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-[var(--ds-systems)]">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-[var(--ds-desai)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-600">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section
          className="bg-white py-14 sm:py-18 lg:py-20"
          aria-labelledby="considerations-heading"
        >
          <Container>
            <div className="mx-auto max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                {siteCopy["app_services_slug_page"]["text_029"]}</p>
              <h2
                id="considerations-heading"
                className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl"
              >
                {siteCopy["app_services_slug_page"]["text_030"]}{service.shortTitle.toLowerCase()}
              </h2>
              <p className="mt-5 text-lg leading-8 text-gray-600">
                {siteCopy["app_services_slug_page"]["text_031"]}</p>
            </div>
            <ul className="mt-9 grid gap-5 md:grid-cols-2">
              {service.engineeringConsiderations.map((consideration) => (
                <li
                  key={consideration.title}
                  className="rounded-2xl border border-gray-200 p-6 sm:p-7"
                >
                  <h3 className="text-lg font-bold text-[var(--ds-desai)]">
                    {consideration.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-600">
                    {consideration.description}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section
          className="bg-white py-14 sm:py-18 lg:py-20"
          aria-labelledby="faq-heading"
        >
          <Container>
            <div className="mx-auto max-w-3xl">
              <h2
                id="faq-heading"
                className="text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl"
              >
                {siteCopy["app_services_slug_page"]["text_032"]}</h2>
              <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
                {service.faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-[var(--ds-desai)] marker:hidden">
                      {faq.question}
                      <span className="text-2xl font-normal text-[var(--ds-systems)]" aria-hidden="true">
                        {siteCopy["app_services_slug_page"]["text_033"]}</span>
                    </summary>
                    <p className="mt-3 leading-7 text-gray-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-blue-50 py-14 sm:py-18 lg:py-20">
          <Container>
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl">
                {siteCopy["app_services_slug_page"]["text_034"]}</h2>
              <p className="mt-5 leading-7 text-gray-600">
                {siteCopy["app_services_slug_page"]["text_035"]}{siteCopy["app_services_slug_page"]["expression_036"]}
                <Link
                  href="/contact-us"
                  className="font-semibold text-[var(--ds-systems)] underline underline-offset-4"
                >
                  {siteCopy["app_services_slug_page"]["text_037"]}</Link>
                {siteCopy["app_services_slug_page"]["text_038"]}</p>

              <div className="mt-12 grid gap-5 text-left sm:grid-cols-3">
                {relatedServices.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/services/${related.slug}`}
                    className="rounded-2xl border border-blue-100 bg-white p-5 font-semibold text-[var(--ds-desai)] transition hover:border-[var(--ds-systems)] hover:text-[var(--ds-systems)]"
                  >
                    {related.title}
                  </Link>
                ))}
              </div>

              <ButtonLink
                href="/contact-us"
                className="mt-10"
              >
                {siteCopy["app_services_slug_page"]["text_039"]}</ButtonLink>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
