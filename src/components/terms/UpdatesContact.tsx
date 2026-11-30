import Container from "@/components/layout/Container";
import { siteCopy } from "@/data/content/terms";


export default function UpdatesContact() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="updates-heading"
    >
      <Container>
        <div className="mx-auto max-w-5xl px-8 lg:px-12">
          <div className="border-b border-gray-200 pb-10">


            <h2
              id="updates-heading"
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_terms_UpdatesContact"]["text_001"]}</h2>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_UpdatesContact"]["text_002"]}</p>

            <p className="mt-5 leading-8 text-gray-600">
              {siteCopy["components_terms_UpdatesContact"]["text_003"]}</p>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                {siteCopy["components_terms_UpdatesContact"]["text_004"]}</h3>

              <p className="mt-3 leading-7 text-gray-600">
                {siteCopy["components_terms_UpdatesContact"]["text_005"]}</p>
            </div>
          </div>

          <div className="pt-10">


            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              {siteCopy["components_terms_UpdatesContact"]["text_006"]}</h2>

            <p className="mt-6 leading-8 text-gray-600">
              {siteCopy["components_terms_UpdatesContact"]["text_007"]}</p>

            <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-8">
              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold text-gray-900">{siteCopy["components_terms_UpdatesContact"]["text_008"]}</h3>
                  <p className="mt-1 text-gray-600">{siteCopy["components_terms_UpdatesContact"]["text_009"]}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">{siteCopy["components_terms_UpdatesContact"]["text_010"]}</h3>
                  <a
                    href="mailto:hello@desaisystems.com"
                    className="mt-1 block transition hover:text-(--ds-systems)"
                  >
                    {siteCopy["components_terms_UpdatesContact"]["text_011"]}</a>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">{siteCopy["components_terms_UpdatesContact"]["text_012"]}</h3>
                  <a
                    href="https://desaisystems.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block transition hover:text-[var(--ds-systems)]"
                  >
                    {siteCopy["components_terms_UpdatesContact"]["text_013"]}</a>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {siteCopy["components_terms_UpdatesContact"]["text_014"]}</h3>
                  <p className="mt-1 text-gray-600">
                    {siteCopy["components_terms_UpdatesContact"]["text_015"]}</p>
                </div>
              </div>
            </div>

            <p className="mt-8 leading-8 text-gray-600">
              {siteCopy["components_terms_UpdatesContact"]["text_016"]}</p>
          </div>

          {/* SEO */}
          <div className="sr-only">
            {siteCopy["components_terms_UpdatesContact"]["text_017"]}</div>
        </div>
      </Container>
    </section>
  );
}