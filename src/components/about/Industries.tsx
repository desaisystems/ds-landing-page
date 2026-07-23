import Container from "@/components/layout/Container";
import {
  Building2,
  ShoppingCart,
  HeartPulse,
  GraduationCap,
  Landmark,
  Factory,
  Truck,
  Hotel,
  BriefcaseBusiness,
} from "lucide-react";

const industries = [
  {
    title: "Healthcare",
    description:
      "Secure healthcare software, hospital management systems, telemedicine platforms, and patient portals.",
    icon: HeartPulse,
  },
  {
    title: "E-Commerce",
    description:
      "Scalable online stores, marketplaces, payment integrations, and inventory management solutions.",
    icon: ShoppingCart,
  },
  {
    title: "Education",
    description:
      "Learning management systems, e-learning platforms, student portals, and educational mobile apps.",
    icon: GraduationCap,
  },
  {
    title: "Finance",
    description:
      "FinTech applications, secure banking software, financial dashboards, and digital payment solutions.",
    icon: Landmark,
  },
  {
    title: "Manufacturing",
    description:
      "ERP systems, production management, inventory tracking, and industrial automation software.",
    icon: Factory,
  },
  {
    title: "Logistics",
    description:
      "Fleet management, shipment tracking, warehouse management, and logistics automation solutions.",
    icon: Truck,
  },
  {
    title: "Hospitality",
    description:
      "Hotel booking systems, restaurant management, reservation platforms, and customer engagement tools.",
    icon: Hotel,
  },
  {
    title: "Real Estate",
    description:
      "Property management software, CRM solutions, listing platforms, and real estate mobile apps.",
    icon: Building2,
  },
  {
    title: "Enterprise",
    description:
      "Custom enterprise software, CRM, ERP, workflow automation, and business intelligence solutions.",
    icon: BriefcaseBusiness,
  },
];

export default function Industries() {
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
            Industries We Serve
          </span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Delivering Software Across Diverse Industries
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Desai Systems develops custom software, web applications, mobile
            apps, AI solutions, and enterprise platforms tailored to the unique
            challenges and goals of businesses across multiple industries.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <div
                key={industry.title}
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
                  {industry.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl border border-blue-100 bg-blue-50 p-10 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            Industry-Focused Digital Solutions
          </h3>

          <p className="mx-auto mt-5 max-w-4xl text-lg leading-8 text-gray-600">
            Every industry has unique challenges. Our team combines business
            understanding with modern technologies to build scalable, secure,
            and future-ready software that drives growth, improves efficiency,
            and delivers measurable business value.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {[
            "Healthcare",
            "Finance",
            "E-Commerce",
            "Education",
            "Manufacturing",
            "Logistics",
            "Hospitality",
            "Real Estate",
            "Enterprise",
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
          Desai Systems provides custom software development, web development,
          mobile application development, AI solutions, enterprise software,
          SaaS platforms, cloud applications, ERP, CRM, and digital
          transformation services for healthcare, finance, education,
          e-commerce, logistics, manufacturing, hospitality, real estate, and
          enterprise businesses worldwide.
        </div>
      </Container>
    </section>
  );
}