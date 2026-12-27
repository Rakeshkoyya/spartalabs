import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  adjacentPosts,
  blogPosts,
  getPost,
  headingId,
  readingMinutes,
  type BlogBlock,
  type BlogSection,
} from "@/content/blog";
import { blogPostSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { OnThisPage } from "@/components/blog/on-this-page";
import { JsonLd } from "@/components/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const metadata = pageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${slug}`,
  });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" } };
}

/**
 * Laid out like product documentation: the post's own sections on the left,
 * the article in the middle, the next post on the right. Below `lg` the
 * section menu folds into a disclosure above the article.
 */
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const anchors = post.body.map(({ heading }) => ({ id: headingId(heading), label: heading }));
  const { previous, next } = adjacentPosts(post);

  return (
    <>
      <JsonLd data={blogPostSchema(post)} />
      <Container className="grid gap-10 pt-28 pb-20 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12 lg:pt-32 xl:grid-cols-[14rem_minmax(0,1fr)_12.5rem]">
        <aside className="border-hairline hidden border-r pr-4 lg:block">
          <div className="sticky top-28">
            <p className="text-muted mb-2 px-3 text-sm">In this post</p>
            <OnThisPage anchors={anchors} />
          </div>
        </aside>

        <article className="min-w-0">
          <Breadcrumbs
            trail={[
              { label: "Blog", href: "/blog" },
              { label: post.topic, name: post.title, href: `/blog/${post.slug}` },
            ]}
          />
          <h1 className="text-h2 text-ink mt-5 font-semibold text-balance">{post.title}</h1>
          <p className="text-lede text-muted mt-4 max-w-[60ch]">{post.summary}</p>
          <p className="text-muted mt-4 text-sm">
            {post.author} · {readingMinutes(post)} min read
          </p>

          <div className="mt-8 lg:hidden">
            <Disclosure label="In this post">
              <OnThisPage anchors={anchors} />
            </Disclosure>
          </div>

          <div className="mt-12 flex flex-col gap-12">
            {post.body.map((section) => (
              <PostSection key={section.heading} section={section} />
            ))}
          </div>

          <nav aria-label="More posts" className="mt-16 grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link
                href={`/blog/${previous.slug}`}
                className="card group flex items-center gap-4 p-5"
              >
                <ArrowLeft aria-hidden className="text-muted size-4 shrink-0" />
                <span>
                  <span className="text-muted block text-sm">Previous</span>
                  <span className="text-ink group-hover:text-accent font-medium transition-colors">
                    {previous.title}
                  </span>
                </span>
              </Link>
            ) : null}
            <Link
              href={`/blog/${next.slug}`}
              className="card group flex items-center justify-end gap-4 p-5 text-right sm:col-start-2"
            >
              <span>
                <span className="text-muted block text-sm">Next</span>
                <span className="text-ink group-hover:text-accent font-medium transition-colors">
                  {next.title}
                </span>
              </span>
              <ArrowRight aria-hidden className="text-muted size-4 shrink-0" />
            </Link>
          </nav>
        </article>

        <aside className="hidden xl:block">
          <Link href={`/blog/${next.slug}`} className="card group sticky top-28 block p-5">
            <span className="text-muted flex items-center justify-between text-sm">
              Next blog
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
            <span className="text-ink group-hover:text-accent mt-3 block leading-snug font-medium transition-colors">
              {next.title}
            </span>
          </Link>
        </aside>
      </Container>

      <CtaBand />
    </>
  );
}

function PostSection({ section }: { section: BlogSection }) {
  const id = headingId(section.heading);
  return (
    <section aria-labelledby={id} className="text-muted flex flex-col gap-4 leading-relaxed">
      <h2 id={id} className="text-h3 text-ink scroll-mt-28 font-semibold">
        {section.heading}
      </h2>
      <BlockContent block={section} />
      {section.topics?.map((topic) => (
        <div key={topic.heading} className="mt-4 flex flex-col gap-4">
          <h3 className="text-ink text-lg font-semibold">{topic.heading}</h3>
          <BlockContent block={topic} />
        </div>
      ))}
      {section.cards ? (
        <ul className="mt-2 grid gap-4 sm:grid-cols-2">
          {section.cards.map((card) => (
            <li key={card.href}>
              <Link href={card.href} className="card group flex h-full items-start gap-4 p-5">
                <span className="bg-accent-wash text-accent grid size-9 shrink-0 place-items-center rounded-lg">
                  <ArrowUpRight aria-hidden className="size-4" />
                </span>
                <span>
                  <span className="text-ink group-hover:text-accent block font-medium transition-colors">
                    {card.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed">{card.body}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function BlockContent({ block }: { block: BlogBlock }) {
  return (
    <>
      {block.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {block.points ? (
        <ul className="flex list-disc flex-col gap-2 pl-6">
          {block.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
      {block.steps ? (
        <ol className="flex list-decimal flex-col gap-2 pl-6">
          {block.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
      {block.prompts?.map((prompt) => (
        <figure key={prompt.text} className="border-hairline bg-surface rounded-xl border p-5">
          <figcaption className="text-accent text-sm font-medium">
            {prompt.label ?? "Example prompt"}
          </figcaption>
          {/* Wraps instead of scrolling: these are sentences, not code. */}
          <p className="text-ink mt-2 text-[0.9375rem] break-words whitespace-pre-wrap">
            {prompt.text}
          </p>
        </figure>
      ))}
      {block.table ? (
        <table className="border-hairline w-full border-t text-left text-[0.9375rem]">
          <thead>
            <tr className="border-hairline-strong border-b">
              {block.table.head.map((cell) => (
                <th key={cell} scope="col" className="text-ink py-3 pr-4 font-semibold">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row[0]} className="border-hairline border-b align-top">
                {row.map((cell) => (
                  <td key={cell} className="py-3 pr-4">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </>
  );
}

function Disclosure({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details className="border-hairline-strong group rounded-xl border">
      <summary className="text-ink flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown
          aria-hidden
          className="text-muted size-4 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="px-4 pt-2 pb-4">{children}</div>
    </details>
  );
}
