import Container from "@/components/layout/Container";
import {
  MessageSquare,
  Lightbulb,
  PenTool,
  Code2,
  TestTube2,
  Rocket,
} from "lucide-react";
import { siteCopy } from "@/data/content/services";


const process = [
  {
    title: siteCopy["components_services_Process"]["property_title_001"],
    description:
      siteCopy["components_services_Process"]["property_description_002"],
    icon: MessageSquare,
  },
  {
    title: siteCopy["components_services_Process"]["property_title_003"],
    description:
      siteCopy["components_services_Process"]["property_description_004"],
    icon: Lightbulb,
  },
  {
    title: siteCopy["components_services_Process"]["property_title_005"],
    description:
      siteCopy["components_services_Process"]["property_description_006"],
    icon: PenTool,
  },
  {
    title: siteCopy["components_services_Process"]["property_title_007"],
    description:
      siteCopy["components_services_Process"]["property_description_008"],
    icon: Code2,
  },
  {
    title: siteCopy["components_services_Process"]["property_title_009"],
    description:
      siteCopy["components_services_Process"]["property_description_010"],
    icon: TestTube2,
  },
  {
    title: siteCopy["components_services_Process"]["property_title_011"],
    description:
      siteCopy["components_services_Process"]["property_description_012"],
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="process-heading"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            {siteCopy["components_services_Process"]["text_013"]}</span>

          <h2
            id="process-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_services_Process"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_services_Process"]["text_015"]}</p>
        </div>

        <div className="relative mt-16">
          {/* Vertical Line */}
          <div
            className="absolute left-6 top-0 hidden h-full w-0.5 lg:block"
            style={{ backgroundColor: "rgba(1,75,184,0.15)" }}
          />

          <div className="space-y-8">
            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative flex gap-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-[var(--ds-systems)] hover:shadow-lg"
                >
                  <div
                    className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: "rgba(1,75,184,0.08)",
                    }}
                  >
                    <Icon
                      size={24}
                      style={{ color: "var(--ds-systems)" }}
                    />
                  </div>

                  <div>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "var(--ds-systems)" }}
                    >
                      {siteCopy["components_services_Process"]["text_016"]}{index + 1}
                    </span>

                    <h3
                      className="mt-2 text-2xl font-bold"
                      style={{ color: "var(--ds-desai)" }}
                    >
                      {step.title}
                    </h3>

                    <p className="mt-3 leading-7 text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="sr-only">
          {siteCopy["components_services_Process"]["text_017"]}</div>
      </Container>
    </section>
  );
}