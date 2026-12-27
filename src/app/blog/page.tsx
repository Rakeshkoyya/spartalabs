import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { blogPosts } from "@/content/blog";
import { PostGrid } from "@/components/blog/post-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";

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
      <PageHero
        kicker="Blog"
        title="Notes from the work."
        lede="Practical articles on prompt engineering, AI automation, internal tools, websites and working with agencies."
      >
        <div className="mt-8">
          <Breadcrumbs trail={[{ label: "Blog", href: "/blog" }]} />
        </div>
      </PageHero>

      <Section label="All posts">
        <PostGrid posts={blogPosts} headingLevel="h2" />
      </Section>

      <CtaBand />
    </>
  );
}
