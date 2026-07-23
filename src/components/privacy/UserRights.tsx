import Container from "@/components/layout/Container";
import {
  ShieldCheck,
  Eye,
  Pencil,
  Trash2,
  Download,
  Ban,
} from "lucide-react";

const rights = [
  {
    title: "Access Your Data",
    description:
      "You may request access to the personal information we hold about you at any time.",
    icon: Eye,
  },
  {
    title: "Update Information",
    description:
      "If your personal information is inaccurate or incomplete, you may request that we update or correct it.",
    icon: Pencil,
  },
  {
    title: "Delete Your Data",
    description:
      "You may request the deletion of your personal information, subject to legal or contractual obligations.",
    icon: Trash2,
  },
  {
    title: "Request a Copy",
    description:
      "You can request a copy of the personal information we maintain about you in a commonly used format.",
    icon: Download,
  },
  {
    title: "Object to Processing",
    description:
      "You may object to or restrict the processing of your personal information where permitted by applicable laws.",
    icon: Ban,
  },
  {
    title: "Privacy Protection",
    description:
      "We are committed to respecting your privacy rights and handling all requests fairly, securely, and transparently.",
    icon: ShieldCheck,
  },
];

export default function UserRights() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="user-rights-heading"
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
            Your Rights
          </span>

          <h2
            id="user-rights-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Your Privacy Rights
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Desai Systems respects your privacy and provides you with control
            over your personal information. Depending on applicable laws, you
            may exercise the following rights regarding the data we collect and
            process.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rights.map((right) => {
            const Icon = right.icon;

            return (
              <div
                key={right.title}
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
                  {right.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {right.description}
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
            Exercise Your Rights
          </h3>

          <p className="mt-4 leading-8 text-gray-600">
            If you would like to access, update, correct, or delete your
            personal information, or if you have any concerns about how your
            data is processed, please contact our team. We will review and
            respond to your request as quickly as reasonably possible in
            accordance with applicable privacy laws.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Learn about your privacy rights at Desai Systems including access to
          personal information, data correction, deletion requests, data
          portability, processing restrictions, GDPR rights, and privacy
          protection.
        </div>
      </Container>
    </section>
  );
}