import Container from "@/components/layout/Container";
import { ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="privacy-heading"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-50 opacity-70 blur-3xl" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-5xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            <ShieldCheck size={16} />
            Privacy Policy
          </span>

          <h1
            id="privacy-heading"
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Your Privacy
            <span
              className="block"
              style={{ color: "var(--ds-systems)" }}
            >
              Matters to Us
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl">
            At <strong>Desai Systems</strong>, we are committed to protecting
            your privacy and safeguarding your personal information. This
            Privacy Policy explains how we collect, use, store, and protect
            your data when you visit our website or use our software
            development, web development, mobile app development, AI solutions,
            cloud services, and consulting services.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {[
              "Data Protection",
              "Secure Communication",
              "Transparent Practices",
              "GDPR Friendly",
              "Privacy First",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-gray-700"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm text-gray-600">
            <strong style={{ color: "var(--ds-desai)" }}>
              Last Updated:
            </strong>{" "}
            July 23, 2026
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-sm leading-7 text-gray-500">
            By accessing or using the Desai Systems website, you acknowledge
            that you have read and understood this Privacy Policy and agree to
            the collection and use of information in accordance with the
            practices described below.
          </p>
        </div>
      </Container>
    </section>
  );
}