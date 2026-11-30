import Container from "@/components/layout/Container";
import FeatureCard from "@/components/ui/FeatureCard";
import {
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Rocket,
  Users,
  Target,
} from "lucide-react";
import { siteCopy } from "@/data/content/about";


const values = [
  {
    title: siteCopy["components_about_Values"]["property_title_001"],
    description:
      siteCopy["components_about_Values"]["property_description_002"],
    icon: Lightbulb,
  },
  {
    title: siteCopy["components_about_Values"]["property_title_003"],
    description:
      siteCopy["components_about_Values"]["property_description_004"],
    icon: ShieldCheck,
  },
  {
    title: siteCopy["components_about_Values"]["property_title_005"],
    description:
      siteCopy["components_about_Values"]["property_description_006"],
    icon: Target,
  },
  {
    title: siteCopy["components_about_Values"]["property_title_007"],
    description:
      siteCopy["components_about_Values"]["property_description_008"],
    icon: Users,
  },
  {
    title: siteCopy["components_about_Values"]["property_title_009"],
    description:
      siteCopy["components_about_Values"]["property_description_010"],
    icon: Rocket,
  },
  {
    title: siteCopy["components_about_Values"]["property_title_011"],
    description:
      siteCopy["components_about_Values"]["property_description_012"],
    icon: HeartHandshake,
  },
];

export default function Values() {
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
            {siteCopy["components_about_Values"]["text_013"]}</span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_about_Values"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_about_Values"]["text_015"]}</p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <FeatureCard
              key={value.title}
              title={value.title}
              description={value.description}
              icon={value.icon}
            />
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-blue-100 bg-blue-50 p-10 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_about_Values"]["text_016"]}</h3>

          <p className="mx-auto mt-5 max-w-4xl text-lg leading-8 text-gray-600">
            {siteCopy["components_about_Values"]["text_017"]}</p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {siteCopy["components_about_Values"]["list_001"].map((item) => (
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
          {siteCopy["components_about_Values"]["text_018"]}</div>
      </Container>
    </section>
  );
}