import Container from "@/components/layout/Container";
import {
  Atom,
  Triangle,
  Smartphone,
  Server,
  Database,
  Cloud,
  Bot,
  Boxes,
  Cpu,
  Code2,
  Workflow,
  ShieldCheck,
} from "lucide-react";
import { siteCopy } from "@/data/content/about";


const technologies = [
  {
    name: siteCopy["components_about_Technologies"]["property_name_001"],
    description: siteCopy["components_about_Technologies"]["property_description_002"],
    icon: Atom,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_003"],
    description: siteCopy["components_about_Technologies"]["property_description_004"],
    icon: Triangle,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_005"],
    description: siteCopy["components_about_Technologies"]["property_description_006"],
    icon: Smartphone,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_007"],
    description: siteCopy["components_about_Technologies"]["property_description_008"],
    icon: Server,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_009"],
    description: siteCopy["components_about_Technologies"]["property_description_010"],
    icon: Database,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_011"],
    description: siteCopy["components_about_Technologies"]["property_description_012"],
    icon: Database,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_013"],
    description: siteCopy["components_about_Technologies"]["property_description_014"],
    icon: Cloud,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_015"],
    description: siteCopy["components_about_Technologies"]["property_description_016"],
    icon: Bot,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_017"],
    description: siteCopy["components_about_Technologies"]["property_description_018"],
    icon: Boxes,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_019"],
    description: siteCopy["components_about_Technologies"]["property_description_020"],
    icon: Code2,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_021"],
    description: siteCopy["components_about_Technologies"]["property_description_022"],
    icon: Workflow,
  },
  {
    name: siteCopy["components_about_Technologies"]["property_name_023"],
    description: siteCopy["components_about_Technologies"]["property_description_024"],
    icon: ShieldCheck,
  },
];

export default function Technologies() {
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
            {siteCopy["components_about_Technologies"]["text_025"]}</span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_about_Technologies"]["text_026"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_about_Technologies"]["text_027"]}</p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.name}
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
                  className="mt-6 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {tech.name}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {tech.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {siteCopy["components_about_Technologies"]["list_001"].map((item) => (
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
          {siteCopy["components_about_Technologies"]["text_028"]}</div>
      </Container>
    </section>
  );
}