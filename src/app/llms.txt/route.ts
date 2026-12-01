import { blogPosts, blogTags, blogTopics } from "@/data/blog";
import { industries } from "@/data/industries";
import { siteOrigin } from "@/data/assets";
import { siteCopy } from "@/data/content/shared";
import { services } from "@/data/services";

export const dynamic = "force-static";

function link(path: string) {
  return `${siteOrigin}${path}`;
}

export function GET() {
  const serviceLinks = services
    .map(
      (service) =>
        `- [${service.title}](${link(`/services/${service.slug}`)}): ${service.metaDescription}`,
    )
    .join("\n");

  const industryLinks = industries
    .map(
      (industry) =>
        `- [${industry.name}](${link(`/industries/${industry.slug}`)}): ${industry.metaDescription}`,
    )
    .join("\n");

  const articleLinks = blogPosts
    .map(
      (post) =>
        `- [${post.title}](${link(`/blogs/${post.slug}`)}): ${post.excerpt} (Published ${post.publishedAt})`,
    )
    .join("\n");

  const topicLinks = blogTopics
    .map(
      (topic) =>
        `- [${topic.name}](${link(`/blogs/topic/${topic.slug}`)}): ${topic.description}`,
    )
    .join("\n");

  const tagLinks = blogTags
    .map(
      (tag) =>
        `- [${tag.name}](${link(`/blogs/tag/${tag.slug}`)}): ${tag.description}`,
    )
    .join("\n");

  const content = `# Desai Systems

> ${siteCopy["app_layout"]["property_description_001"]}

Desai Systems is an India-based software development company. The team works remotely with businesses in Ahmedabad, Vadodara, Anand, Nadiad, across Gujarat, throughout India, and worldwide. The company does not claim offices in those service-area cities.

## Main pages

- [AI-readable site index](${link("/llms.txt")}): Structured directory of Desai Systems pages, services, industries, topics, tags, and articles.
- [Home](${link("/")}): Company overview, software capabilities, industries, projects, and frequently asked questions.
- [About Desai Systems](${link("/about-us")}): Company approach, values, delivery process, and industries served.
- [Software development services](${link("/services")}): Overview of custom software and technology services.
- [Industries served](${link("/industries")}): Industry-specific software solutions and implementation considerations.
- [Blogs and guides](${link("/blogs")}): Articles about software, websites, mobile apps, business systems, and technology.
- [Blog topics](${link("/blogs/topics")}): Browse articles grouped by subject.
- [Blog tags](${link("/blogs/tags")}): Browse articles by keyword.
- [Careers](${link("/careers")}): Current company and hiring information.
- [Contact](${link("/contact-us")}): Contact the team by email at ${siteCopy["app_layout"]["property_contact_email"]}.
- [Privacy policy](${link("/privacy-policy")}): Information about website and inquiry data handling.
- [Terms and conditions](${link("/terms-and-conditions")}): Website and service terms.
- [XML sitemap](${link("/sitemap.xml")}): Indexable site URLs.

## Services

${serviceLinks}

## Industry solutions

${industryLinks}

## Blog articles

${articleLinks}

## Blog topics

${topicLinks}

## Blog tags

${tagLinks}

## Contact and source notes

- Email: ${siteCopy["app_layout"]["property_contact_email"]}
- Service-area details: ${link("/contact-us")}
- Each linked page is the canonical source for its current information. Service availability, project scope, integrations, compliance requirements, and delivery estimates depend on project discovery and client requirements.
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
