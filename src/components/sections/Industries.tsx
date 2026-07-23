import Link from "next/link";
import Container from "@/components/layout/Container";
import {
  HeartPulse,
  Landmark,
  ShoppingCart,
  GraduationCap,
  Factory,
  Truck,
  Building2,
  Hotel,
  ArrowRight,
} from "lucide-react";

const industries = [
  {
    title: "Healthcare",
    description:
      "Healthcare platforms, patient portals, telemedicine, and hospital management solutions.",
    icon: HeartPulse,
  },
  {
    title: "Finance & FinTech",
    description:
      "Secure banking systems, payment gateways, financial dashboards, and fintech applications.",
    icon: Landmark,
  },
  {
    title: "E-Commerce",
    description:
      "Online stores, marketplaces, inventory management, and scalable commerce platforms.",
    icon: ShoppingCart,
  },
  {
    title: "Education",
    description:
      "Learning management systems, e-learning platforms, and student portals.",
    icon: GraduationCap,
  },
  {
    title: "Manufacturing",
    description:
      "ERP software, production management, workflow automation, and supply chain solutions.",
    icon: Factory,
  },
  {
    title: "Logistics",
    description:
      "Fleet tracking, warehouse management, logistics automation, and delivery systems.",
    icon: Truck,
  },
  {
    title: "Real Estate",
    description:
      "Property management software, CRM solutions, and real estate portals.",
    icon: Building2,
  },
  {
    title: "Hospitality",
    description:
      "Hotel management systems, booking platforms, and guest experience solutions.",
    icon: Hotel,
  },
];

export default function Industries() {
  return (
    <section className="bg-blue-50 py-12 sm:py-16 lg:py-20">
      <div className="sr-only">
        Custom software development company, web development company, mobile app
        development, enterprise software, CRM development, ERP development, SaaS
        development, healthcare software, fintech software, education software,
        logistics software, manufacturing software, hospitality software, real
        estate software, e-commerce development, AI software development, cloud
        application development.
      </div>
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
            Industries We Serve
          </span>

          <h2
            id="industries-heading"
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Custom Software Development Solutions for Every Industry
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Desai Systems develops custom software, web applications, mobile
            apps, enterprise software, AI solutions, CRM, ERP, SaaS platforms,
            and cloud applications for businesses across healthcare, finance,
            education, manufacturing, logistics, e-commerce, real estate,
            hospitality, and many other industries.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <div
                key={industry.title}
                className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-lg"
              >
                <div
                  className="inline-flex rounded-xl p-3"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon size={26} style={{ color: "var(--ds-systems)" }} />
                </div>

                <h3
                  className="mt-5 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {industry.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            Need Software for Your Industry?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600 leading-7">
            Even if your industry isn't listed above, our experienced software
            developers can build secure, scalable, and customized digital
            solutions tailored to your unique business requirements.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--ds-systems)" }}
          >
            Discuss Your Project
            <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
