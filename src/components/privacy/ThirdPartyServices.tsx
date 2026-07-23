import Container from "@/components/layout/Container";
import {
  Shield,
  Cloud,
  BarChart3,
  Mail,
  Lock,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    title: "Hosting Providers",
    description:
      "Our website and applications may be hosted using trusted cloud infrastructure providers that help ensure reliability, security, and performance.",
    icon: Cloud,
  },
  {
    title: "Analytics Services",
    description:
      "We may use website analytics tools to understand visitor behavior, improve user experience, and optimize website performance.",
    icon: BarChart3,
  },
  {
    title: "Email & Communication",
    description:
      "Trusted email service providers may be used to deliver responses, project updates, newsletters, or customer communications.",
    icon: Mail,
  },
  {
    title: "Secure Infrastructure",
    description:
      "Third-party security services help protect our website from unauthorized access, cyber threats, and malicious activity.",
    icon: Shield,
  },
  {
    title: "Data Protection",
    description:
      "All trusted partners are expected to implement appropriate security measures and process data only for authorized purposes.",
    icon: Lock,
  },
  {
    title: "Limited Data Sharing",
    description:
      "We never sell your personal information. Data is shared only when necessary to deliver our services or comply with legal obligations.",
    icon: CheckCircle2,
  },
];

export default function ThirdPartyServices() {
  return (
    <section
      className="bg-blue-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="third-party-heading"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            Third-Party Services
          </span>

          <h2
            id="third-party-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Trusted Third-Party Providers
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Desai Systems works with carefully selected third-party service
            providers to operate our website, improve our services, and deliver
            the best possible experience. These providers only receive the
            information necessary to perform their specific services and are
            expected to protect your data.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-lg"
              >
                <div
                  className="inline-flex rounded-2xl p-4"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={28}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-blue-100 bg-white p-8 shadow-sm">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            Our Commitment
          </h3>

          <p className="mt-5 leading-8 text-gray-600">
            We carefully evaluate third-party providers before using their
            services. Whenever possible, we work with providers that maintain
            strong security practices and comply with applicable privacy and
            data protection regulations. We only share information necessary for
            them to perform their services on our behalf.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Learn how Desai Systems works with trusted third-party providers,
          cloud hosting services, analytics platforms, communication providers,
          and security services while protecting customer privacy and personal
          information.
        </div>
      </Container>
    </section>
  );
}