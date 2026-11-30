import Container from "@/components/layout/Container";
import { siteCopy } from "@/data/content/privacy";


const sections = [
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_001"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_001"],
  },
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_002"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_002"],
  },
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_003"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_003"],
  },
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_004"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_004"],
  },
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_005"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_005"],
  },
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_006"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_006"],
  },
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_007"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_007"],
  },
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_008"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_008"],
  },
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_009"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_009"],
  },
  {
    title: siteCopy["components_privacy_PrivacyContent"]["property_title_010"],
    content: siteCopy["components_privacy_PrivacyContent"]["list_010"],
  },
];

export default function PrivacyContent() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="privacy-content-heading"
    >
      <Container>
        <div className="mx-auto max-w-5xl">
          <h2
            id="privacy-content-heading"
            className="sr-only"
          >
            {siteCopy["components_privacy_PrivacyContent"]["text_011"]}</h2>

          <div className="space-y-8">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[var(--ds-systems)] hover:shadow-lg"
              >
                <h3
                  className="text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {section.title}
                </h3>

                <div className="mt-5 space-y-4 text-gray-600 leading-8">
                  {section.content.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_privacy_PrivacyContent"]["text_012"]}</div>
      </Container>
    </section>
  );
}