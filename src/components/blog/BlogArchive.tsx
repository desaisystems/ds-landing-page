import Link from "next/link";

import BlogPostCard from "@/components/blog/BlogPostCard";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Container from "@/components/layout/Container";
import Footer from "@/components/sections/Footer";
import type { BlogPost } from "@/data/blog";
import { siteCopy } from "@/data/content/blog";


type BlogArchiveProps = {
  title: string;
  description: string;
  posts: BlogPost[];
  archiveType: "tag" | "topic";
  archiveName: string;
};

export default function BlogArchive({
  title,
  description,
  posts,
  archiveType,
  archiveName,
}: BlogArchiveProps) {
  const archiveUrl = `/blogs/${archiveType}/${archiveName}`;
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `https://desaisystems.com${archiveUrl}/#webpage`,
    url: `https://desaisystems.com${archiveUrl}`,
    name: title,
    description,
    isPartOf: { "@id": "https://desaisystems.com/blogs/#blog" },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: `https://desaisystems.com/blogs/${post.slug}`,
      })),
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteCopy["components_blog_BlogArchive"]["property_name_001"], item: "https://desaisystems.com" },
      {
        "@type": "ListItem",
        position: 2,
        name: siteCopy["components_blog_BlogArchive"]["property_name_002"],
        item: "https://desaisystems.com/blogs",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `https://desaisystems.com${archiveUrl}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema),
        }}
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
            { label: siteCopy["components_blog_BlogArchive"]["property_label_003"], href: "/" },
            { label: siteCopy["components_blog_BlogArchive"]["property_label_004"], href: "/blogs" },
            { label: title },
          ]}
        />
        <section className="bg-blue-50 py-14 sm:py-18 lg:py-24">
          <Container>
            <div className="mx-auto max-w-4xl text-center">
              <Link
                href="/blogs"
                className="text-sm font-semibold text-[var(--ds-systems)] underline underline-offset-4"
              >
                {siteCopy["components_blog_BlogArchive"]["text_005"]}</Link>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[var(--ds-desai)] sm:text-5xl">
                {title}
              </h1>
              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-700">
                {description}
              </p>
            </div>
          </Container>
        </section>

        <section className="bg-white py-14 sm:py-18 lg:py-20">
          <Container>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-gray-600">
                {posts.length} {posts.length === 1 ? "article" : "articles"} {siteCopy["components_blog_BlogArchive"]["text_006"]}{archiveType}
              </p>
              <Link
                href={archiveType === "tag" ? "/blogs/tags" : "/blogs/topics"}
                className="font-semibold text-[var(--ds-systems)] underline underline-offset-4"
              >
                {siteCopy["components_blog_BlogArchive"]["text_007"]}{archiveType}{siteCopy["components_blog_BlogArchive"]["text_008"]}</Link>
            </div>
            {posts.length > 0 ? (
              <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                {posts.map((post) => (
                  <BlogPostCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <p className="mt-8 rounded-2xl bg-gray-50 p-6 leading-7 text-gray-700">
                {siteCopy["components_blog_BlogArchive"]["text_009"]}{siteCopy["components_blog_BlogArchive"]["expression_010"]}
                <Link
                  href="/blogs"
                  className="font-semibold text-[var(--ds-systems)] underline underline-offset-4"
                >
                  {siteCopy["components_blog_BlogArchive"]["text_011"]}</Link>
                {siteCopy["components_blog_BlogArchive"]["text_012"]}</p>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
