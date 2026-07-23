import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Cloud,
  Laptop,
  Palette,
  Smartphone,
} from "lucide-react";
import Container from "@/components/layout/Container";

const services = [
  {
    title: "Web Development",
    description:
      "Modern, scalable websites and web applications built for performance.",
    icon: Laptop,
  },
  {
    title: "Mobile Apps",
    description:
      "Native and cross-platform apps delivering seamless user experiences.",
    icon: Smartphone,
  },
  {
    title: "AI Solutions",
    description:
      "Custom AI integrations, automation, and intelligent business solutions.",
    icon: BrainCircuit,
  },
  {
    title: "Cloud & DevOps",
    description:
      "Cloud infrastructure, deployment pipelines, and scalable architecture.",
    icon: Cloud,
  },
  {
    title: "UI/UX Design",
    description:
      "Intuitive interfaces focused on usability, accessibility, and conversion.",
    icon: Palette,
  },
  {
    title: "Enterprise Software",
    description:
      "Tailored software that streamlines operations and drives business growth.",
    icon: Laptop,
  },
];

export default function Services() {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            Our Services
          </span>

          <h2
            className="mt-4 text-3xl font-bold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Software Solutions Built Around Your Business
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            From concept to deployment, we deliver modern software solutions
            that help businesses innovate, automate, and scale with confidence.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-gray-200 bg-white p-p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-xl p-3 transition-colors"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon size={28} style={{ color: "var(--ds-systems)" }} />
                </div>

                <h3
                  className="mt-6 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {service.description}
                </p>

                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-2 font-semibold transition group-hover:gap-3"
                  style={{ color: "var(--ds-systems)" }}
                >
                  Learn More
                  <ArrowRight size={18} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center sm:mt-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-6 py-3 font-semibold transition hover:border-[var(--ds-systems)] hover:text-[var(--ds-systems)]"
          >
            View All Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
