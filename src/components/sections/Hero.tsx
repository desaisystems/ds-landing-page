import Container from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { siteCopy } from "@/data/content/home";


export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-blue-50 py-8 sm:py-12 lg:py-24">
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge */}
          <span
            className="inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold sm:px-5 sm:py-2 sm:text-sm"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            {siteCopy["components_sections_Hero"]["text_001"]}</span>

          {/* Heading */}
          <h1
            className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_sections_Hero"]["text_002"]}<br />
            <span style={{ color: "var(--ds-systems)" }}>
              {siteCopy["components_sections_Hero"]["text_003"]}</span>
            <br />
            {siteCopy["components_sections_Hero"]["text_004"]}</h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-3xl px-2 text-base leading-7 text-gray-600 sm:mt-6 sm:text-lg sm:leading-8">
            {siteCopy["components_sections_Hero"]["text_005"]}</p>

          {/* CTA */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center">
            <ButtonLink
              href="/contact-us"
              size="lg"
            >
              {siteCopy["components_sections_Hero"]["text_006"]}</ButtonLink>

           
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {siteCopy["components_sections_Hero"]["expression_007"]}
            {siteCopy["components_sections_Hero"]["list_001"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:border-[var(--ds-systems)] hover:bg-[rgba(1,75,184,0.06)] hover:text-[var(--ds-systems)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
