import Container from "@/components/layout/Container";
import {
  Award,
  Users,
  ShieldCheck,
  Zap,
  Clock3,
  Headset,
} from "lucide-react";

const reasons = [
  {
    title: "Experienced Team",
    description:
      "Our skilled developers, designers, and technology consultants bring expertise across modern web, mobile, cloud, and AI technologies.",
    icon: Users,
  },
  {
    title: "Quality First",
    description:
      "Every solution is built with clean architecture, secure coding practices, rigorous testing, and long-term scalability in mind.",
    icon: Award,
  },
  {
    title: "Transparent Communication",
    description:
      "We keep you informed throughout every stage of development with clear timelines, regular updates, and collaborative planning.",
    icon: ShieldCheck,
  },
  {
    title: "Fast & Agile Delivery",
    description:
      "Using agile development methodologies, we deliver projects faster while maintaining flexibility for evolving business needs.",
    icon: Zap,
  },
  {
    title: "On-Time Project Delivery",
    description:
      "We prioritize timely execution and efficient project management to ensure your product launches as planned.",
    icon: Clock3,
  },
  {
    title: "Long-Term Partnership",
    description:
      "Beyond project delivery, we provide maintenance, feature enhancements, technical support, and continuous improvements.",
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="why-choose-heading"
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
            Why Choose Desai Systems
          </span>

          <h2
            id="why-choose-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Your Trusted Technology Partner
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            At Desai Systems, we combine technical expertise, innovative
            thinking, and a client-first approach to deliver reliable digital
            solutions that help businesses grow with confidence.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.title}
                className="rounded-3xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-(--ds-systems) hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4"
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
                  {reason.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 rounded-3xl border border-gray-200 bg-white p-8 lg:p-12">
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                value: "100%",
                label: "Client-Focused Solutions",
              },
              {
                value: "Modern",
                label: "Technology Stack",
              },
              {
                value: "Secure",
                label: "Development Practices",
              },
              {
                value: "Ongoing",
                label: "Support & Maintenance",
              },
            ].map((item) => (
              <div key={item.label}>
                <h3
                  className="text-3xl font-extrabold lg:text-4xl"
                  style={{ color: "var(--ds-systems)" }}
                >
                  {item.value}
                </h3>

                <p className="mt-2 text-gray-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Choose Desai Systems for custom software development, web development,
          mobile app development, cloud solutions, AI services, secure software
          engineering, agile development, transparent communication, and
          long-term technical support.
        </div>
      </Container>
    </section>
  );
}