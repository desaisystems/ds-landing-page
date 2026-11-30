import Container from "@/components/layout/Container";
import {
  Search,
  Lightbulb,
  PenTool,
  Code2,
  TestTube2,
  Rocket,
} from "lucide-react";
import { siteCopy } from "@/data/content/about";


const process = [
  {
    title: siteCopy["components_about_Process"]["property_title_001"],
    description:
      siteCopy["components_about_Process"]["property_description_002"],
    icon: Search,
  },
  {
    title: siteCopy["components_about_Process"]["property_title_003"],
    description:
      siteCopy["components_about_Process"]["property_description_004"],
    icon: Lightbulb,
  },
  {
    title: siteCopy["components_about_Process"]["property_title_005"],
    description:
      siteCopy["components_about_Process"]["property_description_006"],
    icon: PenTool,
  },
  {
    title: siteCopy["components_about_Process"]["property_title_007"],
    description:
      siteCopy["components_about_Process"]["property_description_008"],
    icon: Code2,
  },
  {
    title: siteCopy["components_about_Process"]["property_title_009"],
    description:
      siteCopy["components_about_Process"]["property_description_010"],
    icon: TestTube2,
  },
  {
    title: siteCopy["components_about_Process"]["property_title_011"],
    description:
      siteCopy["components_about_Process"]["property_description_012"],
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            {siteCopy["components_about_Process"]["text_013"]}</span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_about_Process"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_about_Process"]["text_015"]}</p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="group relative rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: "var(--ds-action)" }}
                >
                  {index + 1}
                </div>

                <div
                  className="inline-flex rounded-2xl p-4 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={30}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {step.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl border border-blue-100 bg-blue-50 p-10 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_about_Process"]["text_016"]}</h3>

          <p className="mx-auto mt-5 max-w-4xl text-lg leading-8 text-gray-600">
            {siteCopy["components_about_Process"]["text_017"]}</p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {siteCopy["components_about_Process"]["list_001"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-blue-200 bg-white px-5 py-2 text-sm font-medium text-gray-700"
            >
              {item}
            </span>
          ))}
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_about_Process"]["text_018"]}</div>
      </Container>
    </section>
  );
}