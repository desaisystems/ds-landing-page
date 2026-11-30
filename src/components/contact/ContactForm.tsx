"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";
import CustomSelect from "@/components/ui/CustomSelect";
import emailjs from "@emailjs/browser";
import { siteCopy } from "@/data/content/contact";


export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState<string>(
    siteCopy["components_contact_ContactForm"]["interaction_default_service"],
  );
  const [budget, setBudget] = useState<string>(
    siteCopy["components_contact_ContactForm"]["interaction_default_budget"],
  );

  const [form, setForm] = useState({
    name: siteCopy["components_contact_ContactForm"]["property_name_001"],
    company: "",
    email: "",
    phone: "",
    message: siteCopy["components_contact_ContactForm"]["property_message_002"],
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

      alert(
        siteCopy["components_contact_ContactForm"]["interaction_success_message"],
      );

      setForm({
        name: siteCopy["components_contact_ContactForm"]["property_name_003"],
        company: "",
        email: "",
        phone: "",
        message: siteCopy["components_contact_ContactForm"]["property_message_004"],
      });

      setService(
        siteCopy["components_contact_ContactForm"]["interaction_default_service"],
      );
      setBudget(
        siteCopy["components_contact_ContactForm"]["interaction_default_budget"],
      );
    } catch (error) {
      console.error(error);
      alert(
        siteCopy["components_contact_ContactForm"]["interaction_error_message"],
      );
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
            {siteCopy["components_contact_ContactForm"]["text_005"]}</span>

          <h2
            id="contact-form-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_contact_ContactForm"]["text_006"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_contact_ContactForm"]["text_007"]}</p>
        </div>

        <div className="mx-auto mt-14 max-w-5xl rounded-3xl border border-gray-200 bg-white p-8 shadow-lg lg:p-12">
          <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-semibold">{siteCopy["components_contact_ContactForm"]["text_008"]}</label>

              <input
                required
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder={siteCopy["components_contact_ContactForm"]["attribute_009"]}
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">{siteCopy["components_contact_ContactForm"]["text_010"]}</label>

              <input
                name="company"
                type="text"
                value={form.company}
                onChange={handleChange}
                placeholder={siteCopy["components_contact_ContactForm"]["attribute_011"]}
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                {siteCopy["components_contact_ContactForm"]["text_012"]}</label>

              <input
                required
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder={siteCopy["components_contact_ContactForm"]["attribute_013"]}
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">{siteCopy["components_contact_ContactForm"]["text_014"]}</label>

              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder={siteCopy["components_contact_ContactForm"]["attribute_015"]}
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div>
              <CustomSelect
                label={siteCopy["components_contact_ContactForm"]["attribute_001"]}
                value={service}
                onChange={setService}
                options={siteCopy["components_contact_ContactForm"]["list_002"]}
              />
            </div>

            <div>
              <CustomSelect
                label={siteCopy["components_contact_ContactForm"]["attribute_003"]}
                value={budget}
                onChange={setBudget}
                options={siteCopy["components_contact_ContactForm"]["list_004"]}
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold">
                {siteCopy["components_contact_ContactForm"]["text_016"]}</label>

              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={6}
                placeholder={siteCopy["components_contact_ContactForm"]["attribute_017"]}
                className="block w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[var(--ds-systems)]"
              />
            </div>

            <div className="md:col-span-2">
              <Button
                type="submit"
                disabled={loading}
                size="lg"
                className="w-full"
              >
                <Send size={18} />

                {loading
                  ? siteCopy["components_contact_ContactForm"][
                      "interaction_sending_label"
                    ]
                  : siteCopy["components_contact_ContactForm"][
                      "interaction_submit_label"
                    ]}
              </Button>
            </div>
          </form>
        </div>

        <div className="sr-only">
          {siteCopy["components_contact_ContactForm"]["text_018"]}</div>
      </Container>
    </section>
  );
}
