import Link from "next/link";
import Container from "@/components/layout/Container";
import { ArrowRight, Scale } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <div
          className="relative overflow-hidden rounded-3xl px-8 py-14 text-center text-white shadow-xl sm:px-12 lg:px-16 lg:py-20"
          style={{ backgroundColor: "var(--ds-systems)" }}
        >
          {/* Background Decoration */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          </div>

          <div className="relative">
            <div className="mx-auto inline-flex rounded-full bg-white/15 p-4">
              <Scale size={34} />
            </div>

            <h2 className="mt-8 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Questions About Our Terms?
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
              If you have any questions regarding our Terms & Conditions,
              software development agreements, project delivery, billing,
              intellectual property, or legal policies, our team is here to
              help.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold transition hover:bg-gray-100"
                style={{ color: "var(--ds-systems)" }}
              >
                Contact Our Team
                <ArrowRight size={18} />
              </Link>

              <Link
                href="mailto:hello@desaisystems.com"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                hello@desaisystems.com
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {[
                "Transparent Agreements",
                "Secure Collaboration",
                "Professional Support",
                "Client-Focused Policies",
                "Trusted Technology Partner",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Contact Desai Systems regarding Terms and Conditions, software
          development agreements, web development services, mobile application
          development, AI solutions, cloud services, billing, legal enquiries,
          intellectual property, and project delivery.
        </div>
      </Container>
    </section>
  );
}