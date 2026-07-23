import Container from "@/components/layout/Container";
import {
  Users,
  GraduationCap,
  Lightbulb,
  Laptop,
  HeartHandshake,
  Rocket,
} from "lucide-react";

const values = [
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Work alongside talented developers, designers, and engineers in a collaborative environment.",
  },
  {
    icon: Laptop,
    title: "Flexible Work",
    description:
      "Enjoy a healthy work-life balance with flexible and remote-friendly work opportunities.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Grow your skills through mentorship, code reviews, and exposure to modern technologies.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "Build cutting-edge software, AI solutions, SaaS platforms, and enterprise applications.",
  },
  {
    icon: HeartHandshake,
    title: "Meaningful Impact",
    description:
      "Your work directly contributes to solving real-world business challenges for global clients.",
  },
  {
    icon: Rocket,
    title: "Career Growth",
    description:
      "Take ownership, grow your career, and work on projects that challenge and inspire you.",
  },
];

export default function LifeAtDesai() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="life-heading"
    >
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
            Life at Desai Systems
          </span>

          <h2
            id="life-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            A Workplace Where Innovation Meets Growth
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            At <strong>Desai Systems</strong>, we believe exceptional software
            is built by empowered people. We encourage creativity,
            collaboration, continuous learning, ownership, and innovation while
            working on impactful web, mobile, AI, and enterprise software
            projects.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {values.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 group-hover:text-white"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                    color: "var(--ds-systems)",
                  }}
                >
                  <Icon size={28} />
                </div>

                <h3
                  className="mt-6 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Highlight */}
        <div
          className="mt-16 rounded-3xl px-8 py-10 text-center text-white"
          style={{ backgroundColor: "var(--ds-systems)" }}
        >
          <h3 className="text-2xl font-bold">
            Join a Team That Loves Building Great Software
          </h3>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-blue-100">
            Whether you're a software developer, UI/UX designer, AI engineer,
            Flutter developer, DevOps engineer, or technology enthusiast, you'll
            find opportunities to learn, innovate, and build products that make
            a real impact.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Life at Desai Systems includes collaborative software development,
          remote work opportunities, career growth, innovation, AI development,
          web development, mobile application development, learning culture,
          mentorship, and modern software engineering practices.
        </div>
      </Container>
    </section>
  );
}