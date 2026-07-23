import Container from "@/components/layout/Container";

export default function BusinessTerms() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="business-terms-heading"
    >
      <Container>
        <div className="mx-auto max-w-5xl px-8 lg:px-12">
          <div className="border-b border-gray-200 pb-10">
            

            <h2
              id="business-terms-heading"
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Payments & Billing
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Payment terms are specified within individual quotations,
              proposals, contracts, or Statements of Work. Clients agree to
              make payments according to the agreed schedule and payment
              milestones.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Delayed payments may result in project suspension, postponed
              delivery schedules, or temporary suspension of support services
              until outstanding invoices have been settled. Unless otherwise
              agreed in writing, all payments made to Desai Systems are
              non-refundable once work has commenced.
            </p>
          </div>

          <div className="border-b border-gray-200 py-10">
                       <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Third-Party Services
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Our projects may incorporate third-party platforms, APIs,
              hosting providers, payment gateways, analytics services,
              libraries, or open-source software to deliver requested
              functionality.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Desai Systems is not responsible for service interruptions,
              policy changes, pricing updates, security incidents, or other
              issues arising from third-party providers beyond our reasonable
              control. Clients remain responsible for complying with the terms
              and licensing requirements of such services.
            </p>
          </div>

          <div className="pt-10">
            

            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Termination
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Either party may terminate a project or service agreement by
              providing written notice in accordance with the applicable
              contract or Statement of Work. Upon termination, all completed
              work performed up to the effective termination date shall remain
              payable by the client.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Desai Systems reserves the right to suspend or terminate access
              to its website or services if these Terms are violated, unlawful
              activities are detected, required payments remain outstanding, or
              continued service becomes impractical or legally prohibited.
            </p>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                Fair Business Practices
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                We believe in transparent communication, fair billing,
                professional collaboration, and mutually beneficial business
                relationships. Whenever possible, disputes will be resolved
                through discussion before pursuing formal legal remedies.
              </p>
            </div>
          </div>

          {/* SEO */}
          <div className="sr-only">
            Terms and Conditions covering payments, billing, third-party
            services, project termination, software development agreements,
            website development, mobile application development, AI solutions,
            cloud services, SaaS development, and technology consulting by
            Desai Systems.
          </div>
        </div>
      </Container>
    </section>
  );
}