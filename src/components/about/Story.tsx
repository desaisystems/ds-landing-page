import Container from "@/components/layout/Container";
import { Target, Lightbulb, ShieldCheck } from "lucide-react";

export default function Story() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left */}
          <div>
            <span
              className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
              style={{
                backgroundColor: "rgba(1,75,184,0.08)",
                color: "var(--ds-systems)",
              }}
            >
              Our Story
            </span>

            <h2
              className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
              style={{ color: "var(--ds-desai)" }}
            >
              Transforming Ideas Into Powerful Digital Solutions
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Desai Systems was founded with a simple vision — helping
              businesses embrace technology through innovative, scalable, and
              future-ready software solutions. We believe technology should make
              businesses more efficient, more competitive, and easier to grow.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Our team develops custom software, modern websites, mobile
              applications, AI-powered solutions, enterprise platforms, and
              cloud-based systems tailored to each client's unique business
              requirements. Every solution we build focuses on quality,
              performance, security, and long-term success.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Whether you're a startup building your first product or an
              enterprise modernizing existing systems, Desai Systems is committed
              to delivering reliable technology that drives measurable business
              growth.
            </p>
          </div>

          {/* Right */}
          <div className="grid gap-6">
            {[
              {
                icon: Target,
                title: "Business-Focused Development",
                desc: "Every solution is designed around real business goals, ensuring measurable outcomes and long-term value.",
              },
              {
                icon: Lightbulb,
                title: "Innovation & Creativity",
                desc: "We leverage modern technologies including AI, cloud computing, and scalable architectures to build future-ready products.",
              },
              {
                icon: ShieldCheck,
                title: "Quality & Reliability",
                desc: "From planning to deployment, we prioritize clean code, security, performance, and exceptional user experience.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl"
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
                    className="mt-5 text-xl font-bold"
                    style={{ color: "var(--ds-desai)" }}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems is a software development company providing custom
          software development, web development, mobile application development,
          enterprise software, SaaS development, AI solutions, cloud computing,
          digital transformation, software consulting, UI/UX design, API
          development, and scalable technology solutions for businesses
          worldwide.
        </div>
      </Container>
    </section>
  );
}