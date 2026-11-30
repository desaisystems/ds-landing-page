"use client";
import Container from "@/components/layout/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";
import { siteCopy } from "@/data/content/contact";


export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="contact-heading"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-50 opacity-70 blur-3xl" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-5xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            <Sparkles size={16} />
            {siteCopy["components_contact_Hero"]["text_001"]}</span>

          <h1
            id="contact-heading"
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_contact_Hero"]["text_002"]}<span className="block" style={{ color: "var(--ds-systems)" }}>
              {siteCopy["components_contact_Hero"]["text_003"]}</span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl">
            {siteCopy["components_contact_Hero"]["text_004"]}<strong>{siteCopy["components_contact_Hero"]["text_005"]}</strong>{siteCopy["components_contact_Hero"]["text_006"]}{siteCopy["components_contact_Hero"]["expression_007"]}
            <strong>{siteCopy["components_contact_Hero"]["text_008"]}</strong>{siteCopy["components_contact_Hero"]["text_009"]}{siteCopy["components_contact_Hero"]["expression_010"]}
            <strong>{siteCopy["components_contact_Hero"]["text_011"]}</strong>{siteCopy["components_contact_Hero"]["text_012"]}{siteCopy["components_contact_Hero"]["expression_013"]}
            <strong>{siteCopy["components_contact_Hero"]["text_014"]}</strong>{siteCopy["components_contact_Hero"]["text_015"]}{siteCopy["components_contact_Hero"]["expression_016"]}
            <strong>{siteCopy["components_contact_Hero"]["text_017"]}</strong>{siteCopy["components_contact_Hero"]["text_018"]}</p>

          {/* Highlights */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {siteCopy["components_contact_Hero"]["list_001"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-gray-700"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              type="button"
              size="md"
              onClick={() => {
                document.getElementById("contact-form")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
            >
              {siteCopy["components_contact_Hero"]["text_019"]}<ArrowRight size={18} />
            </Button>

            <ButtonLink
              href="mailto:hello@desaisystems.com"
              variant="outline"
              size="lg"
            >
              {siteCopy["components_contact_Hero"]["text_020"]}<ArrowRight size={18} />
            </ButtonLink>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-sm leading-7 text-gray-500">
            {siteCopy["components_contact_Hero"]["text_021"]}</p>
        </div>
      </Container>
    </section>
  );
}
