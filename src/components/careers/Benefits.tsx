import Container from "@/components/layout/Container";
import {
  Clock3,
  Laptop,
  Plane,
  GraduationCap,
  BadgeDollarSign,
  Code2,
  Users,
  HeartHandshake,
} from "lucide-react";
import { siteCopy } from "@/data/content/careers";


const benefits = [
  {
    title: siteCopy["components_careers_Benefits"]["property_title_001"],
    description:
      siteCopy["components_careers_Benefits"]["property_description_002"],
    icon: Clock3,
  },
  {
    title: siteCopy["components_careers_Benefits"]["property_title_003"],
    description:
      siteCopy["components_careers_Benefits"]["property_description_004"],
    icon: Laptop,
  },
  {
    title: siteCopy["components_careers_Benefits"]["property_title_005"],
    description:
      siteCopy["components_careers_Benefits"]["property_description_006"],
    icon: Plane,
  },
  {
    title: siteCopy["components_careers_Benefits"]["property_title_007"],
    description:
      siteCopy["components_careers_Benefits"]["property_description_008"],
    icon: GraduationCap,
  },
  {
    title: siteCopy["components_careers_Benefits"]["property_title_009"],
    description:
      siteCopy["components_careers_Benefits"]["property_description_010"],
    icon: BadgeDollarSign,
  },
  {
    title: siteCopy["components_careers_Benefits"]["property_title_011"],
    description:
      siteCopy["components_careers_Benefits"]["property_description_012"],
    icon: Code2,
  },
  {
    title: siteCopy["components_careers_Benefits"]["property_title_013"],
    description:
      siteCopy["components_careers_Benefits"]["property_description_014"],
    icon: Users,
  },
  {
    title: siteCopy["components_careers_Benefits"]["property_title_015"],
    description:
      siteCopy["components_careers_Benefits"]["property_description_016"],
    icon: HeartHandshake,
  },
];

export default function Benefits() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="benefits-heading"
    >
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
            {siteCopy["components_careers_Benefits"]["text_017"]}</span>

          <h2
            id="benefits-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_careers_Benefits"]["text_018"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_careers_Benefits"]["text_019"]}</p>
        </div>

        {/* Benefit Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                    color: "var(--ds-systems)",
                  }}
                >
                  <Icon size={28} />
                </div>

                <h3
                  className="mt-6 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {benefit.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Highlight */}
        <div
          className="mt-16 rounded-3xl px-8 py-10 text-center text-white"
          style={{ backgroundColor: "var(--ds-panel)" }}
        >
          <h3 className="text-2xl font-bold">
            {siteCopy["components_careers_Benefits"]["text_020"]}</h3>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-blue-100">
            {siteCopy["components_careers_Benefits"]["text_021"]}</p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_careers_Benefits"]["text_022"]}</div>
      </Container>
    </section>
  );
}