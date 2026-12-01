import type { Metadata } from "next";
import { notFound } from "next/navigation";

import BlogArchive from "@/components/blog/BlogArchive";
import { blogTopics, getBlogTopic, getPostsForTopic } from "@/data/blog";
import { createSocialMetadata } from "@/lib/seo";
import { siteCopy } from "@/data/content/blog";


const siteUrl = "https://desaisystems.com";
type BlogTopicPageProps = PageProps<"/blog/topic/[topic]">;

export function generateStaticParams() {
  return blogTopics.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({
  params,
}: BlogTopicPageProps): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = getBlogTopic(slug);

  if (!topic) {
    return {
      title: siteCopy["app_blog_topic_topic_page"]["property_title_001"],
      robots: { index: false, follow: false },
    };
  }

  const title = `${topic.name} | Desai Systems Blogs`;
  const description = topic.description;
  const url = `${siteUrl}/blogs/topic/${topic.slug}`;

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

export default async function BlogTopicPage({ params }: BlogTopicPageProps) {
  const { topic: slug } = await params;
  const topic = getBlogTopic(slug);

  if (!topic) {
    notFound();
  }

  const posts = getPostsForTopic(topic.slug);

  return (
    <BlogArchive
      title={topic.name}
      description={topic.description}
      posts={posts}
      archiveType="topic"
      archiveName={topic.slug}
    />
  );
}
