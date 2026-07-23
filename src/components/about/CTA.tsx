import Link from "next/link";
import Container from "@/components/layout/Container";
import { ArrowRight, Rocket } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <div
          className="relative overflow-hidden rounded-3xl px-8 py-14 text-center text-white shadow-2xl sm:px-12 lg:px-16 lg:py-20"
          style={{ backgroundColor: "var(--ds-systems)" }}
        >
          {/* Background Decorations */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          </div>

          <div className="relative z-10">
            <div className="mx-auto inline-flex rounded-full bg-white/15 p-4">
              <Rocket size={36} />
            </div>

            <h2 className="mt-8 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Let's Build the Future Together
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
              Whether you're launching a startup, scaling an enterprise, or
              looking for a trusted technology partner, Desai Systems is ready
              to transform your ideas into powerful digital solutions.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold transition hover:bg-gray-100"
                style={{ color: "var(--ds-systems)" }}
              >
                Start Your Project
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/careers"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Join Our Team
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {[
                "Custom Software",
                "Web Development",
                "Mobile Apps",
                "AI Solutions",
                "Cloud Services",
                "Enterprise Software",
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
          Partner with Desai Systems for custom software development, web
          development, mobile app development, AI solutions, cloud services,
          SaaS development, enterprise software, UI/UX design, DevOps,
          consulting, and digital transformation services.
        </div>
      </Container>
    </section>
  );
}