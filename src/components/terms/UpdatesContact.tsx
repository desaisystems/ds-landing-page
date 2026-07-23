import Container from "@/components/layout/Container";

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
              Changes to Terms
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Desai Systems reserves the right to modify, update, or replace
              these Terms and Conditions at any time to reflect changes in our
              services, business operations, legal obligations, or industry
              practices.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Updated Terms will be published on this page with a revised
              "Last Updated" date. Continued use of our website or services
              after changes become effective constitutes your acceptance of the
              revised Terms and Conditions.
            </p>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                Stay Informed
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                We encourage all visitors and clients to periodically review
                this page to remain informed about any updates to our legal
                terms and business policies.
              </p>
            </div>
          </div>

          <div className="pt-10">


            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Contact Information
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              If you have any questions regarding these Terms and Conditions,
              our services, project agreements, or legal matters, please
              contact us using the details below.
            </p>

            <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-8">
              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold text-gray-900">Company</h3>
                  <p className="mt-1 text-gray-600">Desai Systems</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <a
                    href="mailto:hello@desaisystems.com"
                    className="mt-1 block transition hover:text-(--ds-systems)"
                  >
                    hello@desaisystems.com
                  </a>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">Website</h3>
                  <a
                    href="https://desaisystems.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block transition hover:text-[var(--ds-systems)]"
                  >
                    https://desaisystems.com
                  </a>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Business Hours
                  </h3>
                  <p className="mt-1 text-gray-600">
                    Monday – Friday • 9:00 AM – 6:00 PM (IST)
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-8 leading-8 text-gray-600">
              Our team will make reasonable efforts to respond to legal,
              contractual, and service-related enquiries as promptly as
              possible during normal business hours.
            </p>
          </div>

          {/* SEO */}
          <div className="sr-only">
            Terms and Conditions updates and contact information for Desai
            Systems covering software development services, website
            development, mobile app development, AI solutions, cloud services,
            technology consulting, legal enquiries, and business support.
          </div>
        </div>
      </Container>
    </section>
  );
}