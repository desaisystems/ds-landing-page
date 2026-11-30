import Container from "@/components/layout/Container";
import FeatureCard from "@/components/ui/FeatureCard";
import {
  Users,
  GraduationCap,
  Lightbulb,
  Laptop,
  HeartHandshake,
  Rocket,
} from "lucide-react";
import { siteCopy } from "@/data/content/careers";


const values = [
  {
    icon: Users,
    title: siteCopy["components_careers_LifeAtDesai"]["property_title_001"],
    description:
      siteCopy["components_careers_LifeAtDesai"]["property_description_002"],
  },
  {
    icon: Laptop,
    title: siteCopy["components_careers_LifeAtDesai"]["property_title_003"],
    description:
      siteCopy["components_careers_LifeAtDesai"]["property_description_004"],
  },
  {
    icon: GraduationCap,
    title: siteCopy["components_careers_LifeAtDesai"]["property_title_005"],
    description:
      siteCopy["components_careers_LifeAtDesai"]["property_description_006"],
  },
  {
    icon: Lightbulb,
    title: siteCopy["components_careers_LifeAtDesai"]["property_title_007"],
    description:
      siteCopy["components_careers_LifeAtDesai"]["property_description_008"],
  },
  {
    icon: HeartHandshake,
    title: siteCopy["components_careers_LifeAtDesai"]["property_title_009"],
    description:
      siteCopy["components_careers_LifeAtDesai"]["property_description_010"],
  },
  {
    icon: Rocket,
    title: siteCopy["components_careers_LifeAtDesai"]["property_title_011"],
    description:
      siteCopy["components_careers_LifeAtDesai"]["property_description_012"],
  },
];

export default function LifeAtDesai() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="life-heading"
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
            {siteCopy["components_careers_LifeAtDesai"]["text_013"]}</span>

          <h2
            id="life-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_careers_LifeAtDesai"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_careers_LifeAtDesai"]["text_015"]}<strong>{siteCopy["components_careers_LifeAtDesai"]["text_016"]}</strong>{siteCopy["components_careers_LifeAtDesai"]["text_017"]}</p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {values.map((item) => (
            <FeatureCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
              iconSize={28}
              iconStyle="color"
              compact
              fixedIconFrame
            />
          ))}
        </div>

        {/* Bottom Highlight */}
        <div
          className="mt-16 rounded-3xl px-8 py-10 text-center text-white"
          style={{ backgroundColor: "var(--ds-panel)" }}
        >
          <h3 className="text-2xl font-bold">
            {siteCopy["components_careers_LifeAtDesai"]["text_018"]}</h3>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-blue-100">
            {siteCopy["components_careers_LifeAtDesai"]["text_019"]}</p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_careers_LifeAtDesai"]["text_020"]}</div>
      </Container>
    </section>
  );
}