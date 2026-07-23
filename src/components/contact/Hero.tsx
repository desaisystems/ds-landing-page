"use client";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="contact-heading"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-50 opacity-70 blur-3xl" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-5xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            <Sparkles size={16} />
            Contact Desai Systems
          </span>

          <h1
            id="contact-heading"
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Let's Build Your
            <span className="block" style={{ color: "var(--ds-systems)" }}>
              Next Digital Product
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl">
            Looking for a trusted <strong>software development company</strong>?
            Desai Systems specializes in{" "}
            <strong>custom software development</strong>,{" "}
            <strong>web development</strong>,{" "}
            <strong>mobile app development</strong>,{" "}
            <strong>AI solutions</strong>, SaaS platforms, cloud applications,
            UI/UX design, and enterprise software. Tell us about your project,
            and let's create something exceptional together.
          </p>

          {/* Highlights */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {[
              "Free Consultation",
              "Fast Response",
              "Custom Solutions",
              "Latest Technologies",
              "Worldwide Services",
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
            <button
              type="button"
              onClick={() => {
                document.getElementById("contact-form")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 font-semibold text-white transition hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: "var(--ds-systems)" }}
            >
              Start Your Project
              <ArrowRight size={18} />
            </button>

            <Link
              href="mailto:hello@desaisystems.com"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-8 py-4 font-semibold text-gray-700 transition duration-300 hover:border-[var(--ds-systems)] hover:text-[var(--ds-systems)]"
            >
              Email Us
              <ArrowRight size={18} />
            </Link>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-sm leading-7 text-gray-500">
            We work with startups, growing businesses, and enterprises to
            deliver scalable web applications, mobile apps, AI-powered
            solutions, SaaS platforms, cloud applications, and custom software
            tailored to business needs.
          </p>
        </div>
      </Container>
    </section>
  );
}
