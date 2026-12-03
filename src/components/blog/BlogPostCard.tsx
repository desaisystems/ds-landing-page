import Image from "next/image";
import Link from "next/link";

import { getBlogTag, type BlogPost } from "@/data/blog";
import { siteCopy } from "@/data/content/blog";


type BlogPostCardProps = {
  post: BlogPost;
};

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/blogs/${post.slug}`}
        className="group block"
        aria-label={`Read ${post.title}`}
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-blue-50">
          <Image
            src={post.coverImage}
            alt={post.coverAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <div className="p-6 sm:p-7">
          <span className="text-sm font-semibold text-[var(--ds-systems)]">
            {post.readingMinutes} {siteCopy["components_blog_BlogPostCard"]["text_001"]}</span>
          <span className="mt-2 block text-xs text-gray-500">
            {post.author ? `By ${post.author}` : "Published by Desai Systems"}
            {post.reviewedAt && (
              <> · Reviewed {new Date(`${post.reviewedAt}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</>
            )}
          </span>
          <h3 className="mt-3 text-xl font-bold leading-snug text-[var(--ds-desai)] group-hover:text-[var(--ds-systems)]">
            {post.title}
          </h3>
          <p className="mt-3 leading-7 text-gray-600">{post.excerpt}</p>
        </div>
      </Link>
      <div className="flex flex-wrap gap-2 px-6 pb-6 sm:px-7 sm:pb-7">
        {post.tags.slice(0, 3).map((tag) => (
          <Link
            key={tag}
            href={`/blogs/tag/${tag}`}
            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-[var(--ds-systems)] transition hover:bg-blue-100"
          >
            {getBlogTag(tag)?.name ?? tag.replaceAll("-", " ")}
          </Link>
        ))}
      </div>
    </article>
  );
}
