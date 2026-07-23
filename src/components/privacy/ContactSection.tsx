import Link from "next/link";
import Container from "@/components/layout/Container";
import {
  Mail,
  Phone,
  Globe,
  MapPin,
  ArrowRight,
} from "lucide-react";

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
            Contact Us
          </span>

          <h2
            id="privacy-contact-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Questions About Your Privacy?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            If you have any questions regarding this Privacy Policy, your
            personal information, or wish to exercise your privacy rights,
            please contact our team. We will respond as quickly as possible.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <h3
              className="text-2xl font-bold"
              style={{ color: "var(--ds-desai)" }}
            >
              Contact Information
            </h3>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <Mail
                  className="mt-1"
                  size={22}
                  style={{ color: "var(--ds-systems)" }}
                />
                <div>
                  <p className="font-semibold">Email</p>
                  <Link
                    href="mailto:hello@desaisystems.com"
                    className="text-gray-600 hover:text-[var(--ds-systems)]"
                  >
                    hello@desaisystems.com
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  className="mt-1"
                  size={22}
                  style={{ color: "var(--ds-systems)" }}
                />
                <div>
                  <p className="font-semibold">Phone</p>
                  <Link
                    href="tel:+918160026509"
                    className="text-gray-600 hover:text-[var(--ds-systems)]"
                  >
                    +91 81600 26509
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin
                  className="mt-1"
                  size={22}
                  style={{ color: "var(--ds-systems)" }}
                />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-gray-600">
                    India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Globe
                  className="mt-1"
                  size={22}
                  style={{ color: "var(--ds-systems)" }}
                />
                <div>
                  <p className="font-semibold">Website</p>
                  <Link
                    href="/"
                    className="text-gray-600 hover:text-[var(--ds-systems)]"
                  >
                    https://desaisystems.com
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div
            className="rounded-3xl p-8 text-white shadow-xl"
            style={{ backgroundColor: "var(--ds-systems)" }}
          >
            <h3 className="text-3xl font-bold">
              Need Further Assistance?
            </h3>

            <p className="mt-6 text-lg leading-8 text-blue-100">
              Our team is committed to protecting your privacy and ensuring
              complete transparency in how we collect, process, and safeguard
              your information.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold transition hover:bg-gray-100"
              style={{ color: "var(--ds-systems)" }}
            >
              Contact Our Team
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="sr-only">
          Contact Desai Systems regarding privacy policy, GDPR, data protection,
          cookies, personal information, software development services, web
          development, mobile application development, AI solutions, cloud
          services, and enterprise software consulting.
        </div>
      </Container>
    </section>
  );
}