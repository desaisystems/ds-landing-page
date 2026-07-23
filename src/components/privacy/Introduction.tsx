
import Container from "@/components/layout/Container";
import {
  ShieldCheck,
  Lock,
  Eye,
  FileCheck,
} from "lucide-react";

const items = [
  {
    title: "Privacy First",
    description:
      "Protecting your personal information is a fundamental part of how we deliver our software development and digital services.",
    icon: ShieldCheck,
  },
  {
    title: "Secure Information",
    description:
      "We implement industry-standard security practices to safeguard your personal and business information.",
    icon: Lock,
  },
  {
    title: "Transparency",
    description:
      "This Privacy Policy explains what information we collect, why we collect it, and how it is used.",
    icon: Eye,
  },
  {
    title: "Compliance",
    description:
      "Our privacy practices are designed to align with applicable data protection and privacy regulations.",
    icon: FileCheck,
  },
];

export default function Introduction() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="privacy-introduction-heading"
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
            Introduction
          </span>

          <h2
            id="privacy-introduction-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Your Privacy Matters
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Welcome to Desai Systems. We value your trust and are committed to
            protecting your personal information. This Privacy Policy explains
            how we collect, use, store, and safeguard the information you share
            while using our website, contacting us, or engaging our software
            development, web development, mobile application development, AI
            solutions, cloud services, and technology consulting services.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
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

        <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-blue-100 bg-blue-50 p-8 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            Our Commitment
          </h3>

          <p className="mt-4 leading-8 text-gray-600">
            By accessing or using the Desai Systems website, you acknowledge
            that you have read and understood this Privacy Policy. We encourage
            you to review this page regularly to stay informed about how we
            protect your information and maintain transparency in all of our
            business practices.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Introduction to the Desai Systems Privacy Policy explaining our
          commitment to data protection, information security, software
          development services, web development, mobile application
          development, AI solutions, cloud services, and customer privacy.
        </div>
      </Container>
    </section>
  );
}