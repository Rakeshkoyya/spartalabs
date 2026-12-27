import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/content/blog";
import { PostGrid } from "@/components/blog/post-card";
import { Section, SectionHeader } from "@/components/ui/section";

/** The home page preview: the three latest posts. */
export function BlogSection() {
  return (
    <Section id="blog" label="Blog" tone="surface">
      <SectionHeader index="06" kicker="Blog" title="Notes from the work." />
      <div className="mt-12">
        <PostGrid posts={blogPosts.slice(0, 3)} />
      </div>
      <Link
        href="/blog"
        className="text-accent font-display group mt-8 flex min-h-11 w-fit items-center gap-2 font-semibold"
      >
        All posts
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </Link>
    </Section>
  );
}
