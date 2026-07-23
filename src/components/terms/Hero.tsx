import Container from "@/components/layout/Container";
import { ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="terms-heading"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-50 opacity-70 blur-3xl" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-4xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            <ShieldCheck size={16} />
            Legal Information
          </span>

          <h1
            id="terms-heading"
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Terms &{" "}
            <span style={{ color: "var(--ds-systems)" }}>Conditions</span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl">
            These Terms and Conditions govern your access to and use of the
            Desai Systems website, software development services, mobile
            application development, web development, AI solutions, cloud
            services, and all related digital products. By using our services,
            you agree to comply with these terms.
          </p>

          {/* Highlights */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {[
              "Professional Services",
              "Transparent Policies",
              "Secure Collaboration",
              "Intellectual Property Protection",
              "Client-Focused Agreements",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-gray-700"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 px-6 py-5">
            <p className="text-sm font-medium text-gray-700">
              <span style={{ color: "var(--ds-systems)" }}>Last Updated:</span>{" "}
              July 23, 2026
            </p>
          </div>

          {/* SEO */}
          <div className="sr-only">
            Read the official Terms and Conditions of Desai Systems regarding
            software development services, web development, mobile application
            development, AI solutions, cloud services, payments, intellectual
            property, confidentiality, project delivery, and client
            responsibilities.
          </div>
        </div>
      </Container>
    </section>
  );
}
