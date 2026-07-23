import Container from "@/components/layout/Container";
import {
  User,
  Mail,
  Phone,
  Building2,
  Globe,
  FileText,
} from "lucide-react";

const information = [
  {
    title: "Personal Information",
    description:
      "Information such as your name, company name, email address, phone number, and other contact details that you voluntarily provide.",
    icon: User,
  },
  {
    title: "Contact Details",
    description:
      "Information submitted through our contact forms, consultation requests, support inquiries, or email communications.",
    icon: Mail,
  },
  {
    title: "Business Information",
    description:
      "Project requirements, organization details, business goals, and service-related information shared during discussions.",
    icon: Building2,
  },
  {
    title: "Technical Information",
    description:
      "Device information, browser type, operating system, IP address, and website usage data collected automatically.",
    icon: Globe,
  },
  {
    title: "Communication Records",
    description:
      "Records of conversations, emails, meeting requests, project discussions, and customer support interactions.",
    icon: Phone,
  },
  {
    title: "Project Documents",
    description:
      "Documents, files, specifications, and other information you choose to share for software development or consulting purposes.",
    icon: FileText,
  },
];

export default function InformationCollected() {
  return (
    <section
      className="bg-blue-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="information-collected-heading"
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
            Information We Collect
          </span>

          <h2
            id="information-collected-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Information We Collect
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            To provide our software development services and improve your
            experience, Desai Systems may collect certain personal, business,
            and technical information. We only collect information that is
            necessary to communicate with you, deliver our services, and improve
            our website.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {information.map((item) => {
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
            Information You Choose to Provide
          </h3>

          <p className="mt-5 leading-8 text-gray-600">
            You are free to decide what information you share with us. Most of
            the personal information we collect is voluntarily provided when you
            fill out our contact forms, request a quote, apply for careers,
            subscribe to updates, or communicate with our team regarding your
            software development requirements.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Learn what information Desai Systems collects including personal
          information, contact details, project requirements, website analytics,
          business information, technical information, communication records,
          software development inquiries, and customer support information.
        </div>
      </Container>
    </section>
  );
}