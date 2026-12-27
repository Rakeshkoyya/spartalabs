/**
 * Single source of truth for company facts.
 *
 * Anything the client has not yet supplied is `null` rather than a plausible
 * guess, and the UI renders only what exists. See docs/SITE-BLUEPRINT.md §16 for
 * the outstanding list — `null` here is a content blocker, not a bug.
 */

export const site = {
  name: "Sparta Labs",
  domain: "spartalabs.in",
  url: "https://spartalabs.in",
  tagline: "Software built around how your business actually runs.",
  /** The short version of the name story, for the footer and social bios. */
  spartanLine: "Expert engineers, disciplined builds, nothing you don't need.",
  /**
   * Who we serve, as visitors read it. The office city stays out of visible
   * copy (see .ui-craft/design.md) and lives only in metadata and schema.
   * TODO(content): confirm the country list.
   */
  markets: "India, the US and the UAE",
  /** The line under the logo. */
  motto: ["Ideas", "Products", "Real impact"],
  description:
    "Sparta Labs is an IT services and software development company in Hyderabad, India. We study your operations first, then design and build the system your team needs — custom business platforms, websites, mobile apps, AI and automation, under one plan.",
  /**
   * Sets the company apart from unrelated businesses that share the name
   * (notably a Brazilian software firm). Fed to structured data and llms.txt.
   */
  disambiguation:
    "Sparta Labs (spartalabs.in) is an IT services company based in Hyderabad, Telangana, India. It is not affiliated with Sparta Labs of Blumenau, Brazil (spartalabs.com.br) or any other company using a similar name.",
  locale: "en-IN",
} as const;

/** TODO(content): supplied by the client before launch. */
/**
 * The canonical origin for this deployment.
 *
 * Set NEXT_PUBLIC_SITE_URL to https://spartalabs.in on the Vercel production
 * environment so canonicals and structured data name the real domain even
 * before DNS is pointed. Preview deploys fall back to their own URL, which
 * keeps their metadata self-consistent instead of advertising production.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return site.url;
}

/**
 * Preview deploys must never be indexed: a *.vercel.app copy of the site
 * competing with spartalabs.in in search results is a self-inflicted wound.
 * Anything that is not a Vercel preview is treated as indexable, so a
 * non-Vercel host is never accidentally hidden.
 */
export const isIndexable =
  process.env.VERCEL_ENV !== "preview" && process.env.VERCEL_ENV !== "development";

export const company: {
  legalName: string | null;
  founded: string | null;
  city: string | null;
  region: string | null;
  country: string;
  addressLines: string[] | null;
  cin: string | null;
  gstin: string | null;
} = {
  legalName: null,
  founded: null,
  city: "Hyderabad",
  region: "Telangana",
  country: "India",
  addressLines: null,
  cin: null,
  gstin: null,
};

/**
 * TODO(content): WhatsApp, booking link, working hours and LinkedIn before
 * launch — some buyers never use a form.
 */
export const contact: {
  email: string;
  phones: string[];
  whatsapp: string | null;
  /** A scheduling page (e.g. Calendly). Shown beside the form and after submit. */
  bookingUrl: string | null;
  /** e.g. "10:00–19:00 IST, calls until 23:00 IST for US and UK clients". */
  workingHours: string | null;
  linkedin: string | null;
  /** Separate inbox for applications; falls back to `email` while null. */
  careersEmail: string | null;
  responseTime: string;
} = {
  email: "hello@spartalabs.in",
  phones: ["+91 79939 91162", "+91 90305 95999"],
  whatsapp: null,
  bookingUrl: null,
  workingHours: null,
  linkedin: null,
  careersEmail: null,
  responseTime: "within one working day",
};

/** Six items maximum (Blog added by client decision, 2026-12-27). Contact is the CTA, so it does not also take a nav slot. */
export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "For agencies", href: "/agencies" },
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
] as const;

export const primaryCta = { label: "Book a discovery call", href: "/contact" } as const;

/** The agency path's CTA: same form, with "Agency" preselected. */
export const partnerCta = { label: "Book a partner call", href: "/contact?as=agency" } as const;

/**
 * The client brochure, served from /public. A copy of
 * brochure/Sparta-Labs-Brochure.pdf — re-copy it whenever the PDF is rebuilt.
 */
export const brochure = {
  href: "/sparta-labs-brochure.pdf",
  fileName: "Sparta-Labs-Brochure.pdf",
  label: "Download brochure",
  meta: "PDF · 12 pages · 5 MB",
} as const;

/** The service lines printed under the logo and on the brochure cover. */
export const serviceLines = [
  "Websites",
  "Apps",
  "AI Automations",
  "AI Solutions",
  "Custom Platforms",
] as const;

export function telHref(phone: string) {
  return `tel:${phone.replace(/\s+/g, "")}`;
}

export const legalNav = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
] as const;

export const social: { label: string; href: string }[] = [
  // TODO(content): confirm handles before launch.
];
