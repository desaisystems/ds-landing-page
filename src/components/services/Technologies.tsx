import Container from "@/components/layout/Container";
import {
  Atom,
  Database,
  Server,
  Cloud,
  Cpu,
  ShieldCheck,
  GitBranch,
  Smartphone,
} from "lucide-react";
import { siteCopy } from "@/data/content/services";


const technologies = [
  {
    category: siteCopy["components_services_Technologies"]["property_category_013"],
    icon: Atom,
    items: siteCopy["components_services_Technologies"]["list_items_001"],
  },
  {
    category: siteCopy["components_services_Technologies"]["property_category_014"],
    icon: Server,
    items: siteCopy["components_services_Technologies"]["list_items_002"],
  },
  {
    category: siteCopy["components_services_Technologies"]["property_category_015"],
    icon: Database,
    items: siteCopy["components_services_Technologies"]["list_items_003"],
  },
  {
    category: siteCopy["components_services_Technologies"]["property_category_016"],
    icon: Cloud,
    items: siteCopy["components_services_Technologies"]["list_items_004"],
  },
  {
    category: siteCopy["components_services_Technologies"]["property_category_017"],
    icon: Smartphone,
    items: siteCopy["components_services_Technologies"]["list_items_005"],
  },
  {
    category: siteCopy["components_services_Technologies"]["property_category_018"],
    icon: Cpu,
    items: siteCopy["components_services_Technologies"]["list_items_006"],
  },
  {
    category: siteCopy["components_services_Technologies"]["property_category_019"],
    icon: ShieldCheck,
    items: siteCopy["components_services_Technologies"]["list_items_007"],
  },
  {
    category: siteCopy["components_services_Technologies"]["property_category_020"],
    icon: GitBranch,
    items: siteCopy["components_services_Technologies"]["list_items_008"],
  },
];

const technologyBrandColors: Record<string, string> = {
  React: "#087ea4",
  "Next.js": "#111827",
  TypeScript: "#3178c6",
  JavaScript: "#9a7600",
  "Tailwind CSS": "#0891b2",
  HTML5: "#c2410c",
  CSS3: "#264de4",
  "Node.js": "#3c873a",
  "Express.js": "#374151",
  "REST APIs": "#0f766e",
  GraphQL: "#c0267a",
  Authentication: "#7c3aed",
  Microservices: "#2563eb",
  MongoDB: "#16864a",
  PostgreSQL: "#336791",
  MySQL: "#00758f",
  Firebase: "#c77700",
  Redis: "#b91c1c",
  AWS: "#b45309",
  "Google Cloud": "#2563eb",
  Azure: "#0078d4",
  Docker: "#086dd7",
  "CI/CD": "#6d28d9",
  Vercel: "#111827",
  "React Native": "#087ea4",
  Flutter: "#02569b",
  Android: "#3d8b40",
  iOS: "#475569",
  Expo: "#4630eb",
  OpenAI: "#0f766e",
  "Machine Learning": "#7c3aed",
  Chatbots: "#2563eb",
  Automation: "#c2410c",
  "AI APIs": "#0f766e",
  JWT: "#7c3aed",
  OAuth: "#2563eb",
  SSL: "#16864a",
  Encryption: "#0f766e",
  "Role-Based Access": "#475569",
  Git: "#e34f26",
  GitHub: "#111827",
  GitLab: "#e24329",
  Bitbucket: "#0052cc",
};

export default function Technologies() {
  return (
    <section
      className="bg-gray-50 py-12 sm:py-16 lg:py-20"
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
            {siteCopy["components_services_Technologies"]["text_009"]}</span>

          <h2
            id="technologies-heading"
            className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ds-desai)" }}
          >
            {siteCopy["components_services_Technologies"]["text_010"]}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            {siteCopy["components_services_Technologies"]["text_011"]}</p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.category}
                className="rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ds-systems)] hover:shadow-xl"
              >
                <div
                  className="inline-flex rounded-2xl p-4"
                  style={{
                    backgroundColor: "rgba(1,75,184,0.08)",
                  }}
                >
                  <Icon
                    size={28}
                    style={{ color: "var(--ds-systems)" }}
                  />
                </div>

                <h3
                  className="mt-5 text-xl font-bold"
                  style={{ color: "var(--ds-desai)" }}
                >
                  {tech.category}
                </h3>

                <div
                  className="technology-badge-scroll mt-5 -mx-2 flex gap-2 overflow-x-auto px-2 pb-2"
                  role="region"
                  aria-label={`${tech.category} technologies`}
                  tabIndex={0}
                >
                  {tech.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium text-gray-700"
                      style={{
                        borderColor: `${technologyBrandColors[item] ?? "#014bb8"}55`,
                        backgroundColor: `${technologyBrandColors[item] ?? "#014bb8"}12`,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full"
                        style={{
                          backgroundColor: technologyBrandColors[item] ?? "#014bb8",
                        }}
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_services_Technologies"]["text_012"]}</div>
      </Container>
    </section>
  );
}