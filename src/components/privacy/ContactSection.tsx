import Link from "next/link";
import Container from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import {
  Mail,
  Phone,
  Globe,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { siteCopy } from "@/data/content/privacy";


export default function ContactSection() {
  return (
    <section
      className="bg-blue-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="privacy-contact-heading"
    >
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            {siteCopy["components_privacy_ContactSection"]["text_001"]}</span>

          <h2
            id="privacy-contact-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_privacy_ContactSection"]["text_002"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_privacy_ContactSection"]["text_003"]}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <h3
              className="text-2xl font-bold"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_privacy_ContactSection"]["text_004"]}</h3>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <Mail
                  className="mt-1"
                  size={22}
                  style={{ color: "var(--ds-systems)" }}
                />
                <div>
                  <p className="font-semibold">{siteCopy["components_privacy_ContactSection"]["text_005"]}</p>
                  <Link
                    href="mailto:hello@desaisystems.com"
                    className="text-gray-600 hover:text-[var(--ds-systems)]"
                  >
                    {siteCopy["components_privacy_ContactSection"]["text_006"]}</Link>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  className="mt-1"
                  size={22}
                  style={{ color: "var(--ds-systems)" }}
                />
                <div>
                  <p className="font-semibold">{siteCopy["components_privacy_ContactSection"]["text_007"]}</p>
                  <Link
                    href="tel:+918160026509"
                    className="text-gray-600 hover:text-[var(--ds-systems)]"
                  >
                    {siteCopy["components_privacy_ContactSection"]["text_008"]}</Link>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin
                  className="mt-1"
                  size={22}
                  style={{ color: "var(--ds-systems)" }}
                />
                <div>
                  <p className="font-semibold">{siteCopy["components_privacy_ContactSection"]["text_009"]}</p>
                  <p className="text-gray-600">
                    {siteCopy["components_privacy_ContactSection"]["text_010"]}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Globe
                  className="mt-1"
                  size={22}
                  style={{ color: "var(--ds-systems)" }}
                />
                <div>
                  <p className="font-semibold">{siteCopy["components_privacy_ContactSection"]["text_011"]}</p>
                  <Link
                    href="/"
                    className="text-gray-600 hover:text-[var(--ds-systems)]"
                  >
                    {siteCopy["components_privacy_ContactSection"]["text_012"]}</Link>
                </div>
              </div>
            </div>
          </div>

          <div
            className="rounded-3xl p-8 text-white shadow-xl"
            style={{ backgroundColor: "var(--ds-panel)" }}
          >
            <h3 className="text-3xl font-bold">
              {siteCopy["components_privacy_ContactSection"]["text_013"]}</h3>

            <p className="mt-6 text-lg leading-8 text-blue-100">
              {siteCopy["components_privacy_ContactSection"]["text_014"]}</p>

            <ButtonLink
              href="/contact"
              variant="light"
              size="sm"
              className="mt-10"
            >
              {siteCopy["components_privacy_ContactSection"]["text_015"]}<ArrowRight size={18} />
            </ButtonLink>
          </div>
        </div>

        <div className="sr-only">
          {siteCopy["components_privacy_ContactSection"]["text_016"]}</div>
      </Container>
    </section>
  );
}