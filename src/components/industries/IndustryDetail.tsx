import Link from "next/link";
import { ArrowRight, Check, CircleHelp } from "lucide-react";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Container from "@/components/layout/Container";
import Footer from "@/components/sections/Footer";
import { ButtonLink } from "@/components/ui/Button";
import type { IndustryContent } from "@/data/industries";
import type { ServiceContent } from "@/data/services";

type IndustryDetailProps = {
  industry: IndustryContent;
  relatedServices: ServiceContent[];
};

export default function IndustryDetail({
  industry,
  relatedServices,
}: IndustryDetailProps) {
  const Icon = industry.icon;

  return (
    <>
      <main>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Industries", href: "/industries" },
            { label: industry.name },
          ]}
        />
        <section className="bg-blue-50 py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="mx-auto max-w-4xl">
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[var(--ds-systems)]"
                style={{ backgroundColor: "rgba(1,75,184,0.08)" }}
              >
                <Icon size={18} aria-hidden="true" />
                Industry solutions
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[var(--ds-desai)] sm:text-5xl lg:text-6xl">
                {industry.title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-700">
                {industry.cardDescription}
              </p>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                {industry.introduction}
              </p>
              <ButtonLink href="/contact-us" className="mt-8">
                Discuss your {industry.name.toLowerCase()} project
                <ArrowRight size={18} aria-hidden="true" />
              </ButtonLink>
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                Industry context
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl">
                Common challenges in {industry.name.toLowerCase()}
              </h2>
              <p className="mt-5 text-lg leading-8 text-gray-600">
                The right software starts with the real process problems your
                teams and customers need to solve.
              </p>
            </div>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {industry.challenges.map((challenge) => (
                <li
                  key={challenge.title}
                  className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm"
                >
                  <h3 className="text-xl font-bold text-[var(--ds-desai)]">
                    {challenge.title}
                  </h3>
                  <p className="mt-4 leading-7 text-gray-600">
                    {challenge.description}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="bg-gray-50 py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                Custom digital solutions
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl">
                Software capabilities for {industry.name.toLowerCase()}
              </h2>
            </div>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {industry.solutions.map((solution) => (
                <li
                  key={solution.title}
                  className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm"
                >
                  <span className="inline-flex rounded-xl bg-blue-50 p-3 text-[var(--ds-systems)]">
                    <Check size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-[var(--ds-desai)]">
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

        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                  How we work
                </p>
                <h2 className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl">
                  A practical approach to your industry software
                </h2>
                <p className="mt-5 leading-8 text-gray-600">
                  {industry.approach}
                </p>
              </div>
              <div className="rounded-3xl border border-blue-100 bg-blue-50 p-7 sm:p-8">
                <h2 className="text-2xl font-bold text-[var(--ds-desai)]">
                  What your solution can support
                </h2>
                <ul className="mt-5 space-y-4">
                  {industry.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3">
                      <Check
                        size={20}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[var(--ds-systems)]"
                      />
                      <span className="leading-7 text-gray-700">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {relatedServices.length > 0 && (
          <section className="bg-gray-50 py-16 sm:py-20">
            <Container>
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                  Related services
                </p>
                <h2 className="mt-3 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl">
                  Build on the right technology foundations
                </h2>
              </div>
              <ul className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
                {relatedServices.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 font-semibold text-[var(--ds-desai)] transition hover:border-[var(--ds-systems)] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-systems)]"
                    >
                      <service.icon
                        size={24}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--ds-systems)]"
                      />
                      <span className="flex-1">{service.title}</span>
                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--ds-systems)] transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <CircleHelp
                  size={28}
                  aria-hidden="true"
                  className="mx-auto text-[var(--ds-systems)]"
                />
                <h2 className="mt-4 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl">
                  {industry.name} software development FAQs
                </h2>
              </div>
              <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
                {industry.faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="cursor-pointer list-none pr-8 text-lg font-semibold text-[var(--ds-desai)] marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-systems)]">
                      {faq.question}
                    </summary>
                    <p className="mt-3 leading-7 text-gray-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section
          className="py-16 text-white sm:py-20"
          style={{ backgroundColor: "var(--ds-panel-start)" }}
        >
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold sm:text-4xl">
                Need software for your industry?
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/80">
                Tell us about your users, workflows, and goals. We will help
                shape a practical digital solution for your business.
              </p>
              <ButtonLink href="/contact-us" variant="light" className="mt-8">
                Talk to our team
                <ArrowRight size={18} aria-hidden="true" />
              </ButtonLink>
              <p className="mt-5 text-sm text-white/70">
                <Link
                  href="/industries"
                  className="underline underline-offset-4 hover:text-white"
                >
                  Browse all industries we serve
                </Link>
              </p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
