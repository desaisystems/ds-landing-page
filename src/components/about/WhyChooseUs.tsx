import Container from "@/components/layout/Container";
import {
  BadgeCheck,
  Code2,
  Cpu,
  Layers3,
  ShieldCheck,
  Users,
} from "lucide-react";

const features = [
  {
    title: "Experienced Development Team",
    description:
      "Our skilled software engineers build secure, scalable, and high-performance applications using modern technologies.",
    icon: Users,
  },
  {
    title: "Modern Technology Stack",
    description:
      "We leverage React, Next.js, Flutter, Node.js, AI, cloud platforms, and enterprise technologies to build future-ready software.",
    icon: Cpu,
  },
  {
    title: "Custom Software Solutions",
    description:
      "Every project is tailored to your business goals, ensuring maximum efficiency, flexibility, and long-term scalability.",
    icon: Code2,
  },
  {
    title: "End-to-End Development",
    description:
      "From discovery and UI/UX design to development, deployment, and maintenance, we handle the complete software lifecycle.",
    icon: Layers3,
  },
  {
    title: "Quality & Security",
    description:
      "Every solution undergoes rigorous testing and follows industry best practices for security, reliability, and performance.",
    icon: ShieldCheck,
  },
  {
    title: "Trusted Technology Partner",
    description:
      "We focus on long-term relationships, transparent communication, and delivering measurable business value with every project.",
    icon: BadgeCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            Why Choose Us
          </span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Why Businesses Choose Desai Systems
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            We combine technical expertise, business understanding, and modern
            software development practices to deliver digital solutions that
            help organizations innovate, automate, and grow.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4 transition group-hover:scale-110"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={30}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {[
            "Client Focused",
            "Scalable Solutions",
            "Agile Development",
            "Innovation",
            "Secure Software",
            "Reliable Support",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-medium text-gray-700"
            >
              {item}
            </span>
          ))}
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems provides custom software development, website
          development, mobile application development, AI solutions, SaaS
          development, enterprise software, cloud applications, UI/UX design,
          API development, DevOps, software consulting, and digital
          transformation services for startups, SMEs, and enterprises.
        </div>
      </Container>
    </section>
  );
}