import Container from "@/components/layout/Container";
import FeatureCard from "@/components/ui/FeatureCard";
import {
  Award,
  Clock3,
  ShieldCheck,
  Users,
  Code2,
  Headset,
} from "lucide-react";
import { siteCopy } from "@/data/content/contact";


const reasons = [
  {
    title: siteCopy["components_contact_WhyChooseUs"]["property_title_001"],
    description:
      siteCopy["components_contact_WhyChooseUs"]["property_description_002"],
    icon: Code2,
  },
  {
    title: siteCopy["components_contact_WhyChooseUs"]["property_title_003"],
    description:
      siteCopy["components_contact_WhyChooseUs"]["property_description_004"],
    icon: Award,
  },
  {
    title: siteCopy["components_contact_WhyChooseUs"]["property_title_005"],
    description:
      siteCopy["components_contact_WhyChooseUs"]["property_description_006"],
    icon: Users,
  },
  {
    title: siteCopy["components_contact_WhyChooseUs"]["property_title_007"],
    description:
      siteCopy["components_contact_WhyChooseUs"]["property_description_008"],
    icon: Clock3,
  },
  {
    title: siteCopy["components_contact_WhyChooseUs"]["property_title_009"],
    description:
      siteCopy["components_contact_WhyChooseUs"]["property_description_010"],
    icon: ShieldCheck,
  },
  {
    title: siteCopy["components_contact_WhyChooseUs"]["property_title_011"],
    description:
      siteCopy["components_contact_WhyChooseUs"]["property_description_012"],
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="why-us-heading"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            {siteCopy["components_contact_WhyChooseUs"]["text_013"]}</span>

          <h2
            id="why-us-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_contact_WhyChooseUs"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_contact_WhyChooseUs"]["text_015"]}</p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => (
            <FeatureCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
              iconSize={32}
              iconStyle="fill"
            />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 rounded-3xl bg-white p-8 shadow-sm lg:p-12">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                {siteCopy["components_contact_WhyChooseUs"]["text_016"]}</h3>
              <p className="mt-2 text-gray-600">{siteCopy["components_contact_WhyChooseUs"]["text_017"]}</p>
            </div>

            <div>
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                {siteCopy["components_contact_WhyChooseUs"]["text_018"]}</h3>
              <p className="mt-2 text-gray-600">{siteCopy["components_contact_WhyChooseUs"]["text_019"]}</p>
            </div>

            <div>
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                {siteCopy["components_contact_WhyChooseUs"]["text_020"]}</h3>
              <p className="mt-2 text-gray-600">{siteCopy["components_contact_WhyChooseUs"]["text_021"]}</p>
            </div>

            <div>
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                {siteCopy["components_contact_WhyChooseUs"]["text_022"]}</h3>
              <p className="mt-2 text-gray-600">{siteCopy["components_contact_WhyChooseUs"]["text_023"]}</p>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_contact_WhyChooseUs"]["text_024"]}</div>
      </Container>
    </section>
  );
}