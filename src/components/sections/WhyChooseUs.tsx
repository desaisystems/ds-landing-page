import Container from "@/components/layout/Container";
import {
  ShieldCheck,
  Rocket,
  MessagesSquare,
  Code2,
  Headset,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    title: "Fast Delivery",
    description:
      "Agile development and efficient workflows ensure your project launches on time without compromising quality.",
    icon: Rocket,
  },
  {
    title: "Transparent Communication",
    description:
      "Regular updates, milestone tracking, and clear communication throughout every stage of development.",
    icon: MessagesSquare,
  },
  {
    title: "Scalable Solutions",
    description:
      "We build software designed to grow with your business, from startup MVPs to enterprise platforms.",
    icon: TrendingUp,
  },
  {
    title: "Modern Technologies",
    description:
      "Leveraging React, Next.js, Flutter, Node.js, AI, and cloud technologies to build future-ready products.",
    icon: Code2,
  },
  {
    title: "Security First",
    description:
      "Following secure coding practices and industry standards to protect your applications and data.",
    icon: ShieldCheck,
  },
  {
    title: "Long-Term Partnership",
    description:
      "Beyond launch, we provide maintenance, improvements, and ongoing technical support as your business evolves.",
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-blue-50 py-12 sm:py-16 lg:py-20">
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
            Why Choose Desai Systems
          </span>

          <h2
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Building Software That Creates Real Business Value
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            We don't just write code—we partner with businesses to design,
            develop, and scale reliable digital products that deliver measurable
            results.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl sm:p-8"
              >
                <div
                  className="inline-flex rounded-xl p-3"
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
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}