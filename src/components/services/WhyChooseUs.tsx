import Container from "@/components/layout/Container";
import {
  Award,
  Users,
  ShieldCheck,
  Zap,
  Clock3,
  Headset,
} from "lucide-react";
import { siteCopy } from "@/data/content/services";


const reasons = [
  {
    title: siteCopy["components_services_WhyChooseUs"]["property_title_001"],
    description:
      siteCopy["components_services_WhyChooseUs"]["property_description_002"],
    icon: Users,
  },
  {
    title: siteCopy["components_services_WhyChooseUs"]["property_title_003"],
    description:
      siteCopy["components_services_WhyChooseUs"]["property_description_004"],
    icon: Award,
  },
  {
    title: siteCopy["components_services_WhyChooseUs"]["property_title_005"],
    description:
      siteCopy["components_services_WhyChooseUs"]["property_description_006"],
    icon: ShieldCheck,
  },
  {
    title: siteCopy["components_services_WhyChooseUs"]["property_title_007"],
    description:
      siteCopy["components_services_WhyChooseUs"]["property_description_008"],
    icon: Zap,
  },
  {
    title: siteCopy["components_services_WhyChooseUs"]["property_title_009"],
    description:
      siteCopy["components_services_WhyChooseUs"]["property_description_010"],
    icon: Clock3,
  },
  {
    title: siteCopy["components_services_WhyChooseUs"]["property_title_011"],
    description:
      siteCopy["components_services_WhyChooseUs"]["property_description_012"],
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="why-choose-heading"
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
            {siteCopy["components_services_WhyChooseUs"]["text_013"]}</span>

          <h2
            id="why-choose-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_services_WhyChooseUs"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_services_WhyChooseUs"]["text_015"]}</p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.title}
                className="rounded-3xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-(--ds-systems) hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={30}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {reason.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 rounded-3xl border border-gray-200 bg-white p-8 lg:p-12">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                value: siteCopy["components_services_WhyChooseUs"]["property_value_016"],
                label: siteCopy["components_services_WhyChooseUs"]["property_label_017"],
              },
              {
                value: siteCopy["components_services_WhyChooseUs"]["property_value_018"],
                label: siteCopy["components_services_WhyChooseUs"]["property_label_019"],
              },
              {
                value: siteCopy["components_services_WhyChooseUs"]["property_value_020"],
                label: siteCopy["components_services_WhyChooseUs"]["property_label_021"],
              },
              {
                value: siteCopy["components_services_WhyChooseUs"]["property_value_022"],
                label: siteCopy["components_services_WhyChooseUs"]["property_label_023"],
              },
            ].map((item) => (
              <div key={item.label}>
                <h3
                  className="text-3xl font-extrabold lg:text-4xl"
                  style={{ color: "var(--ds-systems)" }}
                >
                  {item.value}
                </h3>

                <p className="mt-2 text-gray-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_services_WhyChooseUs"]["text_024"]}</div>
      </Container>
    </section>
  );
}