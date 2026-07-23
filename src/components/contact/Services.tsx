import Container from "@/components/layout/Container";
import {
  Code2,
  Globe,
  Smartphone,
  Brain,
  Cloud,
  Palette,
} from "lucide-react";

const services = [
  {
    title: "Custom Software Development",
    description:
      "Scalable software solutions designed specifically for your business goals and workflows.",
    icon: Code2,
  },
  {
    title: "Web Development",
    description:
      "Modern, fast, SEO-friendly websites and web applications built with the latest technologies.",
    icon: Globe,
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications for Android and iOS with exceptional user experiences.",
    icon: Smartphone,
  },
  {
    title: "AI Solutions",
    description:
      "Integrate artificial intelligence, automation, and intelligent workflows into your products.",
    icon: Brain,
  },
  {
    title: "Cloud & DevOps",
    description:
      "Cloud infrastructure, CI/CD pipelines, deployment automation, and scalable hosting solutions.",
    icon: Cloud,
  },
  {
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive, and user-focused interfaces that improve engagement and conversions.",
    icon: Palette,
  },
];

export default function Services() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="services-heading"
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
            Our Services
          </span>

          <h2
            id="services-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Tell Us What You Need
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Whether you're starting from scratch or scaling an existing
            product, Desai Systems delivers innovative software solutions for
            startups, businesses, and enterprises worldwide.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4 transition-colors duration-300 group-hover:bg-[var(--ds-systems)]"
                  style={{ backgroundColor: "rgba(1,75,184,0.08)" }}
                >
                  <Icon
                    size={32}
                    className="transition-colors duration-300 group-hover:text-white"
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {service.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems offers custom software development, web development,
          mobile app development, AI solutions, UI/UX design, cloud computing,
          DevOps, SaaS development, enterprise software, API development, and
          software consulting services for businesses worldwide.
        </div>
      </Container>
    </section>
  );
}