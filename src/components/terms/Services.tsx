import Container from "@/components/layout/Container";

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
              Services
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Desai Systems provides professional software development and
              technology consulting services tailored to businesses, startups,
              enterprises, and organizations worldwide. Our services include,
              but are not limited to:
            </p>

            <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-600">
              <li>Custom Software Development</li>
              <li>Website Design & Development</li>
              <li>Web Application Development</li>
              <li>Mobile Application Development</li>
              <li>UI/UX Design Services</li>
              <li>Artificial Intelligence (AI) Solutions</li>
              <li>Cloud & DevOps Services</li>
              <li>Software Consulting & Digital Transformation</li>
              <li>Maintenance & Technical Support</li>
            </ul>

            <p className="mt-6 leading-8 text-gray-600">
              Project scope, timelines, pricing, deliverables, and support
              terms are defined separately within proposals, quotations,
              contracts, or Statements of Work agreed upon with each client.
            </p>
          </div>

          <div className="border-b border-gray-200 py-10">
           
            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              User Responsibilities
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              By using our website or engaging our services, you agree to use
              them responsibly and in accordance with applicable laws and these
              Terms and Conditions.
            </p>

            <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-600">
              <li>Provide accurate and complete information.</li>
              <li>Respond promptly to project-related communications.</li>
              <li>Supply required content, assets, and approvals on time.</li>
              <li>Maintain the confidentiality of account credentials.</li>
              <li>Use our services only for lawful purposes.</li>
              <li>
                Avoid transmitting malicious software, spam, or harmful
                content.
              </li>
              <li>
                Respect applicable intellectual property and copyright laws.
              </li>
            </ul>
          </div>

          <div className="pt-10">


            <h2
              className="mt-3 text-3xl font-bold lg:text-4xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Project Delivery
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Project timelines are estimates based on the agreed scope,
              complexity, and client collaboration. Timely delivery depends on
              receiving necessary information, approvals, feedback, and
              resources from the client.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Any changes to the approved scope, additional feature requests, or
              delayed client responses may affect delivery schedules and project
              costs. Such changes may require a revised timeline or updated
              quotation.
            </p>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--ds-desai)" }}
              >
                Service Commitment
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Desai Systems is committed to delivering high-quality software
                solutions using industry best practices, modern technologies,
                transparent communication, and collaborative project management
                throughout the development lifecycle.
              </p>
            </div>
          </div>

          {/* SEO */}
          <div className="sr-only">
            Terms and Conditions covering software development services,
            website development, mobile application development, AI solutions,
            cloud services, project delivery, user responsibilities, software
            consulting, SaaS development, and digital transformation provided
            by Desai Systems.
          </div>
        </div>
      </Container>
    </section>
  );
}