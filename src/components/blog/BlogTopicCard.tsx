import Link from "next/link";

import type { BlogTopic } from "@/data/blog";

type BlogTopicCardProps = {
  topic: BlogTopic;
  articleCount: number;
};

export default function BlogTopicCard({
  topic,
  articleCount,
}: BlogTopicCardProps) {
  const Icon = topic.icon;

  return (
    <Link
      href={`/blogs/topic/${topic.slug}`}
      className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-[var(--ds-systems)] hover:shadow-lg"
    >
      <span className="inline-flex rounded-xl bg-blue-50 p-3 text-[var(--ds-systems)]">
        <Icon size={24} aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-xl font-bold text-[var(--ds-desai)] group-hover:text-[var(--ds-systems)]">
        {topic.name}
      </h3>
      <p className="mt-2 leading-7 text-gray-600">{topic.description}</p>
      <span className="mt-4 inline-block text-sm font-semibold text-[var(--ds-systems)]">
        {articleCount} {articleCount === 1 ? "article" : "articles"}
      </span>
    </Link>
  );
}
