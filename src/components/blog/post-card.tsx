import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readingMinutes, type BlogPost } from "@/content/blog";

/** One post, shared by the blog index, the home page and "Keep reading". */
export function PostCard({
  post,
  headingLevel: Heading = "h3",
}: {
  post: BlogPost;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col p-6 md:p-7">
      <span className="flex items-start justify-between gap-4">
        <span className="text-accent text-sm font-medium">{post.topic}</span>
        <ArrowUpRight
          aria-hidden
          className="text-muted group-hover:text-accent size-5 shrink-0 transition-colors"
        />
      </span>
      <Heading className="text-h3 text-ink group-hover:text-accent mt-4 font-semibold transition-colors">
        {post.title}
      </Heading>
      <span className="text-muted mt-3 block text-[0.9375rem] leading-relaxed">{post.summary}</span>
      <span className="text-muted mt-auto block pt-6 text-sm">{readingMinutes(post)} min read</span>
    </Link>
  );
}

export function PostGrid({
  posts,
  headingLevel,
}: {
  posts: BlogPost[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug}>
          <PostCard post={post} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
