import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { services } from "@/data/services";
import { siteCopy } from "@/data/content/services";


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
            {siteCopy["components_services_ServicesGrid"]["text_001"]}</span>

          <h2
            id="services-grid-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_services_ServicesGrid"]["text_002"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_services_ServicesGrid"]["text_003"]}</p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.title}
                href={`/services/${service.slug}`}
                className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-blue-50">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-7 sm:p-8">
                  <span
                    className="inline-flex rounded-2xl p-3"
                    style={{ backgroundColor: "rgba(1,75,184,0.08)" }}
                  >
                    <Icon size={28} style={{ color: "var(--ds-systems)" }} />
                  </span>

                  <h3
                    className="mt-5 text-2xl font-bold"
                    style={{ color: "var(--ds-desai)" }}
                  >
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-600">
                    {service.summary}
                  </p>
                  {service.exampleEngagement && (
                    <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-6 text-gray-500">
                      {service.exampleEngagement}
                    </p>
                  )}

                  <span className="mt-6 inline-flex font-semibold text-[var(--ds-systems)]">
                    {siteCopy["components_services_ServicesGrid"]["text_004"]}<span className="ml-2" aria-hidden="true">
                      {siteCopy["components_services_ServicesGrid"]["text_005"]}</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="sr-only">
          {siteCopy["components_services_ServicesGrid"]["text_006"]}</div>
      </Container>
    </section>
  );
}