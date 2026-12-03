import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import BlogPostCard from "@/components/blog/BlogPostCard";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Container from "@/components/layout/Container";
import Footer from "@/components/sections/Footer";
import { ButtonLink } from "@/components/ui/Button";
import {
  blogPosts,
  blogTopics,
  getBlogPost,
  getBlogTag,
  getBlogTopic,
  getRelatedPosts,
} from "@/data/blog";
import { createSocialMetadata } from "@/lib/seo";
import { siteCopy } from "@/data/content/blog";
import { siteCopy as sharedCopy } from "@/data/content/shared";


const siteUrl = "https://desaisystems.com";
type BlogPostPageProps = PageProps<"/blog/[slug]">;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: siteCopy["app_blog_slug_page"]["property_title_001"],
      robots: { index: false, follow: false },
    };
  }

  const url = `${siteUrl}/blogs/${post.slug}`;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.tags
      .map((tag) => getBlogTag(tag)?.name)
      .filter((tag): tag is string => Boolean(tag)),
    alternates: { canonical: url },
    ...createSocialMetadata({
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      url,
      publishedTime: post.publishedAt,
      authors: [post.author ?? sharedCopy["app_layout"]["property_name_002"]],
    }),
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const topic = getBlogTopic(post.topic);
  const relatedPosts = getRelatedPosts(post);
  const url = `${siteUrl}/blogs/${post.slug}`;
  const authorName = post.author ?? sharedCopy["app_layout"]["property_name_002"];
  const reviewedAt = post.reviewedAt;

  const serviceLinkMap: Record<string, { label: string; href: string }[]> = {
    "business-website-strategy": [{ label: "Web Development", href: "/services/web-development" }],
    "website-cost-planning": [{ label: "Web Development", href: "/services/web-development" }],
    "website-design-and-content": [{ label: "UI/UX Design", href: "/services/ui-ux-design" }],
    "website-platforms-and-development": [{ label: "Web Development", href: "/services/web-development" }],
    "mobile-app-development": [{ label: "Mobile App Development", href: "/services/mobile-app-development" }],
    "custom-software-development": [{ label: "CRM & ERP Solutions", href: "/services/crm-erp-solutions" }],
    "crm-erp-business-automation": [{ label: "CRM & ERP Solutions", href: "/services/crm-erp-solutions" }],
    "ecommerce-and-saas": [
      { label: "E-Commerce Development", href: "/services/ecommerce-development" },
      { label: "SaaS Product Development", href: "/services/saas-product-development" },
    ],
    "ai-cloud-technology-trends": [
      { label: "AI & Machine Learning", href: "/services/ai-machine-learning" },
      { label: "Cloud Solutions", href: "/services/cloud-solutions" },
    ],
  };
  const serviceLinks =
    post.serviceLinks ?? serviceLinkMap[post.topic] ?? [
      { label: "Software Development Services", href: "/services" },
    ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}/#article`,
    headline: post.title,
    description: post.metaDescription,
    image: [`${siteUrl}${post.coverImage}`],
    datePublished: post.publishedAt,
    dateModified: reviewedAt ?? post.publishedAt,
    author: {
      "@type": post.author ? "Person" : "Organization",
      name: authorName,
    },
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: topic?.name,
    keywords: post.tags
      .map((tagSlug) => getBlogTag(tagSlug)?.name)
      .filter(Boolean),
    wordCount: post.sections
      .flatMap((section) => [
        section.heading,
        ...section.paragraphs,
        ...(section.bullets ?? []),
      ])
      .join(" ")
      .split(/\s+/).length,
    inLanguage: "en",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteCopy["app_blog_slug_page"]["property_name_003"], item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: siteCopy["app_blog_slug_page"]["property_name_004"],
        item: `${siteUrl}/blogs`,
      },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
            { label: siteCopy["app_blog_slug_page"]["property_label_005"], href: "/" },
            { label: siteCopy["app_blog_slug_page"]["property_label_006"], href: "/blogs" },
            { label: post.title },
          ]}
        />
        <article>
          <header className="bg-blue-50 py-12 sm:py-16 lg:py-20">
            <Container>
              <div className="mx-auto max-w-4xl">
                {topic && (
                  <Link
                    href={`/blogs/topic/${topic.slug}`}
                    className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--ds-systems)] transition hover:bg-blue-100"
                  >
                    {topic.name}
                  </Link>
                )}
                <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[var(--ds-desai)] sm:text-5xl lg:text-6xl">
                  {post.title}
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-700">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600">
                  <time dateTime={post.publishedAt}>
                    {siteCopy["app_blog_slug_page"]["text_007"]}{siteCopy["app_blog_slug_page"]["expression_008"]}
                    {new Date(`${post.publishedAt}T12:00:00`).toLocaleDateString(
                      "en-IN",
                      { day: "numeric", month: "long", year: "numeric" },
                    )}
                  </time>
                  <span>{post.readingMinutes} {siteCopy["app_blog_slug_page"]["text_009"]}</span>
                  <span>
                    {post.author ? `By ${authorName}` : `Published by ${authorName}`}
                  </span>
                  {reviewedAt && (
                    <time dateTime={reviewedAt}>
                      Reviewed {new Date(`${reviewedAt}T12:00:00`).toLocaleDateString(
                        "en-IN",
                        { day: "numeric", month: "long", year: "numeric" },
                      )}
                    </time>
                  )}
                </div>
                <div className="relative mt-9 aspect-[16/8] overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-blue-100">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Container>
          </header>

          <Container>
            <div className="mx-auto grid max-w-6xl gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
              <div>
                <div className="space-y-5 text-lg leading-8 text-gray-700">
                  {post.introduction.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <aside className="mt-9 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
                  <h2 className="text-xl font-bold text-[var(--ds-desai)]">
                    {siteCopy["app_blog_slug_page"]["text_011"]}</h2>
                  <ul className="mt-4 space-y-3">
                    {post.takeaways.map((takeaway) => (
                      <li key={takeaway} className="flex gap-3 leading-7 text-gray-700">
                        <span
                          className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--ds-systems)]"
                          aria-hidden="true"
                        />
                        {takeaway}
                      </li>
                    ))}
                  </ul>
                </aside>

                <aside className="mt-6 rounded-2xl border border-gray-200 p-6">
                  <h2 className="text-lg font-bold text-[var(--ds-desai)]">
                    Relevant services and project guidance
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                    {serviceLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="font-semibold text-[var(--ds-systems)] underline underline-offset-4"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href="/services#faq"
                        className="font-semibold text-[var(--ds-systems)] underline underline-offset-4"
                      >
                        Service FAQs
                      </Link>
                    </li>
                  </ul>
                </aside>

                <div className="prose-section mt-12 space-y-12">
                  {post.sections.map((section) => (
                    <section
                      key={section.id}
                      id={section.id}
                      aria-labelledby={`${section.id}-heading`}
                      className="scroll-mt-24"
                    >
                      <h2
                        id={`${section.id}-heading`}
                        className="text-2xl font-bold leading-tight text-[var(--ds-desai)] sm:text-3xl"
                      >
                        {section.heading}
                      </h2>
                      <div className="mt-5 space-y-4 text-lg leading-8 text-gray-700">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                      {section.bullets && (
                        <ul className="mt-5 space-y-3">
                          {section.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex gap-3 leading-7 text-gray-700"
                            >
                              <span
                                className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--ds-systems)]"
                                aria-hidden="true"
                              />
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.callout && (
                        <blockquote className="mt-6 rounded-r-xl border-l-4 border-[var(--ds-systems)] bg-gray-50 px-5 py-4 font-medium leading-7 text-[var(--ds-desai)]">
                          {section.callout}
                        </blockquote>
                      )}
                    </section>
                  ))}
                </div>

                <div className="mt-12 border-t border-gray-200 pt-7">
                  <h2 className="text-sm font-bold uppercase tracking-wide text-gray-700">
                    {siteCopy["app_blog_slug_page"]["text_012"]}</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tagSlug) => {
                      const tag = getBlogTag(tagSlug);
                      if (!tag) return null;

                      return (
                        <Link
                          key={tag.slug}
                          href={`/blogs/tag/${tag.slug}`}
                          className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-[var(--ds-systems)] hover:text-[var(--ds-systems)]"
                        >
                          {tag.name}
                        </Link>
                      );
                    })}
                  </div>
                  {topic && (
                    <p className="mt-5 text-sm text-gray-600">
                      {siteCopy["app_blog_slug_page"]["text_013"]}{siteCopy["app_blog_slug_page"]["expression_014"]}
                      <Link
                        href={`/blogs/topic/${topic.slug}`}
                        className="font-semibold text-[var(--ds-systems)] underline underline-offset-4"
                      >
                        {topic.name}
                      </Link>
                    </p>
                  )}
                </div>

                <section
                  className="mt-12 rounded-3xl bg-blue-50 p-7 sm:p-9"
                  aria-labelledby="article-contact-heading"
                >
                  <h2
                    id="article-contact-heading"
                    className="text-2xl font-bold text-[var(--ds-desai)]"
                  >
                    {siteCopy["app_blog_slug_page"]["text_015"]}</h2>
                  <p className="mt-3 leading-7 text-gray-700">
                    {siteCopy["app_blog_slug_page"]["text_016"]}</p>
                  <ButtonLink
                    href="/contact-us"
                    size="sm"
                    className="mt-5"
                  >
                    {siteCopy["app_blog_slug_page"]["text_017"]}</ButtonLink>
                </section>
              </div>

              <aside className="h-fit rounded-2xl border border-gray-200 p-6 lg:sticky lg:top-28">
                <h2 className="text-lg font-bold text-[var(--ds-desai)]">
                  {siteCopy["app_blog_slug_page"]["text_018"]}</h2>
                <nav aria-label={siteCopy["app_blog_slug_page"]["attribute_019"]} className="mt-4">
                  <ol className="space-y-3">
                    {post.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-sm leading-6 text-gray-600 transition hover:text-[var(--ds-systems)]"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <div className="mt-7 border-t border-gray-200 pt-5">
                  <h3 className="text-sm font-bold text-[var(--ds-desai)]">
                    {siteCopy["app_blog_slug_page"]["text_020"]}</h3>
                  <ul className="mt-3 space-y-2">
                    {blogTopics.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/blogs/topic/${item.slug}`}
                          className="text-sm text-gray-600 transition hover:text-[var(--ds-systems)]"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </Container>
        </article>

        {relatedPosts.length > 0 && (
          <section
            className="bg-gray-50 py-14 sm:py-18 lg:py-20"
            aria-labelledby="related-articles-heading"
          >
            <Container>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ds-systems)]">
                    {siteCopy["app_blog_slug_page"]["text_021"]}</p>
                  <h2
                    id="related-articles-heading"
                    className="mt-2 text-3xl font-bold text-[var(--ds-desai)]"
                  >
                    {siteCopy["app_blog_slug_page"]["text_022"]}</h2>
                </div>
                <Link
                  href="/blogs"
                  className="font-semibold text-[var(--ds-systems)] underline underline-offset-4"
                >
                  {siteCopy["app_blog_slug_page"]["text_023"]}</Link>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {relatedPosts.map((related) => (
                  <BlogPostCard key={related.slug} post={related} />
                ))}
              </div>
            </Container>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
