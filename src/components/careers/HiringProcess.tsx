import Container from "@/components/layout/Container";
import { siteCopy } from "@/data/content/careers";


const steps = siteCopy["components_careers_HiringProcess"]["list_steps"];

export default function HiringProcess() {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_careers_HiringProcess"]["text_001"]}</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-5">
          {steps.map((step, i) => (
            <div
              key={step}
              className="rounded-2xl border border-gray-200 bg-white p-6 text-center"
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white"
                style={{ backgroundColor: "var(--ds-action)" }}
              >
                {i + 1}
              </div>
              <p className="mt-4 font-semibold text-gray-700">{step}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}