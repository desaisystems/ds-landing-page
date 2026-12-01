import Container from "@/components/layout/Container";
import { Target, Lightbulb, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { siteAssets } from "@/data/assets";
import { siteCopy } from "@/data/content/about";


export default function Story() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left */}
          <div>
            <span
              className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
              style={{
                backgroundColor: "rgba(1,75,184,0.08)",
                color: "var(--ds-systems)",
              }}
            >
              {siteCopy["components_about_Story"]["text_001"]}</span>

            <h2
              className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_about_Story"]["text_002"]}</h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              {siteCopy["components_about_Story"]["text_003"]}</p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              {siteCopy["components_about_Story"]["text_004"]}</p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              {siteCopy["components_about_Story"]["text_005"]}</p>
          </div>

          {/* Right */}
          <div className="grid gap-6">
            {[
              {
                icon: Target,
                title: siteCopy["components_about_Story"]["property_title_006"],
                desc: siteCopy["components_about_Story"]["property_description_010"],
              },
              {
                icon: Lightbulb,
                title: siteCopy["components_about_Story"]["property_title_007"],
                desc: siteCopy["components_about_Story"]["property_description_011"],
              },
              {
                icon: ShieldCheck,
                title: siteCopy["components_about_Story"]["property_title_008"],
                desc: siteCopy["components_about_Story"]["property_description_012"],
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl"
                >
                  <div
                    className="inline-flex rounded-2xl p-4"
                    style={{
                      backgroundColor: "rgba(1,75,184,0.08)",
                    }}
                  >
                    <Icon
                      size={28}
                      style={{ color: "var(--ds-systems)" }}
                    />
                  </div>

                  <h3
                    className="mt-5 text-xl font-bold"
                    style={{ color: "var(--ds-desai)" }}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
            <div className="relative min-h-80 overflow-hidden bg-gray-100 sm:min-h-96 lg:min-h-[440px]">
              <Image
                src={siteAssets.team.neelDesai}
                alt="Neel Desai, Founder of Desai Systems"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
                priority
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--ds-systems)]">
                {siteCopy["components_about_Story"]["text_013"]}
              </p>
              <h3
                className="mt-3 text-3xl font-bold"
                style={{ color: "var(--ds-desai)" }}
              >
                {siteCopy["components_about_Story"]["text_014"]}
              </h3>
              <p className="mt-3 text-gray-600">
                {siteCopy["components_about_Story"]["text_015"]}
              </p>

              <div className="mt-8 border-l-4 border-[var(--ds-systems)] pl-6">
                <p className="text-sm font-bold uppercase tracking-wide text-[var(--ds-desai)]">
                  {siteCopy["components_about_Story"]["text_016"]}
                </p>
                <blockquote className="mt-3 text-lg leading-8 text-gray-700">
                  “{siteCopy["components_about_Story"]["text_017"]}”
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_about_Story"]["text_009"]}</div>
      </Container>
    </section>
  );
}