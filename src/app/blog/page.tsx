import type { Metadata } from "next";
import Link from "next/link";

import BlogPostCard from "@/components/blog/BlogPostCard";
import BlogTopicCard from "@/components/blog/BlogTopicCard";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Container from "@/components/layout/Container";
import Footer from "@/components/sections/Footer";
import { createSocialMetadata } from "@/lib/seo";
import {
  blogPosts,
  blogTags,
  blogTopics,
  getPostsForTopic,
} from "@/data/blog";
import { siteCopy } from "@/data/content/blog";


const siteUrl = "https://desaisystems.com";
const url = `${siteUrl}/blogs`;

export const metadata: Metadata = {
  title: siteCopy["app_blog_page"]["property_title_001"],
  description:
    siteCopy["app_blog_page"]["property_description_002"],
  alternates: {
    canonical: url,
  },
  ...createSocialMetadata({
    title: siteCopy["app_blog_page"]["property_title_003"],
    description:
      siteCopy["app_blog_page"]["property_description_004"],
    url,
  }),
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${url}/#blog`,
  name: siteCopy["app_blog_page"]["property_name_005"],
  url,
  description: metadata.description,
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
  blogPost: blogPosts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `${url}/${post.slug}`,
    datePublished: post.publishedAt,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: siteCopy["app_blog_page"]["property_name_006"], item: siteUrl },
    { "@type": "ListItem", position: 2, name: siteCopy["app_blog_page"]["property_name_007"], item: url },
  ],
};

export default function BlogIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <main>
        <Breadcrumbs items={[{ label: siteCopy["app_blog_page"]["property_label_008"], href: "/" }, { label: siteCopy["app_blog_page"]["property_label_009"] }]} />
        <section className="bg-blue-50 py-14 sm:py-18 lg:py-24">
          <Container>
            <div className="mx-auto max-w-4xl text-center">
              <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--ds-systems)]">
                {siteCopy["app_blog_page"]["text_010"]}</span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[var(--ds-desai)] sm:text-5xl lg:text-6xl">
                {siteCopy["app_blog_page"]["text_011"]}</h1>
              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
                {siteCopy["app_blog_page"]["text_012"]}</p>
            </div>
          </Container>
        </section>

        <section
          className="bg-white py-14 sm:py-18 lg:py-20"
          aria-labelledby="latest-articles-heading"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                  {siteCopy["app_blog_page"]["text_013"]}</p>
                <h2
                  id="latest-articles-heading"
                  className="mt-2 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl"
                >
                  {siteCopy["app_blog_page"]["text_014"]}</h2>
              </div>
              <Link
                href="/blogs/topics"
                className="font-semibold text-[var(--ds-systems)] underline underline-offset-4"
              >
                {siteCopy["app_blog_page"]["text_015"]}</Link>
            </div>

            <div className="mt-9 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {blogPosts.map((post) => (
                <BlogPostCard key={post.slug} post={post} />
              ))}
            </div>
          </Container>
        </section>

        <section
          className="bg-gray-50 py-14 sm:py-18 lg:py-20"
          aria-labelledby="topics-heading"
        >
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                {siteCopy["app_blog_page"]["text_016"]}</p>
              <h2
                id="topics-heading"
                className="mt-2 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl"
              >
                {siteCopy["app_blog_page"]["text_017"]}</h2>
            </div>
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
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

        <section
          className="bg-white py-14 sm:py-18 lg:py-20"
          aria-labelledby="tags-heading"
        >
          <Container>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="tags-heading"
                className="text-2xl font-bold text-[var(--ds-desai)] sm:text-3xl"
              >
                {siteCopy["app_blog_page"]["text_018"]}</h2>
              <p className="mt-3 leading-7 text-gray-600">
                {siteCopy["app_blog_page"]["text_019"]}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {blogTags.map((tag) => (
                  <Link
                    key={tag.slug}
                    href={`/blogs/tag/${tag.slug}`}
                    className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-[var(--ds-systems)] hover:text-[var(--ds-systems)]"
                  >
                    {tag.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/blogs/tags"
                className="mt-6 inline-block font-semibold text-[var(--ds-systems)] underline underline-offset-4"
              >
                {siteCopy["app_blog_page"]["text_020"]}</Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
