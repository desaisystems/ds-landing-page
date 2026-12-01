import Container from "@/components/layout/Container";
import { ArrowRight, MessageSquare } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { siteCopy } from "@/data/content/services";


export default function CTA() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="services-cta-heading"
    >
      <Container>
        <div
          className="overflow-hidden rounded-3xl px-8 py-12 text-center shadow-xl lg:px-16 lg:py-20"
          style={{
            background:
              "linear-gradient(135deg, var(--ds-panel-start) 0%, var(--ds-panel) 100%)",
          }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur">
            <MessageSquare size={16} />
            {siteCopy["components_services_CTA"]["text_001"]}</span>

          <h2
            id="services-cta-heading"
            className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            {siteCopy["components_services_CTA"]["text_002"]}<span className="block text-blue-200">
              {siteCopy["components_services_CTA"]["text_003"]}</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            {siteCopy["components_services_CTA"]["text_004"]}</p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink
              href="/contact-us"
              variant="light"
              size="lg"
            >
              {siteCopy["components_services_CTA"]["text_005"]}<ArrowRight size={18} />
            </ButtonLink>

          
          </div>

          <div className="mt-12 grid gap-8 border-t border-white/20 pt-10 text-center sm:grid-cols-3">
            <div>
              <h3 className="text-3xl font-bold text-white">{siteCopy["components_services_CTA"]["text_006"]}</h3>
              <p className="mt-2 text-blue-100">
                {siteCopy["components_services_CTA"]["text_007"]}</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">{siteCopy["components_services_CTA"]["text_008"]}</h3>
              <p className="mt-2 text-blue-100">
                {siteCopy["components_services_CTA"]["text_009"]}</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">{siteCopy["components_services_CTA"]["text_010"]}</h3>
              <p className="mt-2 text-blue-100">
                {siteCopy["components_services_CTA"]["text_011"]}</p>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_services_CTA"]["text_012"]}</div>
      </Container>
    </section>
  );
}