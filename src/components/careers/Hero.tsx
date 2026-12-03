"use client";

import Container from "@/components/layout/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ArrowRight, BriefcaseBusiness, Sparkles } from "lucide-react";
import { siteCopy } from "@/data/content/careers";


export default function Hero() {
  const scrollToJobs = () => {
    document
      .getElementById("open-positions")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="careers-heading"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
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
            {siteCopy["components_careers_Hero"]["text_001"]}</span>

          <h1
            id="careers-heading"
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_careers_Hero"]["text_002"]}<span
              className="block"
              style={{ color: "var(--ds-systems)" }}
            >
              {siteCopy["components_careers_Hero"]["text_003"]}</span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl">
            {siteCopy["components_careers_Hero"]["text_014"]}
          </p>

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              type="button"
              size="lg"
              onClick={scrollToJobs}
            >
              <BriefcaseBusiness size={20} />
              {siteCopy["components_careers_Hero"]["text_015"]}</Button>

            <ButtonLink
              href="mailto:hello@desaisystems.com?subject=Career%20enquiry%20-%20Desai%20Systems"
              variant="outline"
              size="lg"
            >
              Email a career enquiry<ArrowRight size={18} />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}