import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Cloud,
  Laptop,
  Palette,
  Smartphone,
} from "lucide-react";
import Container from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { siteCopy } from "@/data/content/home";


const services = [
  {
    title: siteCopy["components_sections_Services"]["property_title_001"],
    description:
      siteCopy["components_sections_Services"]["property_description_002"],
    icon: Laptop,
  },
  {
    title: siteCopy["components_sections_Services"]["property_title_003"],
    description:
      siteCopy["components_sections_Services"]["property_description_004"],
    icon: Smartphone,
  },
  {
    title: siteCopy["components_sections_Services"]["property_title_005"],
    description:
      siteCopy["components_sections_Services"]["property_description_006"],
    icon: BrainCircuit,
  },
  {
    title: siteCopy["components_sections_Services"]["property_title_007"],
    description:
      siteCopy["components_sections_Services"]["property_description_008"],
    icon: Cloud,
  },
  {
    title: siteCopy["components_sections_Services"]["property_title_009"],
    description:
      siteCopy["components_sections_Services"]["property_description_010"],
    icon: Palette,
  },
  {
    title: siteCopy["components_sections_Services"]["property_title_011"],
    description:
      siteCopy["components_sections_Services"]["property_description_012"],
    icon: Laptop,
  },
];

export default function Services() {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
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
            {siteCopy["components_sections_Services"]["text_013"]}</span>

          <h2
            className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_sections_Services"]["text_014"]}</h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            {siteCopy["components_sections_Services"]["text_015"]}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
<div
  key={service.title}
  className="
    group
    flex h-full flex-col
    rounded-2xl
    border border-gray-200
    bg-white
    p-6
    transition-all
    duration-300
    hover:border-[var(--ds-systems)]
    hover:shadow-xl
    sm:p-8
  "
>
  <div
    className="inline-flex w-fit rounded-xl p-3"
    style={{
      backgroundColor: "rgba(1,75,184,0.08)",
    }}
  >
    <Icon
      className="h-6 w-6 sm:h-7 sm:w-7"
      style={{ color: "var(--ds-systems)" }}
    />
  </div>

  <h3
    className="mt-5 text-xl font-bold sm:text-2xl"
    style={{ color: "var(--ds-desai)" }}
  >
    {service.title}
  </h3>

  <p className="mt-3 flex-1 text-sm leading-7 text-gray-600 sm:text-base">
    {service.description}
  </p>

  <Link
    href="/services"
    className="mt-6 inline-flex items-center gap-2 font-semibold transition-all duration-300 group-hover:gap-3"
    style={{ color: "var(--ds-systems)" }}
  >
    {siteCopy["components_sections_Services"]["text_016"]}<ArrowRight className="h-4 w-4" />
  </Link>
</div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center sm:mt-16">
          <ButtonLink
            href="/services"
            variant="outline"
            size="sm"
          >
            {siteCopy["components_sections_Services"]["text_017"]}<ArrowRight size={18} />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
