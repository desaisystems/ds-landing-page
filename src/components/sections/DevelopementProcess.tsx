import Container from "@/components/layout/Container";
import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  Bug,
  Rocket,
} from "lucide-react";
import { siteCopy } from "@/data/content/home";


const process = [
  {
    step: "01",
    title: siteCopy["components_sections_DevelopementProcess"]["property_title_001"],
    description:
      siteCopy["components_sections_DevelopementProcess"]["property_description_002"],
    icon: Search,
  },
  {
    step: "02",
    title: siteCopy["components_sections_DevelopementProcess"]["property_title_003"],
    description:
      siteCopy["components_sections_DevelopementProcess"]["property_description_004"],
    icon: ClipboardList,
  },
  {
    step: "03",
    title: siteCopy["components_sections_DevelopementProcess"]["property_title_005"],
    description:
      siteCopy["components_sections_DevelopementProcess"]["property_description_006"],
    icon: Palette,
  },
  {
    step: "04",
    title: siteCopy["components_sections_DevelopementProcess"]["property_title_007"],
    description:
      siteCopy["components_sections_DevelopementProcess"]["property_description_008"],
    icon: Code2,
  },
  {
    step: "05",
    title: siteCopy["components_sections_DevelopementProcess"]["property_title_009"],
    description:
      siteCopy["components_sections_DevelopementProcess"]["property_description_010"],
    icon: Bug,
  },
  {
    step: "06",
    title: siteCopy["components_sections_DevelopementProcess"]["property_title_011"],
    description:
      siteCopy["components_sections_DevelopementProcess"]["property_description_012"],
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            {siteCopy["components_sections_DevelopementProcess"]["text_013"]}</span>

          <h2
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_sections_DevelopementProcess"]["text_014"]}</h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            {siteCopy["components_sections_DevelopementProcess"]["text_015"]}</p>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          {/* Center Line */}
          <div className="absolute left-6 top-0 h-full w-px bg-gray-200 lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-12">
            {process.map((item, index) => {
              const Icon = item.icon;
              const left = index % 2 === 0;

              return (
                <div
                  key={item.step}
                  className={`relative flex items-start lg:items-center ${
                    left ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className="ml-16 w-full lg:ml-0 lg:w-1/2 lg:px-12">
                    <span
                      className="text-sm font-bold"
                      style={{ color: "var(--ds-systems)" }}
                    >
                      {siteCopy["components_sections_DevelopementProcess"]["text_016"]}{item.step}
                    </span>

                    <h3
                      className="mt-2 text-2xl font-bold"
                      style={{ color: "var(--ds-desai)" }}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-gray-600">
                      {item.description}
                    </p>
                  </div>

                  {/* Circle */}
                  <div
                    className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white shadow-md lg:left-1/2 lg:-translate-x-1/2"
                    style={{
                      backgroundColor: "var(--ds-action)",
                    }}
                  >
                    <Icon size={20} className="text-white" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>  
    </section>
  );
}