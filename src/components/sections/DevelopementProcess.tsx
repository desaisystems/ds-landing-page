import Container from "@/components/layout/Container";
import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  Bug,
  Rocket,
} from "lucide-react";

const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We understand your business goals, challenges, and project requirements.",
    icon: Search,
  },
  {
    step: "02",
    title: "Planning",
    description:
      "We define the roadmap, technology stack, timelines, and project milestones.",
    icon: ClipboardList,
  },
  {
    step: "03",
    title: "UI/UX Design",
    description:
      "Our designers craft intuitive, user-friendly interfaces focused on great experiences.",
    icon: Palette,
  },
  {
    step: "04",
    title: "Development",
    description:
      "Our engineers build scalable, secure, and high-performance software solutions.",
    icon: Code2,
  },
  {
    step: "05",
    title: "Testing",
    description:
      "Every feature is thoroughly tested to ensure quality, security, and reliability.",
    icon: Bug,
  },
  {
    step: "06",
    title: "Launch & Support",
    description:
      "We deploy your product and provide ongoing maintenance, updates, and support.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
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
            Our Development Process
          </span>

          <h2
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            From Idea to Launch
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            A proven development process that ensures transparency, quality, and
            successful delivery at every stage.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          {/* Center Line */}
          <div className="absolute left-6 top-0 h-full w-px bg-gray-200 lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-12">
            {process.map((item, index) => {
              const Icon = item.icon;
              const left = index % 2 === 0;

              return (
                <div
                  key={item.step}
                  className={`relative flex items-start lg:items-center ${
                    left ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className="ml-16 w-full lg:ml-0 lg:w-1/2 lg:px-12">
                    <span
                      className="text-sm font-bold"
                      style={{ color: "var(--ds-systems)" }}
                    >
                      Step {item.step}
                    </span>

                    <h3
                      className="mt-2 text-2xl font-bold"
                      style={{ color: "var(--ds-desai)" }}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-gray-600">
                      {item.description}
                    </p>
                  </div>

                  {/* Circle */}
                  <div
                    className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white shadow-md lg:left-1/2 lg:-translate-x-1/2"
                    style={{
                      backgroundColor: "var(--ds-systems)",
                    }}
                  >
                    <Icon size={20} className="text-white" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>  
    </section>
  );
}