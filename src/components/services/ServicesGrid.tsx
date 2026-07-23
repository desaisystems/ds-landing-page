import Link from "next/link";
import Container from "@/components/layout/Container";
import {
  Globe,
  Smartphone,
  Cloud,
  Palette,
  BrainCircuit,
  LayoutTemplate,
  ShoppingCart,
  Building2,
  Boxes,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    description:
      "High-performance, responsive websites and web applications built using modern technologies for startups, businesses, and enterprises.",
    icon: Globe,
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform Android and iOS applications designed for performance, scalability, and exceptional user experiences.",
    icon: Smartphone,
  },
  {
    title: "Cloud Solutions",
    description:
      "Cloud-native infrastructure, migration, deployment, DevOps, and scalable hosting solutions for modern businesses.",
    icon: Cloud,
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered interface and experience design that improves usability, engagement, accessibility, and conversion rates.",
    icon: Palette,
  },
  {
    title: "AI & Machine Learning",
    description:
      "Intelligent automation, AI-powered applications, chatbots, recommendation systems, and machine learning solutions.",
    icon: BrainCircuit,
  },
  {
    title: "CMS Development",
    description:
      "Flexible content management systems that empower businesses to manage websites efficiently without technical expertise.",
    icon: LayoutTemplate,
  },
  {
    title: "E-Commerce Development",
    description:
      "Secure online stores with payment integration, inventory management, order processing, and seamless shopping experiences.",
    icon: ShoppingCart,
  },
  {
    title: "CRM & ERP Solutions",
    description:
      "Custom CRM and ERP software to streamline operations, customer management, sales, finance, and business workflows.",
    icon: Building2,
  },
  {
    title: "SaaS Product Development",
    description:
      "End-to-end SaaS application development with scalable architecture, subscription management, and cloud deployment.",
    icon: Boxes,
  },
];

export default function ServicesGrid() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="services-grid-heading"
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
            Our Expertise
          </span>

          <h2
            id="services-grid-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Comprehensive Software Development Services
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Whether you're launching a startup, scaling your business, or
            modernizing enterprise systems, Desai Systems delivers reliable,
            scalable, and future-ready digital solutions tailored to your
            business goals.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4"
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
                  className="mt-6 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {service.description}
                </p>

               
              </div>
            );
          })}
        </div>

        <div className="sr-only">
          Desai Systems offers web development, mobile application development,
          cloud solutions, UI UX design, AI and machine learning, CMS
          development, e-commerce development, CRM ERP software, SaaS product
          development, enterprise software development, and custom software
          engineering services.
        </div>
      </Container>
    </section>
  );
}