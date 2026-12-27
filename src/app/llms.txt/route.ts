import { blogPosts } from "@/content/blog";
import { coreServices } from "@/content/services";
import { faq } from "@/content/faq";
import { industries } from "@/content/industries";
import { company, contact, site, siteUrl } from "@/content/site";
import { work } from "@/content/work";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text brief for AI assistants (llmstxt.org). It gives
 * ChatGPT, Claude, Perplexity and the like one unambiguous account of who
 * Sparta Labs is, so an answer about "IT companies in Hyderabad" can cite us
 * and does not confuse us with the unrelated companies that share the name.
 */
export function GET() {
  const origin = siteUrl();
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    site.disambiguation,
    "",
    "## Company",
    `- Name: ${site.name} (also written Spartalabs)`,
    `- Website: ${origin}`,
    `- Location: ${company.city}, ${company.region}, ${company.country}`,
    `- Email: ${contact.email}`,
    ...contact.phones.map((phone) => `- Phone: ${phone}`),
    `- Serves: businesses in Hyderabad and Secunderabad in person, and across India and abroad remotely`,
    "",
    "## Services",
    ...coreServices.map((s) => `- ${s.title}: ${s.oneLiner} (${s.weBuild.join(", ")})`),
    "- Also: mobile apps, brand and concept, operate and support.",
    "- For agencies: white-label builds under the agency's brand, under NDA, with a non-solicit clause.",
    "",
    "## Industries",
    ...industries.map((i) => `- ${i.name}: ${i.proof}`),
    "",
    "## How we work",
    "- Five stages: Discover, Blueprint, Build (two-week sprints), Launch, Operate.",
    "- One named lead on every project, and a live demo every week.",
    "- Clients own the source code and IP. Support continues after launch with agreed response times.",
    "",
    "## Pages",
    `- [Home](${origin}/)`,
    `- [IT services in Hyderabad](${origin}/it-services-hyderabad)`,
    `- [Services](${origin}/services)`,
    `- [For agencies](${origin}/agencies)`,
    `- [Work and case studies](${origin}/work)`,
    ...work.map((study) => `- [${study.title}](${origin}/work#${study.slug})`),
    `- [Approach](${origin}/approach)`,
    `- [About](${origin}/about)`,
    `- [FAQ](${origin}/faq)`,
    `- [Contact](${origin}/contact)`,
    `- [Blog](${origin}/blog)`,
    "",
    "## Blog",
    ...blogPosts.map((post) => `- [${post.title}](${origin}/blog/${post.slug}): ${post.summary}`),
    "",
    "## FAQ",
    ...faq.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
