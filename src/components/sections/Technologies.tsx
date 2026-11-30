import Container from "@/components/layout/Container";
import Image from "next/image";
import { siteCopy } from "@/data/content/home";
import { siteAssets } from "@/data/assets";


const technologies = [
  { name: siteCopy["components_sections_Technologies"]["property_name_001"], logo: siteAssets.technologies.react },
  { name: siteCopy["components_sections_Technologies"]["property_name_002"], logo: siteAssets.technologies.nextjs },
  { name: siteCopy["components_sections_Technologies"]["property_name_003"], logo: siteAssets.technologies.typescript },
  { name: siteCopy["components_sections_Technologies"]["property_name_004"], logo: siteAssets.technologies.javascript },
  { name: siteCopy["components_sections_Technologies"]["property_name_005"], logo: siteAssets.technologies.html5 },
  { name: siteCopy["components_sections_Technologies"]["property_name_006"], logo: siteAssets.technologies.css },
  { name: siteCopy["components_sections_Technologies"]["property_name_007"], logo: siteAssets.technologies.tailwindcss },
  { name: siteCopy["components_sections_Technologies"]["property_name_008"], logo: siteAssets.technologies.nodejs },
  { name: siteCopy["components_sections_Technologies"]["property_name_009"], logo: siteAssets.technologies.express },
  { name: siteCopy["components_sections_Technologies"]["property_name_010"], logo: siteAssets.technologies.mongodb },
  { name: siteCopy["components_sections_Technologies"]["property_name_011"], logo: siteAssets.technologies.postgresql },
  { name: siteCopy["components_sections_Technologies"]["property_name_012"], logo: siteAssets.technologies.docker },
  { name: siteCopy["components_sections_Technologies"]["property_name_013"], logo: siteAssets.technologies.digitalocean },
  { name: siteCopy["components_sections_Technologies"]["property_name_014"], logo: siteAssets.technologies.github },
  { name: siteCopy["components_sections_Technologies"]["property_name_015"], logo: siteAssets.technologies.flutter },
  { name: siteCopy["components_sections_Technologies"]["property_name_016"], logo: siteAssets.technologies.kotlin },
  { name: siteCopy["components_sections_Technologies"]["property_name_017"], logo: siteAssets.technologies.python },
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
            {siteCopy["components_sections_Technologies"]["text_018"]}</span>

          <h2
            id="technologies-heading"
            className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_sections_Technologies"]["text_019"]}</h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            {siteCopy["components_sections_Technologies"]["text_020"]}</p>
        </div>

        {/* Moving Technologies */}
        <div className="relative mt-10">
          <ul className="flex w-max animate-marquee gap-5">
            {items.map((tech, index) => (
              <li
                key={`${tech.name}-${index}`}
                className="flex list-none items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-3 shadow-sm transition hover:border-[var(--ds-systems)] hover:shadow-md"
              >
                <span className="technology-logo-surface flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                  <Image
                    src={tech.logo}
                    alt={tech.name}
                    width={28}
                    height={28}
                    loading="lazy"
                    className="h-7 w-7 object-contain"
                  />
                </span>

                <span className="font-medium text-gray-700">{tech.name}</span>
              </li>
            ))}
          </ul>
          <div className="sr-only">
            {siteCopy["components_sections_Technologies"]["text_021"]}</div>
        </div>

        <div className="mx-auto mt-14 max-w-4xl text-center">
          <p className="text-lg text-gray-700">
            {siteCopy["components_sections_Technologies"]["text_022"]}</p>
        </div>
      </Container>
    </section>
  );
}
