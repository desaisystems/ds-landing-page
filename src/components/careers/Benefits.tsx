import Container from "@/components/layout/Container";
import {
  Clock3,
  Laptop,
  Plane,
  GraduationCap,
  BadgeDollarSign,
  Code2,
  Users,
  HeartHandshake,
} from "lucide-react";

const benefits = [
  {
    title: "Flexible Working Hours",
    description:
      "Maintain a healthy work-life balance with flexible schedules that support productivity.",
    icon: Clock3,
  },
  {
    title: "Remote Work",
    description:
      "Work from anywhere while collaborating seamlessly with our distributed team.",
    icon: Laptop,
  },
  {
    title: "Paid Time Off",
    description:
      "Recharge with generous leave policies to support your personal well-being.",
    icon: Plane,
  },
  {
    title: "Learning & Development",
    description:
      "Access mentorship, technical discussions, and continuous learning opportunities.",
    icon: GraduationCap,
  },
  {
    title: "Performance Rewards",
    description:
      "Outstanding contributions are recognized with performance-based incentives.",
    icon: BadgeDollarSign,
  },
  {
    title: "Modern Tech Stack",
    description:
      "Build products using React, Next.js, Flutter, Node.js, AI, and cloud technologies.",
    icon: Code2,
  },
  {
    title: "Career Growth",
    description:
      "Take ownership of projects and accelerate your professional development.",
    icon: Users,
  },
  {
    title: "Supportive Culture",
    description:
      "Work in a collaborative environment where ideas, innovation, and teamwork thrive.",
    icon: HeartHandshake,
  },
];

export default function Benefits() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="benefits-heading"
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
            Employee Benefits
          </span>

          <h2
            id="benefits-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Benefits Designed For Your Success
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            At Desai Systems, we invest in our people by providing an
            environment where you can learn, innovate, and build a rewarding
            career while maintaining a healthy work-life balance.
          </p>
        </div>

        {/* Benefit Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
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
                  {benefit.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {benefit.description}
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
            More Than Just a Job — Build Your Future
          </h3>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-blue-100">
            We believe talented people deserve opportunities to grow,
            collaborate, innovate, and enjoy a fulfilling career while building
            world-class software products for businesses around the globe.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Employee benefits at Desai Systems include flexible working hours,
          remote software jobs, paid leave, learning opportunities, career
          growth, performance rewards, modern technology stack, software
          engineering careers, AI development jobs, web development careers,
          mobile app development opportunities, and collaborative work culture.
        </div>
      </Container>
    </section>
  );
}