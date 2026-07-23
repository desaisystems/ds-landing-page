import Container from "@/components/layout/Container";
import {
  Cookie,
  BarChart3,
  Settings,
  ShieldCheck,
  Clock,
  Globe,
} from "lucide-react";

const cookies = [
  {
    title: "Essential Cookies",
    description:
      "These cookies are necessary for the website to function properly, enabling core features such as page navigation, security, and accessibility.",
    icon: Cookie,
  },
  {
    title: "Analytics Cookies",
    description:
      "Analytics cookies help us understand how visitors interact with our website so we can improve performance, usability, and overall user experience.",
    icon: BarChart3,
  },
  {
    title: "Preference Cookies",
    description:
      "These cookies remember your preferences and settings to provide a more personalized browsing experience during future visits.",
    icon: Settings,
  },
  {
    title: "Security Cookies",
    description:
      "Security-related cookies help protect our website against malicious activity, unauthorized access, and fraudulent behavior.",
    icon: ShieldCheck,
  },
  {
    title: "Session Cookies",
    description:
      "Temporary session cookies are automatically deleted when you close your browser and help maintain secure browsing sessions.",
    icon: Clock,
  },
  {
    title: "Third-Party Cookies",
    description:
      "Some trusted third-party services integrated into our website may use cookies to provide analytics, functionality, or embedded content.",
    icon: Globe,
  },
];

export default function Cookies() {
  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="cookies-heading"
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
            Cookies
          </span>

          <h2
            id="cookies-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Cookies & Tracking Technologies
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Desai Systems uses cookies and similar technologies to enhance your
            browsing experience, improve website performance, analyze visitor
            behavior, and provide secure, reliable services. Cookies are small
            text files stored on your device that help our website function
            effectively.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cookies.map((item) => {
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
            Managing Cookies
          </h3>

          <p className="mt-4 leading-8 text-gray-600">
            Most web browsers allow you to control, disable, or delete cookies
            through your browser settings. Please note that disabling certain
            cookies may affect the functionality and performance of our website
            and some features may not work as intended.
          </p>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Learn how Desai Systems uses cookies, analytics cookies, security
          cookies, session cookies, preference cookies, website tracking
          technologies, browser cookies, and third-party cookies to improve
          website functionality, security, and user experience.
        </div>
      </Container>
    </section>
  );
}