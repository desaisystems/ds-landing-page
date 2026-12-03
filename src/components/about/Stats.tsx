import Container from "@/components/layout/Container";
import {
  BriefcaseBusiness,
  Code2,
  Globe,
  Users,
  Award,
  Headset,
} from "lucide-react";
import { siteCopy } from "@/data/content/about";


const stats = [
  {
    icon: BriefcaseBusiness,
    number: "Plan",
    title: siteCopy["components_about_Stats"]["property_title_001"],
    description:
      siteCopy["components_about_Stats"]["property_description_002"],
  },
  {
    icon: Users,
    number: "Review",
    title: siteCopy["components_about_Stats"]["property_title_003"],
    description:
      siteCopy["components_about_Stats"]["property_description_004"],
  },
  {
    icon: Code2,
    number: "Select",
    title: siteCopy["components_about_Stats"]["property_title_005"],
    description:
      siteCopy["components_about_Stats"]["property_description_006"],
  },
  {
    icon: Globe,
    number: "Remote",
    title: siteCopy["components_about_Stats"]["property_title_007"],
    description:
      siteCopy["components_about_Stats"]["property_description_008"],
  },
  {
    icon: Award,
    number: "Test",
    title: siteCopy["components_about_Stats"]["property_title_009"],
    description:
      siteCopy["components_about_Stats"]["property_description_010"],
  },
  {
    icon: Headset,
    number: "Scope",
    title: siteCopy["components_about_Stats"]["property_title_011"],
    description:
      siteCopy["components_about_Stats"]["property_description_012"],
  },
];

export default function Stats() {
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
            {siteCopy["components_about_Stats"]["text_013"]}</span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_about_Stats"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_about_Stats"]["text_015"]}</p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="mx-auto inline-flex rounded-2xl p-4 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={32}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-5xl font-extrabold"
                  style={{ color: "var(--ds-systems)" }}
                >
                  {item.number}
                </h3>

                <h4
                  className="mt-3 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {item.title}
                </h4>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {siteCopy["components_about_Stats"]["list_001"].map((item) => (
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
          {siteCopy["components_about_Stats"]["text_016"]}</div>
      </Container>
    </section>
  );
}