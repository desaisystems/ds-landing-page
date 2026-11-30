import Container from "@/components/layout/Container";
import { ShieldCheck } from "lucide-react";
import { siteCopy } from "@/data/content/terms";


export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="terms-heading"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-50 opacity-70 blur-3xl" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-4xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            <ShieldCheck size={16} />
            {siteCopy["components_terms_Hero"]["text_001"]}</span>

          <h1
            id="terms-heading"
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_terms_Hero"]["text_002"]}{siteCopy["components_terms_Hero"]["expression_003"]}
            <span style={{ color: "var(--ds-systems)" }}>{siteCopy["components_terms_Hero"]["text_004"]}</span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl">
            {siteCopy["components_terms_Hero"]["text_005"]}</p>

          {/* Highlights */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {siteCopy["components_terms_Hero"]["list_001"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-gray-700"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 px-6 py-5">
            <p className="text-sm font-medium text-gray-700">
              <span style={{ color: "var(--ds-systems)" }}>{siteCopy["components_terms_Hero"]["text_006"]}</span>{siteCopy["components_terms_Hero"]["expression_007"]}
              {siteCopy["components_terms_Hero"]["text_008"]}</p>
          </div>

          {/* SEO */}
          <div className="sr-only">
            {siteCopy["components_terms_Hero"]["text_009"]}</div>
        </div>
      </Container>
    </section>
  );
}
