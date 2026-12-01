"use client";

import Container from "@/components/layout/Container";
import { ArrowRight } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { siteCopy } from "@/data/content/careers";


export default function CTA() {
  const scrollToJobs = () => {
    document
      .getElementById("open-positions")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <div
          className="rounded-3xl px-6 py-12 text-center text-white sm:px-10 lg:px-16 lg:py-16"
          style={{ backgroundColor: "var(--ds-panel)" }}
        >
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            {siteCopy["components_careers_CTA"]["text_001"]}</h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            {siteCopy["components_careers_CTA"]["text_002"]}</p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink
              href="/contact-us"
              variant="light"
              size="sm"
            >
              {siteCopy["components_careers_CTA"]["text_003"]}<ArrowRight size={18} />
            </ButtonLink>

            <Button
              type="button"
              variant="outline-light"
              size="sm"
              onClick={scrollToJobs}
            >
              {siteCopy["components_careers_CTA"]["text_004"]}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}