import Container from "@/components/layout/Container";
import { siteCopy } from "@/data/content/terms";


export default function Legal() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="legal-heading"
    >
      <Container>
        <div className="mx-auto max-w-5xl px-8 lg:px-12">
          <div className="border-b border-gray-200 pb-10">
                       <h2
              id="legal-heading"
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_terms_Legal"]["text_001"]}</h2>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_Legal"]["text_002"]}</p>

            <p className="mt-5 leading-8 text-gray-600">
              {siteCopy["components_terms_Legal"]["text_003"]}</p>
          </div>

          <div className="border-b border-gray-200 py-10">
            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_terms_Legal"]["text_004"]}</h2>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_Legal"]["text_005"]}</p>

            <p className="mt-5 leading-8 text-gray-600">
              {siteCopy["components_terms_Legal"]["text_006"]}</p>
          </div>

          <div className="border-b border-gray-200 py-10">


            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_terms_Legal"]["text_007"]}</h2>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_Legal"]["text_008"]}</p>

            <p className="mt-5 leading-8 text-gray-600">
              {siteCopy["components_terms_Legal"]["text_009"]}</p>
          </div>

          <div className="pt-10">


            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_terms_Legal"]["text_010"]}</h2>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_Legal"]["text_011"]}</p>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                {siteCopy["components_terms_Legal"]["text_012"]}</h3>

              <p className="mt-3 leading-7 text-gray-600">
                {siteCopy["components_terms_Legal"]["text_013"]}</p>
            </div>
          </div>

          {/* SEO */}
          <div className="sr-only">
            {siteCopy["components_terms_Legal"]["text_014"]}</div>
        </div>
      </Container>
    </section>
  );
}