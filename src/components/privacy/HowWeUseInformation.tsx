import Container from "@/components/layout/Container";
import {
  Settings,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Bell,
  FileCheck,
} from "lucide-react";

const usage = [
  {
    title: "Deliver Our Services",
    description:
      "We use your information to provide software development, web development, mobile app development, AI solutions, cloud services, and technology consulting.",
    icon: Settings,
  },
  {
    title: "Respond to Inquiries",
    description:
      "Your contact information allows us to respond to project requests, quotations, support inquiries, and general questions efficiently.",
    icon: MessageSquare,
  },
  {
    title: "Improve Our Website",
    description:
      "Website usage data helps us analyze visitor behavior, improve performance, enhance user experience, and optimize our services.",
    icon: TrendingUp,
  },
  {
    title: "Security & Fraud Prevention",
    description:
      "Information may be used to protect our systems, prevent unauthorized access, detect fraud, and maintain the security of our services.",
    icon: ShieldCheck,
  },
  {
    title: "Service Updates",
    description:
      "With your consent, we may send important updates, project notifications, newsletters, and information about our services.",
    icon: Bell,
  },
  {
    title: "Legal Compliance",
    description:
      "We may process personal information when necessary to comply with applicable laws, regulations, legal requests, or contractual obligations.",
    icon: FileCheck,
  },
];

export default function HowWeUseInformation() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="how-we-use-heading"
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
            Information Usage
          </span>

          <h2
            id="how-we-use-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            How We Use Your Information
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Desai Systems uses the information we collect to deliver our
            services, communicate with clients, improve our website, enhance
            customer experience, maintain security, and comply with legal
            obligations. We only use your information for legitimate business
            purposes.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {usage.map((item) => {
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
            Responsible Data Usage
          </h3>

          <p className="mt-4 leading-8 text-gray-600">
            We never sell your personal information. Your data is used only to
            provide requested services, improve our solutions, communicate with
            you, maintain security, and fulfill legal or contractual
            requirements. We are committed to handling your information
            responsibly and transparently.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Learn how Desai Systems uses personal information for software
          development services, project communication, website improvement,
          customer support, security, analytics, legal compliance, cloud
          services, and digital transformation solutions.
        </div>
      </Container>
    </section>
  );
}