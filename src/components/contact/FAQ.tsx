"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How quickly will you respond to my inquiry?",
    a: "We usually respond within one business day. For urgent project inquiries, our team aims to reply as quickly as possible.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. Desai Systems works with startups, businesses, and enterprises worldwide through remote collaboration and online meetings.",
  },
  {
    q: "Can you build custom software for my business?",
    a: "Absolutely. We specialize in custom software development tailored to your business requirements, workflows, and long-term goals.",
  },
  {
    q: "What services does Desai Systems provide?",
    a: "We provide custom software development, web development, mobile app development, AI solutions, SaaS development, UI/UX design, cloud solutions, API development, and software consulting.",
  },
  {
    q: "Can I request a free project consultation?",
    a: "Yes. We offer a free initial consultation to understand your project requirements and recommend the best technical approach.",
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
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="contact-faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <Container>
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
            id="contact-faq-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Find answers to common questions about our software development
            services, project process, pricing, and consultation.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-4xl space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:border-[var(--ds-systems)]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? -1 : index)
                  }
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <h3
                    className="text-lg font-bold"
                    style={{ color: "var(--ds-desai)" }}
                  >
                    {faq.q}
                  </h3>

                  <ChevronDown
                    size={22}
                    className={`transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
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
          Frequently asked questions about contacting Desai Systems including
          custom software development, web development, mobile application
          development, AI solutions, SaaS development, consultation, pricing,
          project timelines, and international software development services.
        </div>
      </Container>
    </section>
  );
}