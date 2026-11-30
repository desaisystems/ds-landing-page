import Container from "@/components/layout/Container";
import FeatureCard from "@/components/ui/FeatureCard";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  Code2,
  Globe,
  Smartphone,
  Brain,
  Cloud,
  Palette,
} from "lucide-react";
import { siteCopy } from "@/data/content/contact";


const services = [
  {
    title: siteCopy["components_contact_Services"]["property_title_001"],
    description:
      siteCopy["components_contact_Services"]["property_description_002"],
    icon: Code2,
  },
  {
    title: siteCopy["components_contact_Services"]["property_title_003"],
    description:
      siteCopy["components_contact_Services"]["property_description_004"],
    icon: Globe,
  },
  {
    title: siteCopy["components_contact_Services"]["property_title_005"],
    description:
      siteCopy["components_contact_Services"]["property_description_006"],
    icon: Smartphone,
  },
  {
    title: siteCopy["components_contact_Services"]["property_title_007"],
    description:
      siteCopy["components_contact_Services"]["property_description_008"],
    icon: Brain,
  },
  {
    title: siteCopy["components_contact_Services"]["property_title_009"],
    description:
      siteCopy["components_contact_Services"]["property_description_010"],
    icon: Cloud,
  },
  {
    title: siteCopy["components_contact_Services"]["property_title_011"],
    description:
      siteCopy["components_contact_Services"]["property_description_012"],
    icon: Palette,
  },
];

export default function Services() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="services-heading"
    >
      <Container>
        <SectionHeading
          id="services-heading"
          eyebrow={siteCopy["components_contact_Services"]["attribute_001"]}
          title={siteCopy["components_contact_Services"]["attribute_013"]}
          description={siteCopy["components_contact_Services"]["attribute_002"]}
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <FeatureCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
              iconSize={32}
              iconStyle="fill"
            />
          ))}
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_contact_Services"]["text_014"]}</div>
      </Container>
    </section>
  );
}