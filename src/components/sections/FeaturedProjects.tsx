import Link from "next/link";
import Image from "next/image";
import Container from "@/components/layout/Container";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Thousands Shade Art",
    category: "Full Stack Web Application",
    description:
      "A full-stack MERN web application that enables users to request custom digital artwork, explore artist portfolios, submit reviews, and manage orders through a modern, responsive interface.",
    image: "/images/projects/thousand-shades-art.webp",
    alt: "Screenshot of the Thousands Shade Art MERN web application homepage showcasing custom digital artwork platform.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    url: "https://thousandshadesart.vercel.app/",
  },
  {
    title: "Keval's Portfolio",
    category: "React + Tailwind CSS",
    description:
      "A modern, fully responsive portfolio website designed to professionally showcase skills, experience, projects, and achievements with a clean, fast, and engaging user experience.",
    image: "/images/projects/keval-shah-portfolio.webp",
    alt: "Screenshot of Keval Shah's responsive portfolio website built with React and Tailwind CSS.",
    technologies: ["React", "Tailwind CSS"],
    url: "https://kevalshah.vercel.app/",
  },
  {
    title: "B & V Book Club",
    category: "Full Stack Web Application",
    description:
      "A modern platform where book lovers can discover books, manage reading lists, write reviews, explore recommendations, and connect with a growing reading community.",
    image: "/images/projects/b-and-v-bookclub.webp",
    alt: "Screenshot of the B & V Book Club web application for discovering books, managing reading lists, and sharing reviews.",
    technologies: ["Next.js", "Node.js", "MongoDB"],
    url: "https://bvbookclub.vercel.app/",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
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
            Featured Projects
          </span>

          <h2
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            Turning Ideas Into Successful Digital Products
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Explore some of our recent work and discover how we help businesses
            transform ideas into scalable, high-quality digital solutions.
          </p>
        </div>

        {/* Projects */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-gray-100">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <span
                  className="text-sm font-semibold"
                  style={{ color: "var(--ds-systems)" }}
                >
                  {project.category}
                </span>

                <h3
                  className="mt-2 text-2xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold transition-all hover:gap-3"
                  style={{ color: "var(--ds-systems)" }}
                >
                  View Project
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
