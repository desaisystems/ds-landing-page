import Link from "next/link";
import Container from "@/components/layout/Container";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const benefits = [
  "Free Project Consultation",
  "Custom Software Solutions",
  "Transparent Pricing",
  "Long-Term Support",
];

export default function CTA() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="cta-heading"
    >
      <Container>
        <div
          className="overflow-hidden rounded-3xl px-8 py-12 text-center shadow-xl sm:px-12 lg:px-16 lg:py-16"
          style={{
            background:
              "linear-gradient(135deg, var(--ds-systems) 0%, #0b5ed7 100%)",
          }}
        >
          <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
            Let's Build Something Amazing
          </span>

          <h2
            id="cta-heading"
            className="mx-auto mt-5 max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            Ready to Transform Your Business with Custom Software?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
            Whether you need a business website, mobile application, enterprise
            software, SaaS platform, AI-powered solution, or cloud application,
            Desai Systems is ready to turn your ideas into secure, scalable, and
            future-ready digital products.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 font-semibold transition hover:scale-105"
              style={{ color: "var(--ds-systems)" }}
            >
              Get a Free Quote
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Our Services
            </Link>
          </div>

          {/* Trust Points */}
          <ul className="mt-10 grid grid-cols-2 gap-4 text-left lg:grid-cols-4">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center justify-center gap-2 text-sm font-medium text-white sm:text-base"
              >
                <CheckCircle2 size={18} />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sr-only">
          Contact Desai Systems for custom software development, web
          development, mobile application development, AI software, SaaS
          development, enterprise software development, cloud applications,
          business automation, ERP, CRM, UI/UX design, software consulting, and
          digital transformation services.
        </div>
      </Container>
    </section>
  );
}