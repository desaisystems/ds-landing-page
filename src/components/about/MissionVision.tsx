import Container from "@/components/layout/Container";
import { Target, Eye, HeartHandshake } from "lucide-react";
import { siteCopy } from "@/data/content/about";


export default function MissionVision() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            {siteCopy["components_about_MissionVision"]["text_001"]}</span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_about_MissionVision"]["text_002"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_about_MissionVision"]["text_003"]}</p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {/* Mission */}
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl">
            <div
              className="inline-flex rounded-2xl p-4"
              style={{
                backgroundColor: "rgba(1,75,184,0.08)",
              }}
            >
              <Target
                size={30}
                style={{ color: "var(--ds-systems)" }}
              />
            </div>

            <h3
              className="mt-6 text-2xl font-bold"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_about_MissionVision"]["text_004"]}</h3>

            <p className="mt-4 leading-8 text-gray-600">
              {siteCopy["components_about_MissionVision"]["text_005"]}</p>
          </div>

          {/* Vision */}
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl">
            <div
              className="inline-flex rounded-2xl p-4"
              style={{
                backgroundColor: "rgba(1,75,184,0.08)",
              }}
            >
              <Eye
                size={30}
                style={{ color: "var(--ds-systems)" }}
              />
            </div>

            <h3
              className="mt-6 text-2xl font-bold"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_about_MissionVision"]["text_006"]}</h3>

            <p className="mt-4 leading-8 text-gray-600">
              {siteCopy["components_about_MissionVision"]["text_007"]}</p>
          </div>

          {/* Values */}
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl">
            <div
              className="inline-flex rounded-2xl p-4"
              style={{
                backgroundColor: "rgba(1,75,184,0.08)",
              }}
            >
              <HeartHandshake
                size={30}
                style={{ color: "var(--ds-systems)" }}
              />
            </div>

            <h3
              className="mt-6 text-2xl font-bold"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_about_MissionVision"]["text_008"]}</h3>

            <p className="mt-4 leading-8 text-gray-600">
              {siteCopy["components_about_MissionVision"]["text_009"]}</p>
          </div>
        </div>

        {/* Bottom Highlights */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          {siteCopy["components_about_MissionVision"]["list_001"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-medium text-gray-700"
            >
              {item}
            </span>
          ))}
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_about_MissionVision"]["text_010"]}</div>
      </Container>
    </section>
  );
}