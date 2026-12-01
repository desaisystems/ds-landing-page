import Container from "@/components/layout/Container";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { siteCopy } from "@/data/content/home";


const benefits = siteCopy["components_sections_CTA"]["list_benefits"];

export default function CTA() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="cta-heading"
    >
      <Container>
        <div
          className="overflow-hidden rounded-3xl px-8 py-12 text-center shadow-xl sm:px-12 lg:px-16 lg:py-16"
          style={{
            background:
              "linear-gradient(135deg, var(--ds-panel-start) 0%, var(--ds-panel) 100%)",
          }}
        >
          <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
            {siteCopy["components_sections_CTA"]["text_001"]}</span>

          <h2
            id="cta-heading"
            className="mx-auto mt-5 max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            {siteCopy["components_sections_CTA"]["text_002"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
            {siteCopy["components_sections_CTA"]["text_003"]}</p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink
              href="/contact-us"
              variant="light"
              size="lg"
            >
              {siteCopy["components_sections_CTA"]["text_004"]}<ArrowRight size={18} />
            </ButtonLink>

            <ButtonLink
              href="/services"
              variant="outline-light"
              size="lg"
            >
              {siteCopy["components_sections_CTA"]["text_005"]}</ButtonLink>
          </div>

          {/* Trust Points */}
          <ul className="mt-10 grid grid-cols-2 gap-4 text-left lg:grid-cols-4">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center justify-center gap-2 text-sm font-medium text-white sm:text-base"
              >
                <CheckCircle2 size={18} />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sr-only">
          {siteCopy["components_sections_CTA"]["text_006"]}</div>
      </Container>
    </section>
  );
}