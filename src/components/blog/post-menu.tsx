import Link from "next/link";
import { postsByTopic } from "@/content/blog";
import { cn } from "@/lib/utils";

/** Every post, grouped by topic, with the open one marked. */
export function PostMenu({ current }: { current: string }) {
  return (
    <nav aria-label="Blog posts" className="flex flex-col gap-6">
      {postsByTopic.map(({ topic, posts }) => (
        <div key={topic}>
          <p className="text-muted px-3 text-sm">{topic}</p>
          <ul className="mt-2 flex flex-col gap-0.5">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  aria-current={post.slug === current ? "page" : undefined}
                  className={cn(
                    "block rounded-lg px-3 py-2 text-sm leading-snug font-medium transition-colors duration-200",
                    post.slug === current
                      ? "bg-accent-wash text-accent"
                      : "text-ink hover:text-accent",
                  )}
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
