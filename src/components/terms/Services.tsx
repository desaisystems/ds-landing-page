import Container from "@/components/layout/Container";
import { siteCopy } from "@/data/content/terms";


export default function Services() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="services-heading"
    >
      <Container>
        <div className="mx-auto max-w-5xl px-8 lg:px-12">
          <div className="border-b border-gray-200 pb-10">
          
            <h2
              id="services-heading"
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_terms_Services"]["text_001"]}</h2>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_Services"]["text_002"]}</p>

            <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-600">
              <li>{siteCopy["components_terms_Services"]["text_003"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_004"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_005"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_006"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_007"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_008"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_009"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_010"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_011"]}</li>
            </ul>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_Services"]["text_012"]}</p>
          </div>

          <div className="border-b border-gray-200 py-10">
           
            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_terms_Services"]["text_013"]}</h2>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_Services"]["text_014"]}</p>

            <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-600">
              <li>{siteCopy["components_terms_Services"]["text_015"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_016"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_017"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_018"]}</li>
              <li>{siteCopy["components_terms_Services"]["text_019"]}</li>
              <li>
                {siteCopy["components_terms_Services"]["text_020"]}</li>
              <li>
                {siteCopy["components_terms_Services"]["text_021"]}</li>
            </ul>
          </div>

          <div className="pt-10">


            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_terms_Services"]["text_022"]}</h2>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_Services"]["text_023"]}</p>

            <p className="mt-5 leading-8 text-gray-600">
              {siteCopy["components_terms_Services"]["text_024"]}</p>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                {siteCopy["components_terms_Services"]["text_025"]}</h3>

              <p className="mt-3 leading-7 text-gray-600">
                {siteCopy["components_terms_Services"]["text_026"]}</p>
            </div>
          </div>

          {/* SEO */}
          <div className="sr-only">
            {siteCopy["components_terms_Services"]["text_027"]}</div>
        </div>
      </Container>
    </section>
  );
}