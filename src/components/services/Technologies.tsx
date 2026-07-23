import Container from "@/components/layout/Container";
import {
  Atom,
  Database,
  Server,
  Cloud,
  Cpu,
  ShieldCheck,
  GitBranch,
  Smartphone,
} from "lucide-react";

const technologies = [
  {
    category: "Frontend",
    icon: Atom,
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Backend",
    icon: Server,
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "Authentication",
      "Microservices",
    ],
  },
  {
    category: "Database",
    icon: Database,
    items: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Firebase",
      "Redis",
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: Cloud,
    items: [
      "AWS",
      "Google Cloud",
      "Azure",
      "Docker",
      "CI/CD",
      "Vercel",
    ],
  },
  {
    category: "Mobile",
    icon: Smartphone,
    items: [
      "React Native",
      "Flutter",
      "Android",
      "iOS",
      "Expo",
    ],
  },
  {
    category: "AI & Automation",
    icon: Cpu,
    items: [
      "OpenAI",
      "Machine Learning",
      "Chatbots",
      "Automation",
      "AI APIs",
    ],
  },
  {
    category: "Security",
    icon: ShieldCheck,
    items: [
      "JWT",
      "OAuth",
      "SSL",
      "Encryption",
      "Role-Based Access",
    ],
  },
  {
    category: "Version Control",
    icon: GitBranch,
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Bitbucket",
    ],
  },
];

export default function Technologies() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="technologies-heading"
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
            Technologies We Use
          </span>

          <h2
            id="technologies-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Modern Technology Stack
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            We leverage industry-leading technologies, frameworks, and cloud
            platforms to build secure, scalable, and high-performing software
            solutions tailored to your business.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.category}
                className="rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={28}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-5 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {tech.category}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2">
                  {tech.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems builds software using React, Next.js, Node.js,
          TypeScript, MongoDB, PostgreSQL, AWS, Google Cloud, Docker, React
          Native, Flutter, OpenAI, AI technologies, cloud computing, DevOps,
          Git, GitHub, and modern web development frameworks.
        </div>
      </Container>
    </section>
  );
}