import Link from "next/link";
import Container from "@/components/layout/Container";
import { ArrowRight, Building2, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="about-heading"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-50 opacity-70 blur-3xl" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-5xl text-center">
          {/* Badge */}
          <span
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            <Sparkles size={16} />
            About Desai Systems
          </span>

          {/* Heading */}
          <h1
            id="about-heading"
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Building Innovative
            <span
              className="block"
              style={{ color: "var(--ds-systems)" }}
            >
              Software for Modern Businesses
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-4xl text-lg leading-8 text-gray-600 sm:text-xl">
            <strong>Desai Systems</strong> is a custom software development
            company specializing in{" "}
            <strong>web development</strong>,{" "}
            <strong>mobile application development</strong>,{" "}
            <strong>AI-powered solutions</strong>,{" "}
            <strong>SaaS platforms</strong>,{" "}
            <strong>enterprise software</strong>, cloud applications, and
            digital transformation. We partner with startups, SMEs, and
            enterprises worldwide to create scalable, secure, and
            high-performance digital products.
          </p>

          {/* Highlights */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {[
              "Custom Software",
              "Web Applications",
              "Mobile Apps",
              "AI Solutions",
              "Cloud Services",
              "Enterprise Software",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-gray-700"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:opacity-95"
              style={{ backgroundColor: "var(--ds-systems)" }}
            >
              <Building2 size={20} />
              Explore Our Services
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-8 py-4 font-semibold text-gray-700 transition duration-300 hover:border-[var(--ds-systems)] hover:text-[var(--ds-systems)]"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Bottom Text */}
          <p className="mx-auto mt-8 max-w-3xl text-sm leading-7 text-gray-500">
            We combine technology, creativity, and business strategy to build
            reliable software that helps organizations innovate, grow, and stay
            ahead in an ever-evolving digital world.
          </p>
        </div>
      </Container>
    </section>
  );
}