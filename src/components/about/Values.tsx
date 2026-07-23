import Container from "@/components/layout/Container";
import {
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Rocket,
  Users,
  Target,
} from "lucide-react";

const values = [
  {
    title: "Innovation",
    description:
      "We embrace modern technologies and creative thinking to build future-ready software solutions that help businesses stay ahead.",
    icon: Lightbulb,
  },
  {
    title: "Integrity",
    description:
      "Honesty, transparency, and accountability guide every project, partnership, and decision we make.",
    icon: ShieldCheck,
  },
  {
    title: "Client Success",
    description:
      "Our clients' success is our priority. We build reliable software that creates measurable business value.",
    icon: Target,
  },
  {
    title: "Collaboration",
    description:
      "Great products are created through teamwork, communication, and strong partnerships with our clients.",
    icon: Users,
  },
  {
    title: "Continuous Growth",
    description:
      "We continuously learn, improve, and adopt emerging technologies to deliver exceptional digital experiences.",
    icon: Rocket,
  },
  {
    title: "Commitment",
    description:
      "We are committed to delivering high-quality software on time while maintaining the highest professional standards.",
    icon: HeartHandshake,
  },
];

export default function Values() {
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
            Our Core Values
          </span>

          <h2
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Values That Drive Everything We Build
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            At Desai Systems, our values shape every decision we make. They
            define how we collaborate, innovate, and deliver high-quality
            software solutions that create lasting value for businesses around
            the world.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={30}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {value.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl border border-blue-100 bg-blue-50 p-10 text-center">
          <h3
            className="text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            Building Long-Term Relationships
          </h3>

          <p className="mx-auto mt-5 max-w-4xl text-lg leading-8 text-gray-600">
            We believe successful software development goes beyond writing code.
            It requires trust, innovation, collaboration, and a commitment to
            helping our clients achieve their business goals through technology.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {[
            "Innovation",
            "Integrity",
            "Quality",
            "Transparency",
            "Customer Success",
            "Continuous Learning",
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
          Desai Systems follows strong core values including innovation,
          integrity, customer success, collaboration, continuous learning,
          quality software development, transparency, and long-term technology
          partnerships for startups, businesses, and enterprises worldwide.
        </div>
      </Container>
    </section>
  );
}