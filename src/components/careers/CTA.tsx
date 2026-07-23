"use client";

import Link from "next/link";
import Container from "@/components/layout/Container";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const scrollToJobs = () => {
    document
      .getElementById("open-positions")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <div
          className="rounded-3xl px-6 py-12 text-center text-white sm:px-10 lg:px-16 lg:py-16"
          style={{ backgroundColor: "var(--ds-systems)" }}
        >
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            Ready to Build Amazing Software?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            We're always looking for talented developers, designers, and
            problem-solvers who are passionate about creating impactful digital
            products.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[var(--ds-systems)] transition hover:bg-gray-100"
            >
              Send Your Resume
              <ArrowRight size={18} />
            </Link>

            <button
              type="button"
              onClick={scrollToJobs}
              className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Opportunities
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}