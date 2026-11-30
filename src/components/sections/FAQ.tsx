"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { ChevronDown } from "lucide-react";
import { siteCopy } from "@/data/content/home";


const faqs = [
  {
    question: siteCopy["components_sections_FAQ"]["property_question_001"],
    answer:
      siteCopy["components_sections_FAQ"]["property_answer_002"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_003"],
    answer:
      siteCopy["components_sections_FAQ"]["property_answer_004"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_005"],
    answer:
      siteCopy["components_sections_FAQ"]["property_answer_006"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_007"],
    answer:
      siteCopy["components_sections_FAQ"]["property_answer_008"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_009"],
    answer:
      siteCopy["components_sections_FAQ"]["property_answer_010"],
  },
  {
    question: siteCopy["components_sections_FAQ"]["property_question_011"],
    answer:
      siteCopy["components_sections_FAQ"]["property_answer_012"],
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
            {siteCopy["components_sections_FAQ"]["text_013"]}</span>

          <h2
            id="faq-heading"
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_sections_FAQ"]["text_014"]}</h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            {siteCopy["components_sections_FAQ"]["text_015"]}</p>
        </div>

        {/* FAQ */}
        <div
          className="mx-auto mt-12 max-w-4xl space-y-4"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          {siteCopy["components_sections_FAQ"]["expression_016"]}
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
                  {siteCopy["components_sections_FAQ"]["expression_017"]}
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
          {siteCopy["components_sections_FAQ"]["text_018"]}</div>
      </Container>
    </section>
  );
}
