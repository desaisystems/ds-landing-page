import Container from "@/components/layout/Container";

const tech = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Flutter",
  "MongoDB",
  "PostgreSQL",
  "Docker",
  "Python",
  "AI / OpenAI",
];

export default function Technologies() {
  return (
    <section className="bg-blue-50 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Technologies You&apos;ll Work With
          </h2>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-gray-200 bg-white px-5 py-3 font-medium text-gray-700"
            >
              {item}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}