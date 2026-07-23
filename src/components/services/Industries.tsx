import Container from "@/components/layout/Container";
import {
  Building2,
  ShoppingCart,
  HeartPulse,
  GraduationCap,
  Landmark,
  Factory,
  BriefcaseBusiness,
  Plane,
} from "lucide-react";

const industries = [
  {
    title: "Startups",
    description:
      "Helping startups transform innovative ideas into scalable digital products with rapid development and MVP solutions.",
    icon: BriefcaseBusiness,
  },
  {
    title: "E-Commerce",
    description:
      "Building secure online stores, marketplaces, payment integrations, inventory systems, and customer-centric shopping experiences.",
    icon: ShoppingCart,
  },
  {
    title: "Healthcare",
    description:
      "Developing secure healthcare applications, patient portals, appointment systems, and HIPAA-inspired digital solutions.",
    icon: HeartPulse,
  },
  {
    title: "Education",
    description:
      "Creating e-learning platforms, student management systems, online assessments, and educational mobile applications.",
    icon: GraduationCap,
  },
  {
    title: "Finance",
    description:
      "Delivering secure fintech applications, dashboards, payment solutions, reporting systems, and financial management software.",
    icon: Landmark,
  },
  {
    title: "Manufacturing",
    description:
      "Automating manufacturing workflows through ERP systems, inventory management, analytics, and process optimization.",
    icon: Factory,
  },
  {
    title: "Enterprise",
    description:
      "Custom enterprise software, CRM, ERP, workflow automation, and business process management solutions.",
    icon: Building2,
  },
  {
    title: "Travel & Hospitality",
    description:
      "Developing booking platforms, travel management systems, hotel applications, and customer engagement solutions.",
    icon: Plane,
  },
];

export default function Industries() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="industries-heading"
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
            Industries We Serve
          </span>

          <h2
            id="industries-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Delivering Solutions Across Industries
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Our expertise spans multiple industries, enabling us to build
            tailored software solutions that solve unique business challenges
            and accelerate digital transformation.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <div
                key={industry.title}
                className="rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4"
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
                  {industry.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems provides custom software development services for
          startups, e-commerce businesses, healthcare organizations,
          educational institutions, financial companies, manufacturing
          businesses, enterprises, and travel & hospitality industries.
        </div>
      </Container>
    </section>
  );
}