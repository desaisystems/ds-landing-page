"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What software development services does Desai Systems offer?",
    answer:
      "We provide custom software development, web development, mobile app development, enterprise software, SaaS development, CRM, ERP, AI-powered solutions, cloud applications, UI/UX design, and software maintenance services.",
  },
  {
    question: "How much does custom software development cost?",
    answer:
      "The cost depends on your project requirements, features, technology stack, and timeline. We provide a free consultation and detailed quotation based on your business needs.",
  },
  {
    question: "How long does it take to develop a website or mobile app?",
    answer:
      "Development timelines vary based on project complexity. Small websites may take 2–4 weeks, while enterprise software and mobile applications typically require several months.",
  },
  {
    question: "Do you develop software for startups and enterprises?",
    answer:
      "Yes. We work with startups, small businesses, and large enterprises by building scalable software solutions that grow alongside your business.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "Our team works with React, Next.js, Node.js, TypeScript, Flutter, MongoDB, PostgreSQL, Docker, Python, and other modern technologies to build secure and scalable software.",
  },
  {
    question: "Do you provide maintenance and support after launch?",
    answer:
      "Absolutely. We offer ongoing maintenance, bug fixes, performance optimization, feature enhancements, security updates, and long-term technical support.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="faq-heading"
    >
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
            Frequently Asked Questions
          </span>

          <h2
            id="faq-heading"
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Frequently Asked Questions About Our Software Development Services
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Learn more about our custom software development, web development,
            mobile app development, AI solutions, SaaS platforms, enterprise
            software, cloud development, pricing, timelines, technology stack,
            and long-term software maintenance services.
          </p>
        </div>

        {/* FAQ */}
        <div
          className="mx-auto mt-12 max-w-4xl space-y-4"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          {" "}
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
                aria-expanded={open === index}
              >
                <span
                  itemProp="name"
                  className="text-lg font-semibold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {faq.question}
                </span>

                <ChevronDown
                  size={22}
                  className={`transition-transform duration-300 ${
                    open === index ? "rotate-180" : ""
                  }`}
                  style={{ color: "var(--ds-systems)" }}
                />
              </button>

              {open === index && (
                <div
                  className="border-t border-gray-100 px-6 py-5"
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  {" "}
                  <p className="leading-7 text-gray-600" itemProp="text">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
        

        {/* SEO */}
        <div className="sr-only">
          Frequently asked questions about custom software development, web
          development, mobile app development, enterprise software, SaaS
          development, CRM, ERP, AI software, cloud applications, software
          development cost, software development company, and software
          maintenance services.
        </div>
      </Container>
    </section>
  );
}
