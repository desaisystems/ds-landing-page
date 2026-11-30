"use client";
import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import {
  Mail,
  Phone,
  MapPin,
  Clock3,
  MessageCircleMore,
  Globe,
} from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteCopy } from "@/data/content/contact";


const contactDetails = [
  {
    title: siteCopy["components_contact_ContactInfo"]["property_title_001"],
    value: siteCopy["components_contact_ContactInfo"]["property_value_002"],
    href: "mailto:hello@desaisystems.com",
    description: siteCopy["components_contact_ContactInfo"]["property_description_003"],
    icon: Mail,
  },
  {
    title: siteCopy["components_contact_ContactInfo"]["property_title_004"],
    value: siteCopy["components_contact_ContactInfo"]["property_value_005"],
    href: "tel:+918160026509",
    description: siteCopy["components_contact_ContactInfo"]["property_description_006"],
    icon: Phone,
  },
  {
    title: siteCopy["components_contact_ContactInfo"]["property_title_007"],
    value: siteCopy["components_contact_ContactInfo"]["property_value_008"],
    href: "/contact",
    description: siteCopy["components_contact_ContactInfo"]["property_description_009"],
    icon: MapPin,
  },
  {
    title: siteCopy["components_contact_ContactInfo"]["property_title_010"],
    value: siteCopy["components_contact_ContactInfo"]["property_value_011"],
    href: "/contact",
    description: siteCopy["components_contact_ContactInfo"]["property_description_012"],
    icon: Clock3,
  },
];

export default function ContactInfo() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="contact-info-heading"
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
            {siteCopy["components_contact_ContactInfo"]["text_013"]}</span>

          <h2
            id="contact-info-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_contact_ContactInfo"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_contact_ContactInfo"]["text_015"]}</p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4 transition-all duration-300 group-hover:bg-[var(--ds-action)]"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={30}
                    className="transition-colors duration-300 group-hover:text-white"
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {item.title}
                </h3>

                <p className="mt-3 break-words text-lg font-semibold text-gray-800">
                  {item.value}
                </p>

                <p className="mt-3 leading-7 text-gray-600">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Additional Contact Card */}
        <div
          className="mt-12 rounded-3xl p-8 text-white lg:p-10"
          style={{ backgroundColor: "var(--ds-panel)" }}
        >
          <div className="grid gap-10 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <MessageCircleMore size={28} />
                <h3 className="text-2xl font-bold">
                  {siteCopy["components_contact_ContactInfo"]["text_016"]}</h3>
              </div>

              <p className="mt-5 leading-8 text-blue-100">
                {siteCopy["components_contact_ContactInfo"]["text_017"]}</p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Globe size={20} />
                <span>{siteCopy["components_contact_ContactInfo"]["text_018"]}</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={20} />
                <span>{siteCopy["components_contact_ContactInfo"]["text_019"]}</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={20} />
                <span>{siteCopy["components_contact_ContactInfo"]["text_020"]}</span>
              </div>
            </div>

            <div className="flex items-center justify-start lg:justify-end">
              <Button
                type="button"
                variant="light"
                onClick={() => {
                  document.getElementById("contact-form")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
              >
                {siteCopy["components_contact_ContactInfo"]["text_021"]}<ArrowRight size={18} />
              </Button>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_contact_ContactInfo"]["text_022"]}</div>
      </Container>
    </section>
  );
}
