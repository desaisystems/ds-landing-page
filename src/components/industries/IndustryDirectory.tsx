import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Container from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { industries } from "@/data/industries";

export default function IndustryDirectory() {
  return (
    <main>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Industries We Serve" },
        ]}
      />
      <section className="bg-blue-50 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
              Industry-focused software development
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-[var(--ds-desai)] sm:text-5xl lg:text-6xl">
              Custom Software Development Solutions for Every Industry
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-700">
              Desai Systems develops custom software, web applications, mobile
              apps, enterprise software, AI solutions, CRM, ERP, SaaS
              platforms, and cloud applications for businesses across
              healthcare, finance, education, manufacturing, logistics,
              e-commerce, real estate, hospitality, and many other industries.
            </p>
            <ButtonLink href="/contact-us" className="mt-8">
              Discuss your industry project
              <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section
        className="bg-white py-16 sm:py-20 lg:py-24"
        aria-labelledby="industry-directory-heading"
      >
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
              Industry solutions
            </p>
            <h2
              id="industry-directory-heading"
              className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl"
            >
              Software shaped around the way your industry works
            </h2>
            <p className="mt-5 text-lg leading-8 text-gray-600">
              Explore the challenges, software capabilities, and delivery
              considerations for the industries we serve.
            </p>
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-systems)]"
                  >
                    <span
                      className="inline-flex w-fit rounded-2xl p-4 text-[var(--ds-systems)]"
                      style={{ backgroundColor: "rgba(1,75,184,0.08)" }}
                    >
                      <Icon size={28} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-[var(--ds-desai)]">
                      {industry.name}
                    </h3>
                    <p className="mt-3 flex-1 leading-7 text-gray-600">
                      {industry.cardDescription}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[var(--ds-systems)]">
                      Explore {industry.name} solutions
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                Beyond the list
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl">
                Need software for your industry?
              </h2>
              <p className="mt-5 text-lg leading-8 text-gray-600">
                Even if your industry is not listed above, our software
                developers can build secure, scalable digital solutions
                tailored to your business requirements. We start by
                understanding your users, processes, and goals, then recommend
                a practical solution and delivery plan.
              </p>
              <ButtonLink href="/contact-us" className="mt-7">
                Tell us what you need
                <ArrowRight size={18} aria-hidden="true" />
              </ButtonLink>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                "Custom software and web applications",
                "Mobile apps for customers and teams",
                "CRM, ERP, and workflow automation",
                "AI, SaaS, and cloud applications",
              ].map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5"
                >
                  <Check
                    size={20}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[var(--ds-systems)]"
                  />
                  <span className="font-medium leading-7 text-gray-700">
                    {capability}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </main>
  );
}
