"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { Send } from "lucide-react";
import CustomSelect from "@/components/ui/CustomSelect";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState("Custom Software Development");
  const [budget, setBudget] = useState("Less than ₹50,000");

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.send(
        "service_t0rrr4a",
        "template_5946o9s",
        {
          name: form.name,
          company: form.company,
          email: form.email,
          phone: form.phone,
          service,
          budget,
          message: form.message,
          time: new Date().toLocaleString(),
        },
        "OHaSVAUaCbEd-plOP",
      );

      alert("Thank you! We'll get back to you shortly.");

      setForm({
        name: "",
        company: "",
        email: "",
        phone: "",
        message: "",
      });

      setService("Custom Software Development");
      setBudget("Less than ₹50,000");
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact-form"
      className="bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="contact-form-heading"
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
            Get In Touch
          </span>

          <h2
            id="contact-form-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Tell Us About Your Project
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Complete the form below and our team will contact you within one
            business day to discuss your project requirements.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-5xl rounded-3xl border border-gray-200 bg-white p-8 shadow-lg lg:p-12">
          <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-semibold">Full Name *</label>

              <input
                required
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Company Name</label>

              <input
                name="company"
                type="text"
                value={form.company}
                onChange={handleChange}
                placeholder="ABC Pvt Ltd"
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Email Address *
              </label>

              <input
                required
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Phone Number</label>

              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div>
              <CustomSelect
                label="Service Required"
                value={service}
                onChange={setService}
                options={[
                  "Custom Software Development",
                  "Web Development",
                  "Mobile App Development",
                  "AI Solutions",
                  "UI/UX Design",
                  "Cloud & DevOps",
                  "Other",
                ]}
              />
            </div>

            <div>
              <CustomSelect
                label="Estimated Budget"
                value={budget}
                onChange={setBudget}
                options={[
                  "Less than ₹50,000",
                  "₹50,000 – ₹2,00,000",
                  "₹2,00,000 – ₹10,00,000",
                  "Above ₹10,00,000",
                ]}
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold">
                Project Details *
              </label>

              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={6}
                placeholder="Tell us about your project..."
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl px-8 py-4 font-semibold text-white transition hover:opacity-90 disabled:opacity-70"
                style={{
                  backgroundColor: "var(--ds-systems)",
                }}
              >
                <Send size={18} />

                {loading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>

        <div className="sr-only">
          Contact Desai Systems for software development, custom software,
          website development, mobile app development, SaaS development, AI
          solutions, UI UX design, cloud services, software consulting and
          enterprise software development.
        </div>
      </Container>
    </section>
  );
}
