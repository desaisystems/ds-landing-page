import Link from "next/link";
import Container from "@/components/layout/Container";
import { ArrowRight, MessageSquare } from "lucide-react";

export default function CTA() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="services-cta-heading"
    >
      <Container>
        <div
          className="overflow-hidden rounded-3xl px-8 py-12 text-center shadow-xl lg:px-16 lg:py-20"
          style={{
            background:
              "linear-gradient(135deg, var(--ds-desai) 0%, var(--ds-systems) 100%)",
          }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur">
            <MessageSquare size={16} />
            Let's Build Something Amazing
          </span>

          <h2
            id="services-cta-heading"
            className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Ready to Transform Your Business with
            <span className="block text-blue-200">
              Custom Software Solutions?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Whether you need a modern website, mobile application, enterprise
            software, AI-powered solution, SaaS platform, or cloud-based
            application, our team is ready to turn your vision into reality.
            Let's discuss your project and create technology that drives
            long-term business growth.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold transition hover:scale-105"
              style={{
                color: "var(--ds-systems)",
              }}
            >
              Get a Free Consultation
              <ArrowRight size={18} />
            </Link>

          
          </div>

          <div className="mt-12 grid gap-8 border-t border-white/20 pt-10 text-center sm:grid-cols-3">
            <div>
              <h3 className="text-3xl font-bold text-white">100%</h3>
              <p className="mt-2 text-blue-100">
                Custom Software Solutions
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">Modern</h3>
              <p className="mt-2 text-blue-100">
                Technologies & Frameworks
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">Ongoing</h3>
              <p className="mt-2 text-blue-100">
                Support & Maintenance
              </p>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Contact Desai Systems for web development, mobile application
          development, AI solutions, cloud services, SaaS product development,
          CRM ERP software, UI UX design, enterprise software, and custom
          software development services.
        </div>
      </Container>
    </section>
  );
}