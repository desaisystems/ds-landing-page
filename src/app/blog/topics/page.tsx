import type { Metadata } from "next";

import BlogTopicCard from "@/components/blog/BlogTopicCard";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Container from "@/components/layout/Container";
import Footer from "@/components/sections/Footer";
import { blogTopics, getPostsForTopic } from "@/data/blog";
import { createSocialMetadata } from "@/lib/seo";
import { siteOrigin } from "@/data/assets";
import { siteCopy } from "@/data/content/blog";


const siteUrl = "https://desaisystems.com";
const url = `${siteUrl}/blogs/topics`;
const title = siteCopy["app_blog_topics_page"]["value_title_001"];
const description =
  siteCopy["app_blog_topics_page"]["value_description_002"];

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

export default function BlogTopicsPage() {
  const topicsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}/#webpage`,
    url,
    name: title,
    description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blogTopics.map((topic, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: topic.name,
        url: `${siteOrigin}/blogs/topic/${topic.slug}`,
      })),
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteCopy["app_blog_topics_page"]["property_name_003"], item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: siteCopy["app_blog_topics_page"]["property_name_004"],
        item: `${siteUrl}/blogs`,
      },
      { "@type": "ListItem", position: 3, name: siteCopy["app_blog_topics_page"]["property_name_005"], item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(topicsSchema) }}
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
            { label: siteCopy["app_blog_topics_page"]["property_label_006"], href: "/" },
            { label: siteCopy["app_blog_topics_page"]["property_label_007"], href: "/blogs" },
            { label: siteCopy["app_blog_topics_page"]["property_label_008"] },
          ]}
        />
        <section className="bg-blue-50 py-14 sm:py-18 lg:py-24">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-[var(--ds-desai)] sm:text-5xl">
                {siteCopy["app_blog_topics_page"]["text_009"]}</h1>
              <p className="mt-5 text-lg leading-8 text-gray-700">
                {siteCopy["app_blog_topics_page"]["text_010"]}</p>
            </div>
          </Container>
        </section>
        <section className="bg-white py-14 sm:py-18 lg:py-20">
          <Container>
            <div className="grid gap-5 sm:grid-cols-2">
              {blogTopics.map((topic) => (
                <BlogTopicCard
                  key={topic.slug}
                  topic={topic}
                  articleCount={getPostsForTopic(topic.slug).length}
                />
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
