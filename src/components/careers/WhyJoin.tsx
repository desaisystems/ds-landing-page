import Container from "@/components/layout/Container";
import {
  Rocket,
  Laptop,
  Users,
  Globe,
  BookOpen,
  Award,
} from "lucide-react";

const items = [
  {
    title: "Career Growth",
    icon: Rocket,
    description:
      "Advance your career with challenging projects, mentorship, and continuous opportunities to learn and lead.",
  },
  {
    title: "Latest Technologies",
    icon: Laptop,
    description:
      "Work with React, Next.js, Flutter, Node.js, AI, cloud platforms, and modern development tools.",
  },
  {
    title: "Collaborative Culture",
    icon: Users,
    description:
      "Join a supportive team where ideas are valued, collaboration is encouraged, and success is shared.",
  },
  {
    title: "Flexible Work",
    icon: Globe,
    description:
      "Enjoy remote-friendly work, flexible schedules, and a healthy balance between work and personal life.",
  },
  {
    title: "Learning & Mentorship",
    icon: BookOpen,
    description:
      "Improve your skills through knowledge sharing, technical discussions, code reviews, and mentorship.",
  },
  {
    title: "Recognition & Rewards",
    icon: Award,
    description:
      "We celebrate achievements and reward dedication, innovation, and outstanding performance.",
  },
];

const stats = [
  { value: "100%", label: "Learning Focused" },
  { value: "Modern", label: "Technology Stack" },
  { value: "Remote", label: "Friendly Culture" },
  { value: "Growth", label: "Career Opportunities" },
];

export default function WhyJoin() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="why-join-heading"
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
            Why Join Desai Systems?
          </span>

          <h2
            id="why-join-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Build Your Career With an Innovative Software Company
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Join a team that's passionate about building modern software,
            solving real business problems, and helping talented professionals
            grow through collaboration, innovation, and continuous learning.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl"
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

        {/* Stats */}
        <div className="mt-16 grid gap-6 rounded-3xl bg-white p-8 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <h3
                className="text-4xl font-extrabold"
                style={{ color: "var(--ds-systems)" }}
              >
                {stat.value}
              </h3>

              <p
                className="mt-2 font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems offers software developer careers, web development jobs,
          mobile app developer opportunities, AI engineering careers, remote
          software jobs, flexible work, mentorship, learning, career growth,
          modern technologies, collaborative culture, and rewarding software
          engineering careers.
        </div>
      </Container>
    </section>
  );
}