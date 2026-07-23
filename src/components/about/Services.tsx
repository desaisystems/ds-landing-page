import Container from "@/components/layout/Container";
import {
  Globe,
  Smartphone,
  Brain,
  Database,
  Cloud,
  Palette,
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    description:
      "Modern, responsive, SEO-friendly websites and web applications built using React, Next.js, and the latest technologies.",
    icon: Globe,
  },
  {
    title: "Mobile App Development",
    description:
      "High-performance Android and iOS applications developed with Flutter and modern mobile technologies.",
    icon: Smartphone,
  },
  {
    title: "AI Solutions",
    description:
      "Intelligent AI-powered applications, automation, chatbots, machine learning, and business intelligence solutions.",
    icon: Brain,
  },
  {
    title: "Enterprise Software",
    description:
      "Custom CRM, ERP, dashboards, portals, and enterprise software designed for business growth and automation.",
    icon: Database,
  },
  {
    title: "Cloud & DevOps",
    description:
      "Cloud-native applications, scalable infrastructure, CI/CD pipelines, deployment, and maintenance services.",
    icon: Cloud,
  },
  {
    title: "UI/UX Design",
    description:
      "Beautiful user interfaces and intuitive user experiences that improve engagement and customer satisfaction.",
    icon: Palette,
  },
];

export default function Services() {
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
            What We Do
          </span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Software Development Services
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Desai Systems delivers end-to-end software development services that
            help startups, businesses, and enterprises build innovative,
            scalable, and future-ready digital products.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4 transition-transform duration-300 group-hover:scale-110"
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
                  {service.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {[
            "Custom Software",
            "Web Applications",
            "Mobile Apps",
            "AI Development",
            "Cloud Solutions",
            "UI/UX Design",
            "Enterprise Software",
            "Digital Transformation",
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
          Desai Systems offers custom software development, web development,
          mobile application development, AI solutions, enterprise software,
          SaaS development, cloud computing, DevOps, UI/UX design, API
          development, software consulting, and digital transformation services
          for businesses worldwide.
        </div>
      </Container>
    </section>
  );
}