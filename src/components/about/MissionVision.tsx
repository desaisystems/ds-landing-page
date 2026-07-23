import Container from "@/components/layout/Container";
import { Target, Eye, HeartHandshake } from "lucide-react";

export default function MissionVision() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            Our Purpose
          </span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Mission, Vision & Core Values
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            At Desai Systems, our mission is to build innovative software
            solutions that help businesses grow, automate operations, and
            embrace digital transformation through modern technology.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {/* Mission */}
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl">
            <div
              className="inline-flex rounded-2xl p-4"
              style={{
                backgroundColor: "rgba(1,75,184,0.08)",
              }}
            >
              <Target
                size={30}
                style={{ color: "var(--ds-systems)" }}
              />
            </div>

            <h3
              className="mt-6 text-2xl font-bold"
              style={{ color: "var(--ds-desai)" }}
            >
              Our Mission
            </h3>

            <p className="mt-4 leading-8 text-gray-600">
              To empower startups, businesses, and enterprises with reliable,
              scalable, and high-quality software solutions that solve real
              business challenges while creating long-term value through
              innovation and technology.
            </p>
          </div>

          {/* Vision */}
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl">
            <div
              className="inline-flex rounded-2xl p-4"
              style={{
                backgroundColor: "rgba(1,75,184,0.08)",
              }}
            >
              <Eye
                size={30}
                style={{ color: "var(--ds-systems)" }}
              />
            </div>

            <h3
              className="mt-6 text-2xl font-bold"
              style={{ color: "var(--ds-desai)" }}
            >
              Our Vision
            </h3>

            <p className="mt-4 leading-8 text-gray-600">
              To become a globally trusted software development company known
              for delivering innovative digital products, AI-powered solutions,
              enterprise software, and exceptional customer experiences.
            </p>
          </div>

          {/* Values */}
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl">
            <div
              className="inline-flex rounded-2xl p-4"
              style={{
                backgroundColor: "rgba(1,75,184,0.08)",
              }}
            >
              <HeartHandshake
                size={30}
                style={{ color: "var(--ds-systems)" }}
              />
            </div>

            <h3
              className="mt-6 text-2xl font-bold"
              style={{ color: "var(--ds-desai)" }}
            >
              Our Values
            </h3>

            <p className="mt-4 leading-8 text-gray-600">
              Integrity, innovation, collaboration, transparency, continuous
              learning, customer success, and delivering excellence are the
              values that guide every project and every partnership we build.
            </p>
          </div>
        </div>

        {/* Bottom Highlights */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          {[
            "Innovation",
            "Integrity",
            "Customer Success",
            "Quality First",
            "Scalable Solutions",
            "Long-Term Partnerships",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-medium text-gray-700"
            >
              {item}
            </span>
          ))}
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems mission is to deliver custom software development, web
          development, mobile application development, AI solutions, SaaS
          development, enterprise software, cloud applications, and digital
          transformation services with innovation, integrity, quality, and
          customer success.
        </div>
      </Container>
    </section>
  );
}