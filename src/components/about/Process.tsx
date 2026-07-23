import Container from "@/components/layout/Container";
import {
  Search,
  Lightbulb,
  PenTool,
  Code2,
  TestTube2,
  Rocket,
} from "lucide-react";

const process = [
  {
    title: "Discovery",
    description:
      "We understand your business goals, challenges, target audience, and project requirements to define the right solution.",
    icon: Search,
  },
  {
    title: "Planning & Strategy",
    description:
      "Our experts create a detailed roadmap, architecture, timelines, and technology stack for successful project execution.",
    icon: Lightbulb,
  },
  {
    title: "UI/UX Design",
    description:
      "We design intuitive, modern, and engaging user experiences focused on usability, accessibility, and business goals.",
    icon: PenTool,
  },
  {
    title: "Development",
    description:
      "Our developers build secure, scalable, and high-performance web, mobile, AI, and enterprise software using modern technologies.",
    icon: Code2,
  },
  {
    title: "Testing & Quality Assurance",
    description:
      "Every solution undergoes rigorous functional, security, performance, and compatibility testing before deployment.",
    icon: TestTube2,
  },
  {
    title: "Deployment & Support",
    description:
      "After launch, we provide continuous monitoring, maintenance, updates, and technical support for long-term success.",
    icon: Rocket,
  },
];

export default function Process() {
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
            Our Process
          </span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            How We Transform Ideas Into Digital Products
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Our proven software development process ensures every project is
            delivered with quality, transparency, and efficiency—from initial
            discovery to long-term support.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="group relative rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: "var(--ds-systems)" }}
                >
                  {index + 1}
                </div>

                <div
                  className="inline-flex rounded-2xl p-4 transition-transform duration-300 group-hover:scale-110"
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
                  {step.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl border border-blue-100 bg-blue-50 p-10 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            Transparent, Agile & Client-Focused
          </h3>

          <p className="mx-auto mt-5 max-w-4xl text-lg leading-8 text-gray-600">
            Throughout the project lifecycle, we maintain clear communication,
            regular progress updates, and agile development practices to ensure
            your software is delivered on time, within budget, and exceeds
            expectations.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {[
            "Discovery",
            "Planning",
            "UI/UX Design",
            "Development",
            "Testing",
            "Deployment",
            "Support",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-blue-200 bg-white px-5 py-2 text-sm font-medium text-gray-700"
            >
              {item}
            </span>
          ))}
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems follows a structured software development process
          including project discovery, planning, UI/UX design, web and mobile
          application development, AI development, quality assurance, testing,
          deployment, cloud infrastructure, maintenance, and ongoing technical
          support for startups, businesses, and enterprises worldwide.
        </div>
      </Container>
    </section>
  );
}