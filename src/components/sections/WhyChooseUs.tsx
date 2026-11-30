import Container from "@/components/layout/Container";
import {
  ShieldCheck,
  Rocket,
  MessagesSquare,
  Code2,
  Headset,
  TrendingUp,
} from "lucide-react";
import { siteCopy } from "@/data/content/home";


const features = [
  {
    title: siteCopy["components_sections_WhyChooseUs"]["property_title_001"],
    description:
      siteCopy["components_sections_WhyChooseUs"]["property_description_002"],
    icon: Rocket,
  },
  {
    title: siteCopy["components_sections_WhyChooseUs"]["property_title_003"],
    description:
      siteCopy["components_sections_WhyChooseUs"]["property_description_004"],
    icon: MessagesSquare,
  },
  {
    title: siteCopy["components_sections_WhyChooseUs"]["property_title_005"],
    description:
      siteCopy["components_sections_WhyChooseUs"]["property_description_006"],
    icon: TrendingUp,
  },
  {
    title: siteCopy["components_sections_WhyChooseUs"]["property_title_007"],
    description:
      siteCopy["components_sections_WhyChooseUs"]["property_description_008"],
    icon: Code2,
  },
  {
    title: siteCopy["components_sections_WhyChooseUs"]["property_title_009"],
    description:
      siteCopy["components_sections_WhyChooseUs"]["property_description_010"],
    icon: ShieldCheck,
  },
  {
    title: siteCopy["components_sections_WhyChooseUs"]["property_title_011"],
    description:
      siteCopy["components_sections_WhyChooseUs"]["property_description_012"],
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-blue-50 py-12 sm:py-16 lg:py-20">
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
            {siteCopy["components_sections_WhyChooseUs"]["text_013"]}</span>

          <h2
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_sections_WhyChooseUs"]["text_014"]}</h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            {siteCopy["components_sections_WhyChooseUs"]["text_015"]}</p>
        </div>

        {/* Feature Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl sm:p-8"
              >
                <div
                  className="inline-flex rounded-xl p-3"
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
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}