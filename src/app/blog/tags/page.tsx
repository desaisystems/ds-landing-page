import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Container from "@/components/layout/Container";
import Footer from "@/components/sections/Footer";
import { blogTags, getPostsForTag } from "@/data/blog";
import { createSocialMetadata } from "@/lib/seo";
import { siteCopy } from "@/data/content/blog";


const siteUrl = "https://desaisystems.com";
const url = `${siteUrl}/blogs/tags`;
const title = siteCopy["app_blog_tags_page"]["value_title_001"];
const description =
  siteCopy["app_blog_tags_page"]["value_description_002"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  ...createSocialMetadata({
    title,
    description,
    url,
  }),
};

export default function BlogTagsPage() {
  const tagsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}/#webpage`,
    url,
    name: title,
    description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blogTags.map((tag, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tag.name,
        url: `${siteUrl}/blogs/tag/${tag.slug}`,
      })),
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteCopy["app_blog_tags_page"]["property_name_003"], item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: siteCopy["app_blog_tags_page"]["property_name_004"],
        item: `${siteUrl}/blogs`,
      },
      { "@type": "ListItem", position: 3, name: siteCopy["app_blog_tags_page"]["property_name_005"], item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tagsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <main>
        <Breadcrumbs
          items={[
            { label: siteCopy["app_blog_tags_page"]["property_label_006"], href: "/" },
            { label: siteCopy["app_blog_tags_page"]["property_label_007"], href: "/blogs" },
            { label: siteCopy["app_blog_tags_page"]["property_label_008"] },
          ]}
        />
        <section className="bg-blue-50 py-14 sm:py-18 lg:py-24">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-[var(--ds-desai)] sm:text-5xl">
                {siteCopy["app_blog_tags_page"]["text_009"]}</h1>
              <p className="mt-5 text-lg leading-8 text-gray-700">
                {siteCopy["app_blog_tags_page"]["text_010"]}</p>
            </div>
          </Container>
        </section>
        <section className="bg-white py-14 sm:py-18 lg:py-20">
          <Container>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {blogTags.map((tag) => (
                <Link
                  key={tag.slug}
                  href={`/blogs/tag/${tag.slug}`}
                  className="rounded-2xl border border-gray-200 p-6 transition hover:border-[var(--ds-systems)] hover:shadow-lg"
                >
                  <h2 className="text-xl font-bold text-[var(--ds-desai)]">
                    {tag.name}
                  </h2>
                  <p className="mt-2 leading-7 text-gray-600">
                    {tag.description}
                  </p>
                  <span className="mt-4 inline-block text-sm font-semibold text-[var(--ds-systems)]">
                    {getPostsForTag(tag.slug).length}{siteCopy["app_blog_tags_page"]["expression_011"]}
                    {getPostsForTag(tag.slug).length === 1
                      ? "article"
                      : "articles"}
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
