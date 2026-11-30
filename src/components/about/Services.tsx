import Container from "@/components/layout/Container";
import FeatureCard from "@/components/ui/FeatureCard";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  Globe,
  Smartphone,
  Brain,
  Database,
  Cloud,
  Palette,
} from "lucide-react";
import { siteCopy } from "@/data/content/about";


const services = [
  {
    title: siteCopy["components_about_Services"]["property_title_001"],
    description:
      siteCopy["components_about_Services"]["property_description_002"],
    icon: Globe,
  },
  {
    title: siteCopy["components_about_Services"]["property_title_003"],
    description:
      siteCopy["components_about_Services"]["property_description_004"],
    icon: Smartphone,
  },
  {
    title: siteCopy["components_about_Services"]["property_title_005"],
    description:
      siteCopy["components_about_Services"]["property_description_006"],
    icon: Brain,
  },
  {
    title: siteCopy["components_about_Services"]["property_title_007"],
    description:
      siteCopy["components_about_Services"]["property_description_008"],
    icon: Database,
  },
  {
    title: siteCopy["components_about_Services"]["property_title_009"],
    description:
      siteCopy["components_about_Services"]["property_description_010"],
    icon: Cloud,
  },
  {
    title: siteCopy["components_about_Services"]["property_title_011"],
    description:
      siteCopy["components_about_Services"]["property_description_012"],
    icon: Palette,
  },
];

export default function Services() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={siteCopy["components_about_Services"]["attribute_001"]}
          title={siteCopy["components_about_Services"]["attribute_013"]}
          description={siteCopy["components_about_Services"]["attribute_002"]}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <FeatureCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {siteCopy["components_about_Services"]["list_003"].map((item) => (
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
          {siteCopy["components_about_Services"]["text_014"]}</div>
      </Container>
    </section>
  );
}