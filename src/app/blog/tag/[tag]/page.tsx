import type { Metadata } from "next";
import { notFound } from "next/navigation";

import BlogArchive from "@/components/blog/BlogArchive";
import { blogTags, getBlogTag, getPostsForTag } from "@/data/blog";
import { createSocialMetadata } from "@/lib/seo";
import { siteCopy } from "@/data/content/blog";


const siteUrl = "https://desaisystems.com";
type BlogTagPageProps = PageProps<"/blog/tag/[tag]">;

export function generateStaticParams() {
  return blogTags.map((tag) => ({ tag: tag.slug }));
}

export async function generateMetadata({
  params,
}: BlogTagPageProps): Promise<Metadata> {
  const { tag: slug } = await params;
  const tag = getBlogTag(slug);

  if (!tag) {
    return {
      title: siteCopy["app_blog_tag_tag_page"]["property_title_001"],
      robots: { index: false, follow: false },
    };
  }

  const title = `${tag.name} Articles | Desai Systems Blogs`;
  const description = tag.description;
  const url = `${siteUrl}/blogs/tag/${tag.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    ...createSocialMetadata({
      title,
      description,
      url,
    }),
  };
}

export default async function BlogTagPage({ params }: BlogTagPageProps) {
  const { tag: slug } = await params;
  const tag = getBlogTag(slug);

  if (!tag) {
    notFound();
  }

  const posts = getPostsForTag(tag.slug);

  return (
    <BlogArchive
      title={`${tag.name} Articles`}
      description={tag.description}
      posts={posts}
      archiveType="tag"
      archiveName={tag.slug}
    />
  );
}
