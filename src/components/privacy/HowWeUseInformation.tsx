import Container from "@/components/layout/Container";
import {
  Settings,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Bell,
  FileCheck,
} from "lucide-react";
import { siteCopy } from "@/data/content/privacy";


const usage = [
  {
    title: siteCopy["components_privacy_HowWeUseInformation"]["property_title_001"],
    description:
      siteCopy["components_privacy_HowWeUseInformation"]["property_description_002"],
    icon: Settings,
  },
  {
    title: siteCopy["components_privacy_HowWeUseInformation"]["property_title_003"],
    description:
      siteCopy["components_privacy_HowWeUseInformation"]["property_description_004"],
    icon: MessageSquare,
  },
  {
    title: siteCopy["components_privacy_HowWeUseInformation"]["property_title_005"],
    description:
      siteCopy["components_privacy_HowWeUseInformation"]["property_description_006"],
    icon: TrendingUp,
  },
  {
    title: siteCopy["components_privacy_HowWeUseInformation"]["property_title_007"],
    description:
      siteCopy["components_privacy_HowWeUseInformation"]["property_description_008"],
    icon: ShieldCheck,
  },
  {
    title: siteCopy["components_privacy_HowWeUseInformation"]["property_title_009"],
    description:
      siteCopy["components_privacy_HowWeUseInformation"]["property_description_010"],
    icon: Bell,
  },
  {
    title: siteCopy["components_privacy_HowWeUseInformation"]["property_title_011"],
    description:
      siteCopy["components_privacy_HowWeUseInformation"]["property_description_012"],
    icon: FileCheck,
  },
];

export default function HowWeUseInformation() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="how-we-use-heading"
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
            {siteCopy["components_privacy_HowWeUseInformation"]["text_013"]}</span>

          <h2
            id="how-we-use-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_privacy_HowWeUseInformation"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_privacy_HowWeUseInformation"]["text_015"]}</p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {usage.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-lg"
              >
                <div
                  className="inline-flex rounded-2xl p-4"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={28}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-blue-100 bg-blue-50 p-8 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_privacy_HowWeUseInformation"]["text_016"]}</h3>

          <p className="mt-4 leading-8 text-gray-600">
            {siteCopy["components_privacy_HowWeUseInformation"]["text_017"]}</p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_privacy_HowWeUseInformation"]["text_018"]}</div>
      </Container>
    </section>
  );
}