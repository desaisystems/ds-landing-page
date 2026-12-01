import Container from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import { siteCopy } from "@/data/content/careers";


export default function OpenPositions() {
  return (
    <section
      id="open-positions"
      aria-labelledby="open-positions-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            {siteCopy["components_careers_OpenPositions"]["text_001"]}</span>

          <h2
            id="open-positions-heading"
            className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_careers_OpenPositions"]["text_002"]}</h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_careers_OpenPositions"]["text_003"]}</p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-gray-200 bg-blue-50 p-10 text-center shadow-sm">
          <div
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: "rgba(1,75,184,0.10)",
            }}
          >
            <BriefcaseBusiness
              size={30}
              style={{ color: "var(--ds-systems)" }}
            />
          </div>

          <h3
            className="mt-6 text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_careers_OpenPositions"]["text_004"]}</h3>

          <p className="mt-4 leading-8 text-gray-600">
            {siteCopy["components_careers_OpenPositions"]["text_005"]}</p>

          <p className="mt-4 leading-8 text-gray-600">
            {siteCopy["components_careers_OpenPositions"]["text_006"]}</p>

          <ButtonLink
            href="/contact-us"
            className="mt-8"
            size="sm"
          >
            {siteCopy["components_careers_OpenPositions"]["text_007"]}<ArrowRight size={18} />
          </ButtonLink>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_careers_OpenPositions"]["text_008"]}</div>
      </Container>
    </section>
  );
}