"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What software development services does Desai Systems offer?",
    answer:
      "We provide web development, mobile application development, AI & machine learning solutions, cloud services, UI/UX design, CMS development, e-commerce development, CRM & ERP solutions, SaaS product development, and custom software development tailored to your business needs.",
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "Our team works with modern technologies including React, Next.js, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL, MySQL, React Native, Flutter, AWS, Google Cloud, Docker, and AI technologies to build scalable digital products.",
  },
  {
    question: "Do you build custom software for startups and enterprises?",
    answer:
      "Yes. We work with startups, SMEs, and enterprise organizations, delivering everything from MVPs and SaaS platforms to enterprise applications, CRM systems, ERP solutions, and business automation software.",
  },
  {
    question: "How long does a software development project take?",
    answer:
      "Project timelines depend on complexity, required features, and integrations. After understanding your requirements, we provide a detailed project roadmap, milestones, and estimated delivery schedule.",
  },
  {
    question: "Do you provide maintenance and support after launch?",
    answer:
      "Absolutely. We offer ongoing maintenance, performance optimization, bug fixes, feature enhancements, cloud management, security updates, and technical support after deployment.",
  },
  {
    question: "How do I get started with my project?",
    answer:
      "Simply contact our team through the Contact page or request a quote. We'll schedule a consultation, understand your business objectives, discuss technical requirements, and prepare a tailored solution with a detailed proposal.",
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
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Have Questions? We've Got Answers
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Find answers to some of the most common questions about our software
            development services, technologies, project process, and ongoing
            support.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-4xl space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-gray-50"
              >
                <h3
                  className="text-lg font-semibold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {faq.question}
                </h3>

                <ChevronDown
                  size={22}
                  className={`transition-transform duration-300 ${
                    open === index ? "rotate-180" : ""
                  }`}
                  style={{ color: "var(--ds-systems)" }}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ${
                  open === index
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-gray-200 px-6 py-5">
                    <p className="leading-7 text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SEO */}
        <div className="sr-only">
          Frequently asked questions about Desai Systems including custom
          software development, web development, mobile app development, AI
          solutions, cloud services, SaaS development, project timelines,
          technologies, maintenance, and support.
        </div>
      </Container>
    </section>
  );
}