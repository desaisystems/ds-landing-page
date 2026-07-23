import Container from "@/components/layout/Container";
import {
  CalendarClock,
  RefreshCw,
  Bell,
  FileText,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const updates = [
  {
    title: "Policy Revisions",
    description:
      "We may update this Privacy Policy from time to time to reflect changes in our services, legal requirements, or business practices.",
    icon: RefreshCw,
  },
  {
    title: "Latest Version",
    description:
      "The most recent version of this Privacy Policy will always be published on this page for your reference.",
    icon: FileText,
  },
  {
    title: "Effective Date",
    description:
      "Each update includes an effective date so you can easily identify when changes were made.",
    icon: CalendarClock,
  },
  {
    title: "Important Notifications",
    description:
      "For significant policy changes, we may notify users through our website, email, or other appropriate communication channels.",
    icon: Bell,
  },
  {
    title: "Continued Use",
    description:
      "By continuing to use our website or services after updates become effective, you acknowledge and accept the revised Privacy Policy.",
    icon: CheckCircle2,
  },
  {
    title: "Our Commitment",
    description:
      "Desai Systems remains committed to transparency and protecting your personal information whenever policy changes occur.",
    icon: ShieldCheck,
  },
];

export default function PolicyUpdates() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="policy-updates-heading"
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
            Policy Updates
          </span>

          <h2
            id="policy-updates-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Changes to This Privacy Policy
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            As our services evolve and privacy regulations change, we may
            periodically update this Privacy Policy. We encourage you to review
            this page regularly to stay informed about how your information is
            collected, used, and protected.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {updates.map((item) => {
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
            Last Updated
          </h3>

          <p className="mt-4 leading-8 text-gray-600">
            We recommend reviewing this Privacy Policy periodically to stay
            informed about any updates. The latest version published on this
            page supersedes all previous versions and becomes effective from
            the stated update date.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Learn about updates to the Desai Systems Privacy Policy, including
          policy revisions, effective dates, user notifications, privacy law
          compliance, software development services, website usage, and data
          protection practices.
        </div>
      </Container>
    </section>
  );
}