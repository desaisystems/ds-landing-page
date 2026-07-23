import Container from "@/components/layout/Container";
import { Code2 } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="services-heading"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-50 opacity-70 blur-3xl" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-4xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            <Code2 size={16} />
            Software Development Services
          </span>

          <h1
            id="services-heading"
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Digital Solutions
            <span
              className="block"
              style={{ color: "var(--ds-systems)" }}
            >
              Built for Growth
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl">
            Desai Systems delivers custom software development services that
            help startups, businesses, and enterprises build scalable digital
            products. From modern websites and mobile applications to AI
            solutions, cloud platforms, SaaS products, CRM systems, and
            enterprise software, we create technology that drives measurable
            business growth.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {[
              "Web Development",
              "Mobile Apps",
              "Cloud Solutions",
              "AI Solutions",
              "UI/UX Design",
              "SaaS Development",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-gray-700"
              >
                {item}
              </span>
            ))}
          </div>

          {/* SEO */}
          <div className="sr-only">
            Desai Systems provides web development, mobile application
            development, AI and machine learning solutions, cloud services,
            UI/UX design, CMS development, e-commerce development, CRM and ERP
            solutions, SaaS product development, enterprise software, and custom
            software development services for businesses worldwide.
          </div>
        </div>
      </Container>
    </section>
  );
}