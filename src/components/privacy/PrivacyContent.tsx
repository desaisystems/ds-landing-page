import Container from "@/components/layout/Container";

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      "We may collect personal information such as your name, email address, phone number, company name, and any project details you submit through our contact forms.",
      "We also collect non-personal information including browser type, device information, IP address, pages visited, referral source, and website usage analytics to improve our services.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "To respond to your inquiries and provide software development, web development, mobile application development, AI solutions, cloud services, UI/UX design, and consulting services.",
      "To communicate regarding projects, proposals, support requests, and updates.",
      "To improve our website, services, security, and user experience.",
      "To comply with applicable legal obligations.",
    ],
  },
  {
    title: "3. Cookies & Analytics",
    content: [
      "Our website may use cookies and analytics technologies to improve functionality and understand visitor behavior.",
      "Cookies help us remember preferences, measure website performance, and enhance your browsing experience.",
      "You may disable cookies through your browser settings, although certain website features may not function properly.",
    ],
  },
  {
    title: "4. Data Sharing",
    content: [
      "Desai Systems does not sell, rent, or trade your personal information.",
      "Information may be shared only with trusted third-party providers that help us operate our website or deliver our services, subject to confidentiality obligations.",
      "We may disclose information if required by law or to protect our legal rights.",
    ],
  },
  {
    title: "5. Data Security",
    content: [
      "We implement appropriate technical and organizational security measures to protect your information against unauthorized access, alteration, disclosure, or destruction.",
      "While we strive to use commercially acceptable methods, no method of internet transmission or electronic storage is completely secure.",
    ],
  },
  {
    title: "6. Data Retention",
    content: [
      "We retain your information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy or to comply with legal requirements.",
    ],
  },
  {
    title: "7. Your Rights",
    content: [
      "Depending on your jurisdiction, you may have the right to access, update, correct, or delete your personal information.",
      "You may also object to certain processing activities or request a copy of your stored data.",
      "To exercise these rights, please contact us using the details provided below.",
    ],
  },
  {
    title: "8. Third-Party Links",
    content: [
      "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of external websites.",
    ],
  },
  {
    title: "9. Children's Privacy",
    content: [
      "Our services are not directed toward children under the age of 13. We do not knowingly collect personal information from children.",
    ],
  },
  {
    title: "10. Changes to This Privacy Policy",
    content: [
      "We may update this Privacy Policy from time to time. Any revisions will be posted on this page together with the updated effective date.",
    ],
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
            Privacy Policy Details
          </h2>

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
          Privacy Policy of Desai Systems covering information collection, cookies,
          analytics, data protection, GDPR compliance, user rights, software
          development services, web development services, mobile app development,
          AI solutions, cloud services, and digital consulting.
        </div>
      </Container>
    </section>
  );
}