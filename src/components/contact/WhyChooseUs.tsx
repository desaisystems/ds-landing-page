import Container from "@/components/layout/Container";
import {
  Award,
  Clock3,
  ShieldCheck,
  Users,
  Code2,
  Headset,
} from "lucide-react";

const reasons = [
  {
    title: "Experienced Team",
    description:
      "Our developers, designers, and engineers build scalable software solutions using modern technologies and industry best practices.",
    icon: Code2,
  },
  {
    title: "Custom Solutions",
    description:
      "Every project is tailored to your business goals instead of relying on one-size-fits-all software.",
    icon: Award,
  },
  {
    title: "Transparent Communication",
    description:
      "Stay updated throughout development with regular meetings, progress reports, and clear project milestones.",
    icon: Users,
  },
  {
    title: "On-Time Delivery",
    description:
      "We follow agile development to deliver high-quality software on schedule without compromising quality.",
    icon: Clock3,
  },
  {
    title: "Secure & Reliable",
    description:
      "Security, performance, scalability, and maintainability are built into every application we develop.",
    icon: ShieldCheck,
  },
  {
    title: "Long-Term Support",
    description:
      "Our partnership doesn't end after launch. We provide maintenance, updates, optimization, and technical support.",
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="why-us-heading"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            Why Choose Desai Systems
          </span>

          <h2
            id="why-us-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Your Trusted Software Development Partner
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            We combine technical expertise, innovative thinking, and business
            understanding to deliver software that drives measurable results.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4 transition-all duration-300 group-hover:bg-[var(--ds-systems)]"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={32}
                    className="transition-colors duration-300 group-hover:text-white"
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="mt-16 rounded-3xl bg-white p-8 shadow-sm lg:p-12">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                100%
              </h3>
              <p className="mt-2 text-gray-600">Client-Focused Solutions</p>
            </div>

            <div>
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                Modern
              </h3>
              <p className="mt-2 text-gray-600">Technology Stack</p>
            </div>

            <div>
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                Agile
              </h3>
              <p className="mt-2 text-gray-600">Development Process</p>
            </div>

            <div>
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                24/7
              </h3>
              <p className="mt-2 text-gray-600">Project Support</p>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems is a trusted software development company specializing
          in custom software development, web development, mobile application
          development, AI solutions, cloud applications, enterprise software,
          SaaS platforms, UI/UX design, DevOps, and software consulting
          services.
        </div>
      </Container>
    </section>
  );
}