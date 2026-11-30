import Container from "@/components/layout/Container";
import FeatureCard from "@/components/ui/FeatureCard";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  BadgeCheck,
  Code2,
  Cpu,
  Layers3,
  ShieldCheck,
  Users,
} from "lucide-react";
import { siteCopy } from "@/data/content/about";


const features = [
  {
    title: siteCopy["components_about_WhyChooseUs"]["property_title_001"],
    description:
      siteCopy["components_about_WhyChooseUs"]["property_description_002"],
    icon: Users,
  },
  {
    title: siteCopy["components_about_WhyChooseUs"]["property_title_003"],
    description:
      siteCopy["components_about_WhyChooseUs"]["property_description_004"],
    icon: Cpu,
  },
  {
    title: siteCopy["components_about_WhyChooseUs"]["property_title_005"],
    description:
      siteCopy["components_about_WhyChooseUs"]["property_description_006"],
    icon: Code2,
  },
  {
    title: siteCopy["components_about_WhyChooseUs"]["property_title_007"],
    description:
      siteCopy["components_about_WhyChooseUs"]["property_description_008"],
    icon: Layers3,
  },
  {
    title: siteCopy["components_about_WhyChooseUs"]["property_title_009"],
    description:
      siteCopy["components_about_WhyChooseUs"]["property_description_010"],
    icon: ShieldCheck,
  },
  {
    title: siteCopy["components_about_WhyChooseUs"]["property_title_011"],
    description:
      siteCopy["components_about_WhyChooseUs"]["property_description_012"],
    icon: BadgeCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={siteCopy["components_about_WhyChooseUs"]["attribute_001"]}
          title={siteCopy["components_about_WhyChooseUs"]["attribute_013"]}
          description={siteCopy["components_about_WhyChooseUs"]["attribute_002"]}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {siteCopy["components_about_WhyChooseUs"]["list_003"].map((item) => (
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
          {siteCopy["components_about_WhyChooseUs"]["text_014"]}</div>
      </Container>
    </section>
  );
}