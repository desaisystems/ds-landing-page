import Container from "@/components/layout/Container";
import {
  Atom,
  Triangle,
  Smartphone,
  Server,
  Database,
  Cloud,
  Bot,
  Boxes,
  Cpu,
  Code2,
  Workflow,
  ShieldCheck,
} from "lucide-react";

const technologies = [
  {
    name: "React",
    description: "Interactive and scalable user interfaces.",
    icon: Atom,
  },
  {
    name: "Next.js",
    description: "SEO-friendly full-stack React applications.",
    icon: Triangle,
  },
  {
    name: "Flutter",
    description: "Cross-platform mobile app development.",
    icon: Smartphone,
  },
  {
    name: "Node.js",
    description: "High-performance backend APIs and services.",
    icon: Server,
  },
  {
    name: "MongoDB",
    description: "Flexible NoSQL database solutions.",
    icon: Database,
  },
  {
    name: "PostgreSQL",
    description: "Reliable enterprise-grade relational database.",
    icon: Database,
  },
  {
    name: "Cloud",
    description: "AWS, Azure & cloud-native deployments.",
    icon: Cloud,
  },
  {
    name: "Artificial Intelligence",
    description: "AI-powered automation and intelligent solutions.",
    icon: Bot,
  },
  {
    name: "Docker",
    description: "Containerized deployment & DevOps workflows.",
    icon: Boxes,
  },
  {
    name: "TypeScript",
    description: "Type-safe modern JavaScript development.",
    icon: Code2,
  },
  {
    name: "API Integration",
    description: "Secure third-party API and microservices integration.",
    icon: Workflow,
  },
  {
    name: "Cyber Security",
    description: "Building secure and reliable software solutions.",
    icon: ShieldCheck,
  },
];

export default function Technologies() {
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
            Our Tech Stack
          </span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Modern Technologies We Use
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            We leverage industry-leading technologies, frameworks, and cloud
            platforms to build secure, scalable, and future-ready software
            solutions that help businesses innovate and grow.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.name}
                className="group rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="mx-auto inline-flex rounded-2xl p-4 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={32}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {tech.name}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {tech.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {[
            "React",
            "Next.js",
            "Flutter",
            "Node.js",
            "TypeScript",
            "MongoDB",
            "PostgreSQL",
            "Docker",
            "AWS",
            "Azure",
            "REST APIs",
            "Artificial Intelligence",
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
          Desai Systems develops software using React, Next.js, Flutter,
          Node.js, TypeScript, MongoDB, PostgreSQL, Docker, cloud computing,
          AI technologies, REST APIs, DevOps, enterprise software
          architecture, mobile app development, and modern web development
          technologies.
        </div>
      </Container>
    </section>
  );
}