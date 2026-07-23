import Container from "@/components/layout/Container";
import Image from "next/image";

const technologies = [
  { name: "React", logo: "/images/tech/react.svg" },
  { name: "Next.js", logo: "/images/tech/nextdotjs.svg" },
  { name: "TypeScript", logo: "/images/tech/typescript.svg" },
  { name: "JavaScript", logo: "/images/tech/javascript.svg" },
  { name: "HTML5", logo: "/images/tech/html5.svg" },
  { name: "CSS3", logo: "/images/tech/css.svg" },
  { name: "Tailwind CSS", logo: "/images/tech/tailwindcss.svg" },
  { name: "Node.js", logo: "/images/tech/nodedotjs.svg" },
  { name: "Express.js", logo: "/images/tech/express.svg" },
  { name: "MongoDB", logo: "/images/tech/mongodb.svg" },
  { name: "PostgreSQL", logo: "/images/tech/postgresql.svg" },
  { name: "Docker", logo: "/images/tech/docker.svg" },
  { name: "DigitalOcean", logo: "/images/tech/digitalocean.svg" },
  { name: "GitHub", logo: "/images/tech/github.svg" },
  { name: "Flutter", logo: "/images/tech/flutter.svg" },
  { name: "Kotlin", logo: "/images/tech/kotlin.svg" },
  { name: "Python", logo: "/images/tech/python.svg" },
];

export default function Technologies() {
  const items = [...technologies, ...technologies];

  return (
    <section
      className="overflow-hidden bg-blue-50 py-12 sm:py-16 lg:py-20"
      aria-labelledby="technologies-heading"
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
            Technologies We Use
          </span>

          <h2
            id="technologies-heading"
            className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Technologies We Use
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            We build custom software, web applications, mobile apps, enterprise
            systems, AI-powered solutions, and cloud applications using modern
            technologies such as React, Next.js, Node.js, Flutter, MongoDB,
            PostgreSQL, Docker, Python, and TypeScript to deliver secure,
            scalable, and high-performance digital products.
          </p>
        </div>

        {/* Moving Technologies */}
        <div className="relative mt-10">
          <ul className="flex w-max animate-marquee gap-5">
            {items.map((tech, index) => (
              <li
                key={`${tech.name}-${index}`}
                className="flex list-none items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-3 shadow-sm transition hover:border-[var(--ds-systems)] hover:shadow-md"
              >
                <Image
                  src={tech.logo}
                  alt={tech.name}
                  width={28}
                  height={28}
                  loading="lazy"
                  className="h-7 w-7 object-contain"
                />

                <span className="font-medium text-gray-700">{tech.name}</span>
              </li>
            ))}
          </ul>
          <div className="sr-only">
            React, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS,
            Node.js, Express.js, MongoDB, PostgreSQL, Docker, DigitalOcean,
            GitHub, Flutter, Kotlin, Python, software development, web
            development, mobile app development, enterprise software, AI
            solutions, cloud applications.
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-4xl text-center">
          <p className="text-lg text-gray-700">
            Our experienced software developers carefully choose the right
            technology stack for every project to ensure outstanding
            performance, security, scalability, SEO, and long-term
            maintainability. Whether you need a business website, SaaS platform,
            enterprise software, mobile application, or AI-powered solution,
            Desai Systems delivers future-ready digital products built with
            industry-leading technologies.
          </p>
        </div>
      </Container>
    </section>
  );
}
