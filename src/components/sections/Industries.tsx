import Container from "@/components/layout/Container";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { siteCopy } from "@/data/content/home";

export default function Industries() {
  return (
    <section className="bg-blue-50 py-12 sm:py-16 lg:py-20">
      <div className="sr-only">
        {siteCopy["components_sections_Industries"]["text_017"]}</div>
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            {siteCopy["components_sections_Industries"]["text_018"]}</span>

          <h2
            id="industries-heading"
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_sections_Industries"]["text_019"]}</h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            {siteCopy["components_sections_Industries"]["text_020"]}</p>
        </div>

        {/* Industries Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-systems)]"
              >
                <div
                  className="inline-flex rounded-xl p-3"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={26}
                    aria-hidden="true"
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-5 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {industry.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {industry.cardDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--ds-systems)]">
                  Explore solutions
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_sections_Industries"]["text_021"]}</h3>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600 leading-7">
            {siteCopy["components_sections_Industries"]["text_022"]}</p>

          <div>
            <Link
              href="/industries"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-[var(--ds-systems)] hover:underline"
            >
              View all industries
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <ButtonLink
            href="/contact-us"
            className="mt-8"
            size="sm"
          >
            {siteCopy["components_sections_Industries"]["text_023"]}<ArrowRight size={18} />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
