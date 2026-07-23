import Container from "@/components/layout/Container";
import {
  BriefcaseBusiness,
  Code2,
  Globe,
  Users,
  Award,
  Headset,
} from "lucide-react";

const stats = [
  {
    icon: BriefcaseBusiness,
    number: "50+",
    title: "Projects Delivered",
    description:
      "Successfully delivering modern software solutions across multiple industries.",
  },
  {
    icon: Users,
    number: "100%",
    title: "Client Satisfaction",
    description:
      "Building long-term partnerships through quality software and exceptional service.",
  },
  {
    icon: Code2,
    number: "15+",
    title: "Technologies",
    description:
      "Working with modern frameworks, cloud platforms, databases, AI, and DevOps.",
  },
  {
    icon: Globe,
    number: "Global",
    title: "Worldwide Clients",
    description:
      "Helping startups, SMEs, and enterprises transform digitally across the globe.",
  },
  {
    icon: Award,
    number: "Quality",
    title: "Development Process",
    description:
      "Following industry best practices for scalable, secure, and maintainable software.",
  },
  {
    icon: Headset,
    number: "24/7",
    title: "Support",
    description:
      "Reliable maintenance, updates, and technical assistance whenever you need it.",
  },
];

export default function Stats() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            Our Achievements
          </span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Trusted Technology Partner
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            We build reliable software solutions that empower businesses to
            innovate, streamline operations, and accelerate digital
            transformation with confidence.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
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
                  className="mt-6 text-5xl font-extrabold"
                  style={{ color: "var(--ds-systems)" }}
                >
                  {item.number}
                </h3>

                <h4
                  className="mt-3 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {item.title}
                </h4>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {[
            "Custom Software",
            "Web Development",
            "Mobile Apps",
            "AI Solutions",
            "Cloud Services",
            "Enterprise Software",
            "Digital Transformation",
            "Software Consulting",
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
          Desai Systems has successfully delivered custom software, web
          applications, mobile apps, AI solutions, enterprise software, cloud
          applications, SaaS products, and digital transformation solutions for
          startups, businesses, and enterprises worldwide using modern software
          development technologies.
        </div>
      </Container>
    </section>
  );
}