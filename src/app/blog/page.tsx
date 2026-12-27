import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { blogPosts } from "@/content/blog";
import { PostGrid } from "@/components/blog/post-card";
import { CtaBand } from "@/components/sections/cta-band";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Sparta Labs",
  description:
    "Practical guides to prompt engineering, AI automation, internal tools and websites, from the team at Sparta Labs.",
  path: "/blog",
  absoluteTitle: true,
});

export default function BlogPage() {
  return (
    <>
      {/* No hero, by client decision: the posts start right under the header. */}
      <Container className="pt-28 pb-20 lg:pt-32">
        <h1 className="sr-only">Blog</h1>
        <PostGrid posts={blogPosts} headingLevel="h2" />
      </Container>

      <CtaBand />
    </>
  );
}
