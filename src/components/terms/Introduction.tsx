import Container from "@/components/layout/Container";

export default function Introduction() {
  return (
    <section className="bg-gray-50 py-2" aria-labelledby="introduction-heading">
      <Container>
        <div className="mx-auto max-w-5xl px-8 lg:px-12">
          <div className="border-b border-gray-200 pb-8">
            <h2
              id="introduction-heading"
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Introduction
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Welcome to Desai Systems. These Terms and Conditions govern your
              access to and use of our website, software development services,
              web applications, mobile applications, AI solutions, cloud
              services, consulting, and other digital products provided by Desai
              Systems.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              By accessing our website, requesting a quotation, communicating
              with our team, or engaging our services, you acknowledge that you
              have read, understood, and agreed to these Terms and Conditions.
              If you do not agree with any part of these terms, you should
              discontinue the use of our website and services immediately.
            </p>
          </div>
          <div className="pt-10">
            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Acceptance of Terms
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              By using our website or engaging Desai Systems for any software
              development, web development, mobile application development,
              cloud services, UI/UX design, AI solutions, or technology
              consulting, you agree to be legally bound by these Terms and
              Conditions together with our Privacy Policy and any project
              agreements executed between both parties.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              These terms apply to all visitors, clients, business partners,
              vendors, contractors, and any individual or organization that
              accesses or uses our website or services. Continued use of our
              website following any updates to these Terms constitutes your
              acceptance of those revised terms.
            </p>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                Important Notice
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                If you are entering into an agreement on behalf of a company or
                organization, you confirm that you have the authority to bind
                that entity to these Terms and Conditions.
              </p>
            </div>
          </div>

          {/* SEO */}
          <div className="sr-only">
            Introduction and acceptance of the Terms and Conditions for Desai
            Systems covering software development services, website development,
            mobile app development, AI solutions, cloud services, digital
            consulting, and technology solutions.
          </div>
        </div>
      </Container>
    </section>
  );
}
