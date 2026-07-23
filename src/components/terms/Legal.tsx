import Container from "@/components/layout/Container";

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
              Intellectual Property
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Unless otherwise agreed in writing, all intellectual property
              rights relating to the Desai Systems website, branding, source
              code, software architecture, graphics, documentation, trademarks,
              designs, and proprietary technologies remain the exclusive
              property of Desai Systems.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Upon successful completion of a project and receipt of all agreed
              payments, ownership of deliverables may be transferred to the
              client as specified within the project agreement. Desai Systems
              retains ownership of pre-existing frameworks, reusable
              components, libraries, internal tools, and methodologies used
              during development.
            </p>
          </div>

          <div className="border-b border-gray-200 py-10">
            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Confidentiality
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Both Desai Systems and the client agree to maintain the
              confidentiality of all non-public business information exchanged
              during project discussions and execution. Confidential information
              includes business strategies, technical documentation, source
              code, pricing, credentials, designs, customer information, and
              other proprietary materials.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Confidential information shall not be disclosed to third parties
              without prior written consent unless required by applicable law or
              necessary for delivering agreed services.
            </p>
          </div>

          <div className="border-b border-gray-200 py-10">


            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Limitation of Liability
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Desai Systems shall not be liable for any indirect, incidental,
              consequential, special, or punitive damages arising from the use
              of our website, software, or services, including but not limited
              to business interruption, loss of profits, data loss, or loss of
              goodwill.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Our total liability for any claim relating to our services shall
              not exceed the total amount paid by the client for the specific
              project giving rise to the claim, except where prohibited by
              applicable law.
            </p>
          </div>

          <div className="pt-10">


            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Governing Law
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              These Terms and Conditions shall be governed by and interpreted in
              accordance with the laws of India. Any disputes arising from or
              relating to these Terms or our services shall be subject to the
              exclusive jurisdiction of the competent courts in India unless
              otherwise agreed in writing.
            </p>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                Legal Compliance
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                We strive to operate in compliance with all applicable laws,
                regulations, and industry standards governing software
                development, digital services, privacy, and intellectual
                property rights.
              </p>
            </div>
          </div>

          {/* SEO */}
          <div className="sr-only">
            Legal terms covering intellectual property, confidentiality,
            limitation of liability, governing law, software development
            agreements, technology consulting, website development, mobile app
            development, AI services, and digital solutions offered by Desai
            Systems.
          </div>
        </div>
      </Container>
    </section>
  );
}