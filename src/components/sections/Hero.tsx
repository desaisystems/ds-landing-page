import Link from "next/link";
import Container from "@/components/layout/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-blue-50 py-8 sm:py-12 lg:py-24">
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge */}
          <span
            className="inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold sm:px-5 sm:py-2 sm:text-sm"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            🚀 Trusted Software Development Company
          </span>

          {/* Heading */}
          <h1
            className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ color: "var(--ds-desai)" }}
          >
            We Build
            <br />
            <span style={{ color: "var(--ds-systems)" }}>
              Digital Experiences
            </span>
            <br />
            That Scale.
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-3xl px-2 text-base leading-7 text-gray-600 sm:mt-6 sm:text-lg sm:leading-8">
            Desai Systems delivers custom software, web applications, mobile
            apps, cloud solutions, AI-powered products, and enterprise systems
            that help businesses innovate, automate, and grow faster.
          </p>

          {/* CTA */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl px-8 py-3.5 font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: "var(--ds-systems)" }}
            >
              Get a Free Quote
            </Link>

           
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {" "}
            {[
              "Web Applications",
              "Mobile Apps",
              "AI Solutions",
              "Cloud",
              "UI/UX Design",
              "Enterprise Software",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:border-[var(--ds-systems)] hover:bg-[rgba(1,75,184,0.06)] hover:text-[var(--ds-systems)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
