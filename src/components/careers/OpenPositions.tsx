import Link from "next/link";
import Container from "@/components/layout/Container";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";

export default function OpenPositions() {
  return (
    <section
      id="open-positions"
      aria-labelledby="open-positions-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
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
            Careers
          </span>

          <h2
            id="open-positions-heading"
            className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Current Career Opportunities
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600">
            We're always looking for talented software developers, designers,
            AI engineers, and technology enthusiasts. While we don't have any
            active openings at the moment, we'd love to hear from you.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-gray-200 bg-blue-50 p-10 text-center shadow-sm">
          <div
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: "rgba(1,75,184,0.10)",
            }}
          >
            <BriefcaseBusiness
              size={30}
              style={{ color: "var(--ds-systems)" }}
            />
          </div>

          <h3
            className="mt-6 text-2xl font-bold"
            style={{ color: "var(--ds-desai)" }}
          >
            No Current Openings
          </h3>

          <p className="mt-4 leading-8 text-gray-600">
            We don't have any active job openings right now. However, we're
            continuously growing and regularly hire talented professionals for
            software development, web development, mobile app development, AI,
            UI/UX design, DevOps, QA, and other technology roles.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            If you're passionate about building innovative digital products,
            feel free to send us your resume. We'll keep your profile on file
            and reach out when a suitable opportunity becomes available.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--ds-systems)" }}
          >
            Submit Your Resume
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Careers at Desai Systems. Currently there are no open software
          developer jobs. We welcome resumes from frontend developers, backend
          developers, full-stack developers, Flutter developers, React
          developers, Node.js developers, AI engineers, DevOps engineers,
          UI/UX designers, QA engineers, and software professionals interested
          in future career opportunities.
        </div>
      </Container>
    </section>
  );
}