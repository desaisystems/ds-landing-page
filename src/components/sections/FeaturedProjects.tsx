import Link from "next/link";
import Image from "next/image";
import Container from "@/components/layout/Container";
import { ArrowRight } from "lucide-react";
import { siteCopy } from "@/data/content/home";
import { siteAssets } from "@/data/assets";


const projects = [
  {
    title: siteCopy["components_sections_FeaturedProjects"]["property_title_001"],
    category: siteCopy["components_sections_FeaturedProjects"]["property_category_017"],
    description:
      siteCopy["components_sections_FeaturedProjects"]["property_description_002"],
    image: siteAssets.projects.thousandShadesArt,
    alt: siteCopy["components_sections_FeaturedProjects"]["property_alt_003"],
    technologies: siteCopy["components_sections_FeaturedProjects"]["list_technologies_004"],
    url: "https://thousandshadesart.vercel.app/",
  },
  {
    title: siteCopy["components_sections_FeaturedProjects"]["property_title_005"],
    category: siteCopy["components_sections_FeaturedProjects"]["property_category_018"],
    description:
      siteCopy["components_sections_FeaturedProjects"]["property_description_006"],
    image: siteAssets.projects.kevalShahPortfolio,
    alt: siteCopy["components_sections_FeaturedProjects"]["property_alt_007"],
    technologies: siteCopy["components_sections_FeaturedProjects"]["list_technologies_008"],
    url: "https://kevalshah.vercel.app/",
  },
  {
    title: siteCopy["components_sections_FeaturedProjects"]["property_title_009"],
    category: siteCopy["components_sections_FeaturedProjects"]["property_category_019"],
    description:
      siteCopy["components_sections_FeaturedProjects"]["property_description_010"],
    image: siteAssets.projects.bvBookclub,
    alt: siteCopy["components_sections_FeaturedProjects"]["property_alt_011"],
    technologies: siteCopy["components_sections_FeaturedProjects"]["list_technologies_012"],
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
            {siteCopy["components_sections_FeaturedProjects"]["text_013"]}</span>

          <h2
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_sections_FeaturedProjects"]["text_014"]}</h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            {siteCopy["components_sections_FeaturedProjects"]["text_015"]}</p>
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
                  {siteCopy["components_sections_FeaturedProjects"]["text_016"]}<ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
