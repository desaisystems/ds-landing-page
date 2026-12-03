"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { ChevronDown } from "lucide-react";
import { siteCopy } from "@/data/content/services";


const faqs = [
  {
    question: siteCopy["components_services_FAQ"]["property_question_001"],
    answer:
      siteCopy["components_services_FAQ"]["property_answer_002"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_003"],
    answer:
      siteCopy["components_services_FAQ"]["property_answer_004"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_005"],
    answer:
      siteCopy["components_services_FAQ"]["property_answer_006"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_007"],
    answer:
      siteCopy["components_services_FAQ"]["property_answer_008"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_009"],
    answer:
      siteCopy["components_services_FAQ"]["property_answer_010"],
  },
  {
    question: siteCopy["components_services_FAQ"]["property_question_011"],
    answer:
      siteCopy["components_services_FAQ"]["property_answer_012"],
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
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
            {siteCopy["components_services_FAQ"]["text_013"]}</span>

          <h2
            id="faq-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_services_FAQ"]["text_014"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_services_FAQ"]["text_015"]}</p>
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
          {siteCopy["components_services_FAQ"]["text_016"]}</div>
      </Container>
    </section>
  );
}