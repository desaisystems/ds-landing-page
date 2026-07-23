"use client";
import Container from "@/components/layout/Container";
import {
  Mail,
  Phone,
  MapPin,
  Clock3,
  MessageCircleMore,
  Globe,
} from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const contactDetails = [
  {
    title: "Email Us",
    value: "hello@desaisystems.com",
    href: "mailto:hello@desaisystems.com",
    description: "Send us your project requirements anytime.",
    icon: Mail,
  },
  {
    title: "Call Us",
    value: "+91 81600 26509",
    href: "tel:+918160026509",
    description: "Speak directly with our software experts.",
    icon: Phone,
  },
  {
    title: "Location",
    value: "India",
    href: "/contact",
    description: "Serving clients across the globe remotely.",
    icon: MapPin,
  },
  {
    title: "Business Hours",
    value: "Mon – Sat",
    href: "/contact",
    description: "9:00 AM – 6:00 PM (IST)",
    icon: Clock3,
  },
];

export default function ContactInfo() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="contact-info-heading"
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
            Contact Information
          </span>

          <h2
            id="contact-info-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            We're Ready to Help
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Whether you're planning a new software product, scaling an existing
            platform, or exploring AI-powered solutions, our team is ready to
            discuss your project.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4 transition-all duration-300 group-hover:bg-[var(--ds-systems)]"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={30}
                    className="transition-colors duration-300 group-hover:text-white"
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-6 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {item.title}
                </h3>

                <p className="mt-3 break-words text-lg font-semibold text-gray-800">
                  {item.value}
                </p>

                <p className="mt-3 leading-7 text-gray-600">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Additional Contact Card */}
        <div
          className="mt-12 rounded-3xl p-8 text-white lg:p-10"
          style={{ backgroundColor: "var(--ds-systems)" }}
        >
          <div className="grid gap-10 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <MessageCircleMore size={28} />
                <h3 className="text-2xl font-bold">
                  Let's Discuss Your Project
                </h3>
              </div>

              <p className="mt-5 leading-8 text-blue-100">
                From startups to enterprises, we build secure, scalable, and
                modern digital products tailored to your business goals.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Globe size={20} />
                <span>Worldwide Remote Services</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={20} />
                <span>hello@desaisystems.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={20} />
                <span>+91 81600 26509</span>
              </div>
            </div>

            <div className="flex items-center justify-start lg:justify-end">
              <button
                type="button"
                onClick={() => {
                  document.getElementById("contact-form")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold transition hover:bg-gray-100 cursor-pointer"
                style={{ color: "var(--ds-systems)" }}
              >
                Start Your Project
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Contact Desai Systems for custom software development, web
          development, mobile application development, AI solutions, cloud
          services, SaaS development, enterprise software, UI/UX design,
          software consulting, and digital transformation services.
        </div>
      </Container>
    </section>
  );
}
