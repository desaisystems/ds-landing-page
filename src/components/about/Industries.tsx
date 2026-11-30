import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { siteCopy } from "@/data/content/about";

export default function Industries() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={siteCopy["components_about_Industries"]["attribute_001"]}
          title={siteCopy["components_about_Industries"]["attribute_019"]}
          description={siteCopy["components_about_Industries"]["attribute_002"]}
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-systems)]"
              >
                <span
                  className="inline-flex rounded-2xl p-4 text-[var(--ds-systems)]"
                  style={{ backgroundColor: "rgba(1,75,184,0.08)" }}
                >
                  <Icon size={30} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-bold text-[var(--ds-desai)]">
                  {industry.name}
                </h3>
                <p className="mt-4 leading-8 text-gray-600">
                  {industry.cardDescription}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[var(--ds-systems)]">
                  Explore solutions
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl border border-blue-100 bg-blue-50 p-10 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_about_Industries"]["text_020"]}</h3>

          <p className="mx-auto mt-5 max-w-4xl text-lg leading-8 text-gray-600">
            {siteCopy["components_about_Industries"]["text_021"]}</p>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 font-semibold text-[var(--ds-systems)] hover:underline"
          >
            View all industry solutions
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="sr-only">
          {siteCopy["components_about_Industries"]["text_022"]}</div>
      </Container>
    </section>
  );
}