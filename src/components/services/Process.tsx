import Container from "@/components/layout/Container";
import {
  MessageSquare,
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
      "We understand your business goals, project requirements, target audience, and technical expectations to build the right solution.",
    icon: MessageSquare,
  },
  {
    title: "Planning",
    description:
      "Our team prepares the project roadmap, architecture, technology stack, timeline, and development strategy.",
    icon: Lightbulb,
  },
  {
    title: "UI/UX Design",
    description:
      "We create intuitive wireframes and modern user interfaces that provide exceptional user experiences across all devices.",
    icon: PenTool,
  },
  {
    title: "Development",
    description:
      "Our developers build scalable, secure, and high-performance applications using modern frameworks and best practices.",
    icon: Code2,
  },
  {
    title: "Testing & QA",
    description:
      "Every feature is thoroughly tested for performance, security, compatibility, and reliability before deployment.",
    icon: TestTube2,
  },
  {
    title: "Launch & Support",
    description:
      "We deploy your solution, monitor performance, provide maintenance, updates, and continuous technical support.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="process-heading"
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
            Our Process
          </span>

          <h2
            id="process-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            From Idea to Successful Product
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Our proven software development process ensures every project is
            delivered with quality, transparency, and scalability while keeping
            your business goals at the center of every decision.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Vertical Line */}
          <div
            className="absolute left-6 top-0 hidden h-full w-0.5 lg:block"
            style={{ backgroundColor: "rgba(1,75,184,0.15)" }}
          />

          <div className="space-y-8">
            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative flex gap-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-[var(--ds-systems)] hover:shadow-lg"
                >
                  <div
                    className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: "rgba(1,75,184,0.08)",
                    }}
                  >
                    <Icon
                      size={24}
                      style={{ color: "var(--ds-systems)" }}
                    />
                  </div>

                  <div>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "var(--ds-systems)" }}
                    >
                      Step {index + 1}
                    </span>

                    <h3
                      className="mt-2 text-2xl font-bold"
                      style={{ color: "var(--ds-desai)" }}
                    >
                      {step.title}
                    </h3>

                    <p className="mt-3 leading-7 text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="sr-only">
          Desai Systems follows a structured software development lifecycle
          including discovery, planning, UI UX design, development, testing,
          deployment, and continuous maintenance to deliver high-quality digital
          solutions.
        </div>
      </Container>
    </section>
  );
}