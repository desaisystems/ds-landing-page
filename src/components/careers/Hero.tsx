"use client";

import Link from "next/link";
import Container from "@/components/layout/Container";
import { ArrowRight, BriefcaseBusiness, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollToJobs = () => {
    document
      .getElementById("open-positions")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="careers-heading"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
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
            Careers at Desai Systems
          </span>

          <h1
            id="careers-heading"
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Build Innovative
            <span
              className="block"
              style={{ color: "var(--ds-systems)" }}
            >
              Software That Shapes Tomorrow
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl">
            Looking for exciting <strong>software developer jobs</strong>,
            <strong> web development careers</strong>,
            <strong> mobile app developer roles</strong>,
            <strong> AI engineer opportunities</strong>, or
            <strong> UI/UX design careers</strong>? Join Desai Systems and work
            on custom software development, SaaS platforms, enterprise
            applications, cloud solutions, AI-powered products, and digital
            transformation projects for businesses across the globe.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {[
              "Innovative Projects",
              "Learning & Growth",
              "Latest Technologies",
              "Friendly Work Culture",
              "Career Development",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-gray-700"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={scrollToJobs}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:opacity-95"
              style={{ backgroundColor: "var(--ds-systems)" }}
            >
              <BriefcaseBusiness size={20} />
              View Open Positions
            </button>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-8 py-4 font-semibold text-gray-700 transition duration-300 hover:border-[var(--ds-systems)] hover:text-[var(--ds-systems)]"
            >
              Contact HR
              <ArrowRight size={18} />
            </Link>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-sm leading-7 text-gray-500">
            We are hiring passionate software engineers, full-stack developers,
            frontend developers, backend developers, Flutter developers,
            UI/UX designers, DevOps engineers, QA engineers, AI engineers, and
            technology enthusiasts who want to create world-class digital
            products.
          </p>
        </div>
      </Container>
    </section>
  );
}