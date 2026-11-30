import Container from "@/components/layout/Container";
import FeatureCard from "@/components/ui/FeatureCard";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  Rocket,
  Laptop,
  Users,
  Globe,
  BookOpen,
  Award,
} from "lucide-react";
import { siteCopy } from "@/data/content/careers";


const items = [
  {
    title: siteCopy["components_careers_WhyJoin"]["property_title_001"],
    icon: Rocket,
    description:
      siteCopy["components_careers_WhyJoin"]["property_description_002"],
  },
  {
    title: siteCopy["components_careers_WhyJoin"]["property_title_003"],
    icon: Laptop,
    description:
      siteCopy["components_careers_WhyJoin"]["property_description_004"],
  },
  {
    title: siteCopy["components_careers_WhyJoin"]["property_title_005"],
    icon: Users,
    description:
      siteCopy["components_careers_WhyJoin"]["property_description_006"],
  },
  {
    title: siteCopy["components_careers_WhyJoin"]["property_title_007"],
    icon: Globe,
    description:
      siteCopy["components_careers_WhyJoin"]["property_description_008"],
  },
  {
    title: siteCopy["components_careers_WhyJoin"]["property_title_009"],
    icon: BookOpen,
    description:
      siteCopy["components_careers_WhyJoin"]["property_description_010"],
  },
  {
    title: siteCopy["components_careers_WhyJoin"]["property_title_011"],
    icon: Award,
    description:
      siteCopy["components_careers_WhyJoin"]["property_description_012"],
  },
];

const stats = [
  { value: siteCopy["components_careers_WhyJoin"]["property_value_013"], label: siteCopy["components_careers_WhyJoin"]["property_label_014"] },
  { value: siteCopy["components_careers_WhyJoin"]["property_value_015"], label: siteCopy["components_careers_WhyJoin"]["property_label_016"] },
  { value: siteCopy["components_careers_WhyJoin"]["property_value_017"], label: siteCopy["components_careers_WhyJoin"]["property_label_018"] },
  { value: siteCopy["components_careers_WhyJoin"]["property_value_019"], label: siteCopy["components_careers_WhyJoin"]["property_label_020"] },
];

export default function WhyJoin() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="why-join-heading"
    >
      <Container>
        <SectionHeading
          id="why-join-heading"
          eyebrow={siteCopy["components_careers_WhyJoin"]["attribute_001"]}
          title={siteCopy["components_careers_WhyJoin"]["attribute_021"]}
          description={siteCopy["components_careers_WhyJoin"]["attribute_002"]}
        />

        {/* Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <FeatureCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
              iconSize={28}
              compact
              fixedIconFrame
            />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid gap-6 rounded-3xl bg-white p-8 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                {stat.value}
              </h3>

              <p
                className="mt-2 font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_careers_WhyJoin"]["text_022"]}</div>
      </Container>
    </section>
  );
}