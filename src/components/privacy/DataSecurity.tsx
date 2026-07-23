import Container from "@/components/layout/Container";
import {
  ShieldCheck,
  Lock,
  Server,
  Database,
  UserCheck,
  KeyRound,
} from "lucide-react";

const securityMeasures = [
  {
    title: "Secure Infrastructure",
    description:
      "We use secure servers, modern hosting environments, and trusted cloud infrastructure to help protect your information.",
    icon: Server,
  },
  {
    title: "Data Encryption",
    description:
      "Sensitive information is protected using industry-standard encryption technologies during transmission and, where applicable, while stored.",
    icon: Lock,
  },
  {
    title: "Access Control",
    description:
      "Only authorized personnel with a legitimate business need can access personal information, following strict internal security policies.",
    icon: UserCheck,
  },
  {
    title: "Database Protection",
    description:
      "Our databases are protected using security best practices, regular updates, monitoring, and restricted access controls.",
    icon: Database,
  },
  {
    title: "Security Monitoring",
    description:
      "We continuously monitor our systems for suspicious activities, vulnerabilities, and potential security threats.",
    icon: ShieldCheck,
  },
  {
    title: "Authentication & Credentials",
    description:
      "Strong authentication mechanisms and secure credential management help prevent unauthorized access to our systems.",
    icon: KeyRound,
  },
];

export default function DataSecurity() {
  return (
    <section
      className="bg-blue-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="data-security-heading"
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
            Data Security
          </span>

          <h2
            id="data-security-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            How We Protect Your Information
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            At Desai Systems, protecting your personal and business information
            is one of our highest priorities. We implement appropriate
            administrative, technical, and organizational security measures to
            safeguard the information you share with us against unauthorized
            access, disclosure, alteration, or destruction.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {securityMeasures.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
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
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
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
            Our Security Commitment
          </h3>

          <p className="mt-5 leading-8 text-gray-600">
            While no method of electronic storage or internet transmission can
            guarantee absolute security, Desai Systems continuously improves its
            security practices to reduce risks and protect your information
            using industry-recognized standards, secure technologies, and
            regular system maintenance.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Learn how Desai Systems protects customer information through secure
          servers, encrypted data transmission, access controls, database
          security, authentication, cybersecurity best practices, software
          security, cloud security, and information protection measures.
        </div>
      </Container>
    </section>
  );
}