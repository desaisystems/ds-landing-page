import Container from "@/components/layout/Container";
import { ArrowRight, Rocket } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { siteCopy } from "@/data/content/about";


export default function CTA() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <div
          className="relative overflow-hidden rounded-3xl px-8 py-14 text-center text-white shadow-2xl sm:px-12 lg:px-16 lg:py-20"
          style={{ backgroundColor: "var(--ds-panel)" }}
        >
          {/* Background Decorations */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          </div>

          <div className="relative z-10">
            <div className="mx-auto inline-flex rounded-full bg-white/15 p-4">
              <Rocket size={36} />
            </div>

            <h2 className="mt-8 text-3xl font-bold sm:text-4xl lg:text-5xl">
              {siteCopy["components_about_CTA"]["text_001"]}</h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
              {siteCopy["components_about_CTA"]["text_002"]}</p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <ButtonLink
                href="/contact-us"
                variant="light"
              >
                {siteCopy["components_about_CTA"]["text_003"]}<ArrowRight size={18} />
              </ButtonLink>

              <ButtonLink
                href="/careers"
                variant="outline-light"
              >
                {siteCopy["components_about_CTA"]["text_004"]}</ButtonLink>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {siteCopy["components_about_CTA"]["list_001"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_about_CTA"]["text_005"]}</div>
      </Container>
    </section>
  );
}