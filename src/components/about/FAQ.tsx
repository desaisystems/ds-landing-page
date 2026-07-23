"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What does Desai Systems specialize in?",
    a: "Desai Systems specializes in custom software development, web application development, mobile app development, AI solutions, SaaS platforms, cloud applications, UI/UX design, and enterprise software tailored to business needs.",
  },
  {
    q: "Which industries do you serve?",
    a: "We build software solutions for healthcare, finance, education, e-commerce, manufacturing, logistics, hospitality, real estate, startups, and enterprises across multiple industries.",
  },
  {
    q: "Do you develop custom software for startups?",
    a: "Yes. We partner with startups to design, develop, launch, and scale custom digital products including MVPs, SaaS platforms, mobile apps, and web applications.",
  },
  {
    q: "What technologies do you use?",
    a: "Our team works with React, Next.js, Node.js, TypeScript, Flutter, MongoDB, PostgreSQL, Docker, cloud platforms, AI technologies, APIs, and other modern software development tools.",
  },
  {
    q: "Can you modernize existing software?",
    a: "Absolutely. We help businesses modernize legacy applications, improve performance, migrate to the cloud, redesign user experiences, and integrate modern technologies.",
  },
  {
    q: "How do I get started with Desai Systems?",
    a: "Simply contact our team through the Contact page. We'll discuss your requirements, understand your goals, and recommend the best technology solution for your business.",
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
      className="bg-blue-50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="about-faq-heading"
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
            id="about-faq-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Learn more about Desai Systems, our software development services,
            technologies, industries, and how we help businesses build
            world-class digital solutions.
          </p>
        </div>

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
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between p-7 text-left"
                >
                  <h3
                    className="pr-6 text-lg font-bold sm:text-xl"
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
                    <p className="px-7 pb-7 leading-8 text-gray-600">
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
          Frequently asked questions about Desai Systems, including custom
          software development, website development, mobile app development,
          enterprise software, AI solutions, cloud services, SaaS platforms,
          software modernization, digital transformation, and technology
          consulting.
        </div>
      </Container>
    </section>
  );
}