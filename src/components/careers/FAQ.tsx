"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Do you hire freshers?",
    a: "Yes. We welcome applications from freshers with strong programming fundamentals, internships, personal projects, or open-source contributions.",
  },
  {
    q: "Is remote work available?",
    a: "Yes. Depending on the role, we offer remote, hybrid, and on-site opportunities for qualified candidates.",
  },
  {
    q: "What technologies does Desai Systems use?",
    a: "Our team works with React, Next.js, Node.js, TypeScript, Flutter, MongoDB, PostgreSQL, Docker, cloud platforms, AI technologies, and modern software development tools.",
  },
  {
    q: "How long does the hiring process take?",
    a: "The hiring process typically takes between one and two weeks depending on the position and interview availability.",
  },
  {
    q: "Can I apply even if there are no open positions?",
    a: "Absolutely. You can submit your resume through our contact page, and we'll reach out when a suitable opportunity becomes available.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="bg-blue-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="faq-heading"
    >
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: "rgba(1,75,184,0.08)",
              color: "var(--ds-systems)",
            }}
          >
            FAQs
          </span>

          <h2
            id="faq-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Find answers to common questions about careers, hiring,
            internships, remote work, and software development opportunities at
            Desai Systems.
          </p>
        </div>

        {/* Accordion */}
        <div className="mx-auto mt-14 max-w-4xl space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:border-[var(--ds-systems)] hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <h3
                    className="pr-4 text-lg font-bold"
                    style={{ color: "var(--ds-desai)" }}
                  >
                    {faq.q}
                  </h3>

                  <ChevronDown
                    size={22}
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-8 text-gray-600">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* SEO */}
        <div className="sr-only">
          Frequently asked questions about careers at Desai Systems including
          software developer jobs, internships, fresher hiring, remote work,
          Flutter jobs, React developer careers, AI engineer opportunities,
          hiring process, and software engineering careers.
        </div>
      </Container>
    </section>
  );
}