import {
  promptEngineeringAdvanced,
  promptEngineeringBeginner,
} from "@/content/blog-prompt-engineering";

/**
 * Blog — docs/SITE-BLUEPRINT.md §11. Short articles from real work.
 *
 * Posts carry no dates, by client decision (2026-12-27); they show in the order
 * written here. To publish a post, add an entry to `blogPosts`. The listing, home page preview,
 * sitemap, structured data and llms.txt all read from here.
 * Same rule as the rest of the site: no client detail or figure that is not
 * already confirmed elsewhere in src/content/.
 */

export type BlogTopic =
  "AI automation" | "Internal tools" | "Websites" | "Working with agencies" | "Prompt engineering";

export type BlogCard = { title: string; body: string; href: string };

/** The content that can sit under any heading, rendered in this order. */
export type BlogBlock = {
  heading: string;
  paragraphs: string[];
  /** Bullets. */
  points?: string[];
  /** A numbered list. */
  steps?: string[];
  /** Example prompts, set as typed. */
  prompts?: { label?: string; text: string }[];
  table?: { head: string[]; rows: string[][] };
};

/** Section headings must be unique within a post: they fill the "On this page" menu. */
export type BlogSection = BlogBlock & {
  /** Sub-headed parts of a long section. */
  topics?: BlogBlock[];
  /** Link cards that close the section: pages or posts to go to next. */
  cards?: BlogCard[];
};

export type BlogPost = {
  slug: string;
  title: string;
  /** One line, used on the listing and as the meta description. */
  summary: string;
  topic: BlogTopic;
  author: string;
  body: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  promptEngineeringBeginner,
  promptEngineeringAdvanced,
  {
    slug: "map-your-workflow-before-writing-code",
    title: "Why we map your workflow before writing code",
    summary:
      "Most software projects go wrong before the first line of code. Here is what we look for in the first sessions, and what you get from them.",
    topic: "Internal tools",
    author: "Sparta Labs",
    body: [
      {
        heading: "What people say and what they do",
        paragraphs: [
          "Ask a manager how an order, an admission or an approval moves through the business and you will get a clean answer in five steps. Sit beside the person who does it and you will usually see more: a call to check something the form doesn't ask, a second spreadsheet, a message to the one colleague who knows the exception.",
          "Those extra steps are the real process. Software built from the clean answer looks right in the demo and gets abandoned soon after launch, because it has no place for the work people were already doing.",
        ],
      },
      {
        heading: "Workarounds are requirements",
        paragraphs: [
          "A side spreadsheet is not bad behaviour. It is a feature request that nobody wrote down. Someone needed a number, a reminder or a check that the official system didn't give them, so they made one.",
          'When we find a workaround, we ask what would break if it disappeared tomorrow. If the answer is "nothing", it can go. If the answer is "we\'d miss payments", it belongs in the new system.',
        ],
      },
      {
        heading: "What we ask in the first sessions",
        paragraphs: [
          "Discovery takes two or three short sessions with the people who do the work, not only the people who manage it. The questions are simple:",
        ],
        points: [
          "What starts this task, and how do you know it is finished?",
          "Where do you type the same thing twice?",
          "What do you check by hand because you don't trust the system?",
          "Who do you message when something is unusual?",
          "Which report do you rebuild every week or month?",
        ],
      },
      {
        heading: "What you get at the end",
        paragraphs: [
          "You get a workflow map and a list of what to fix first. The map shows each step, who owns it, and where information gets copied, lost or delayed.",
          "The list is often shorter than people expect. Some problems need software. Some need a rule, such as one person owning the final version of a file. And some are already solved by a product you can buy, in which case we'll tell you.",
        ],
      },
      {
        heading: "Try it yourself first",
        paragraphs: [
          "You can do a small version of this without us, and whatever you build or buy afterwards will be better for it:",
        ],
        steps: [
          "Pick one process that annoys everybody.",
          "Follow a single real case from start to finish.",
          "Write down every tool it touches.",
          "Mark every time someone waits.",
        ],
        cards: [
          {
            title: "Our five-stage approach",
            body: "What happens after the workflow map, and what we need from you at each stage.",
            href: "/approach",
          },
          {
            title: "Custom or off-the-shelf?",
            body: "How to decide once you know what needs fixing.",
            href: "/blog/custom-software-or-off-the-shelf",
          },
        ],
      },
    ],
  },
  {
    slug: "from-spreadsheets-to-one-system-trackbit",
    title: "From spreadsheets to one system: the TrackBit story",
    summary:
      "Schools run on registers, spreadsheets and message groups. What we learned building TrackBit, a school operating system with 10 modules.",
    topic: "Internal tools",
    author: "Sparta Labs",
    body: [
      {
        heading: "Where school information lives",
        paragraphs: [
          'A school produces a huge amount of information every day: who came, what was taught, who paid, who is falling behind. In many schools it lives in registers, spreadsheets and messaging groups. Each one works on its own. Together they can\'t answer a simple question like "how is Class 8 doing?"',
          "The people who feel this most are the directors. By the time the numbers have been collected and tidied up, the term is over.",
        ],
      },
      {
        heading: "The problem was not a lack of software",
        paragraphs: [
          "Tools for attendance, fees and exams already exist. The gap is between them. When attendance sits in one place and exam results in another, somebody has to join them by hand, and that person is usually a busy teacher.",
          "So TrackBit was designed as one system with 10 modules: attendance, syllabus planning, teacher load, student records, exams, support bands, tasks, fees, events and a parent portal. They share the same student and class records, so nothing has to be joined later.",
        ],
      },
      {
        heading: "Start with the busiest person",
        paragraphs: [
          "Every report a director wants depends on a teacher recording something. If recording is slow, it gets skipped, and the reports are wrong however good they look.",
          "That made the teacher's screen the most important one in the product. A teacher closes a period in one tap, in under 30 seconds. Everything else is built on that small action being easy.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "Directors see attendance, syllabus and fees live instead of at the end of term. Parents see progress without calling the school.",
        ],
      },
      {
        heading: "What this means outside schools",
        paragraphs: ["The same lessons hold for any team moving off spreadsheets:"],
        points: [
          "Share the core records first. Features are easy to add once everyone agrees on what a customer, student or job is.",
          "Design for the person entering the data, not the person reading the report.",
          "Judge the system by whether people use it on a busy day.",
        ],
        cards: [
          {
            title: "TrackBit in our work",
            body: "The case study: situation, what we built and what changed.",
            href: "/work#trackbit",
          },
          {
            title: "Map your workflow first",
            body: "How we find the real process behind the spreadsheets.",
            href: "/blog/map-your-workflow-before-writing-code",
          },
        ],
      },
    ],
  },
  {
    slug: "white-label-development-what-agencies-should-demand",
    title: "White-label development: what agencies should demand from a partner",
    summary:
      "Handing a client build to an outside team puts your name on their work. Seven things to get in writing before you do.",
    topic: "Working with agencies",
    author: "Sparta Labs",
    body: [
      {
        heading: "When white-label works",
        paragraphs: [
          "Your client asks for a portal, an app or an AI assistant. You don't have the developers, but you don't want to say no. A white-label partner builds it and you present it as your own.",
          "It works well when the terms are clear. When they aren't, the risk is all yours, because the client only knows your name. Whoever you choose, us included, ask for these seven things.",
        ],
      },
      {
        heading: "Protect the relationship",
        paragraphs: ["These three belong in the agreement, not in a friendly email:"],
        points: [
          "An NDA, signed before you share any client detail.",
          "A non-solicit clause. The partner never contacts, pitches or accepts work from your client.",
          "No trace of the partner in the work: not in the footer, the code comments or the admin login.",
        ],
      },
      {
        heading: "Protect the margin",
        paragraphs: [
          "If you sell a fixed price and buy by the hour, every surprise comes out of your pocket. Ask for a fixed quote with a written scope, and agree how changes will be priced before the first one arrives.",
        ],
      },
      {
        heading: "Protect the delivery",
        paragraphs: [
          "Ask who your one named contact is. You should not have to explain the project again to a different person each week.",
          'Ask to see working software every week, and to see it before your client does. A status report can say "80% done" for a month. A demo can\'t.',
        ],
      },
      {
        heading: "Protect the exit",
        paragraphs: [
          "Code, designs, logins and documents should transfer to you or your client on payment. If the partner hosts everything in their own accounts, you haven't bought a product. You've rented one.",
        ],
      },
      {
        heading: "Then start small",
        paragraphs: [
          "No checklist replaces working together. Give a new partner one small paid project first. You'll learn how they handle an unclear brief and a late change, which is what you really need to know.",
        ],
        cards: [
          {
            title: "How we work with agencies",
            body: "Our own answers to these seven points, and the ways to work with us.",
            href: "/agencies",
          },
          {
            title: "Agency questions",
            body: "NDAs, quotes and dedicated developers.",
            href: "/faq",
          },
        ],
      },
    ],
  },
  {
    slug: "what-to-automate-first-with-ai",
    title: "What to automate first with AI (and what to leave alone)",
    summary:
      "A simple way to pick your first AI automation: frequent, boring, easy to check. Plus the jobs that should stay with a person.",
    topic: "AI automation",
    author: "Sparta Labs",
    body: [
      {
        heading: "Start smaller than you think",
        paragraphs: [
          "The first AI project in a business often fails because it is too ambitious. Somebody asks for an assistant that can do everything, and nobody can say whether it is doing it well.",
          "A better first project is small, dull and used every day.",
        ],
      },
      {
        heading: "Four questions to test an idea",
        paragraphs: ["Take a task your team complains about and ask:"],
        steps: [
          "Does it happen often? A daily task pays back faster than a quarterly one.",
          "Is the input messy text, documents or messages? If it is already tidy data, ordinary automation is cheaper and more predictable than AI.",
          "Can a person check the result in seconds?",
          "What does a mistake cost? A wrong tag on an enquiry is fine. A wrong payment is not.",
        ],
      },
      {
        heading: "Good first projects",
        paragraphs: ["These tend to pass all four questions:"],
        points: [
          "Reading invoices and forms, and filling in the fields for someone to approve.",
          "Sorting incoming enquiries and drafting the first reply.",
          "Reminding your team about leads nobody has followed up.",
          "Answering staff questions from your own policies and documents, with a link to the source.",
        ],
      },
      {
        heading: "What to leave with a person",
        paragraphs: [
          "Keep people in charge of decisions about money, hiring, health, legal matters and unhappy customers. AI can gather the facts and prepare a draft. Someone accountable should make the call.",
          "Be careful with any process that nobody can explain, too. If your team can't agree on the right answer, an AI system won't settle it. It will just be wrong faster.",
        ],
      },
      {
        heading: "Run it beside the old way",
        paragraphs: [
          "Before you switch, let the automation work alongside your current process and compare the two. Count how often a person had to correct it. That one number tells you whether to expand, adjust or stop.",
          "After launch, keep watching it. Documents change, customers ask new things, and an automation nobody monitors gets worse without telling anyone.",
        ],
        cards: [
          {
            title: "AI automation services",
            body: "What we build, who it is for and what you get.",
            href: "/services",
          },
          {
            title: "Map your workflow first",
            body: "Find the repetitive work before you automate it.",
            href: "/blog/map-your-workflow-before-writing-code",
          },
        ],
      },
    ],
  },
  {
    slug: "custom-software-or-off-the-shelf",
    title: "Custom software or off-the-shelf? How to decide",
    summary:
      "We build custom software, and we still tell some people not to buy it. How to know which side of the line you are on.",
    topic: "Internal tools",
    author: "Sparta Labs",
    body: [
      {
        heading: "Why the choice matters",
        paragraphs: [
          "Custom software costs more at the start and takes longer than signing up for a tool. Sometimes it is worth it. Often it isn't, and it is better to find that out before you pay for it.",
        ],
      },
      {
        heading: "Buy when your process is ordinary",
        paragraphs: [
          "Accounting, payroll, email and basic project tracking work much the same way in most companies. Good products exist, and somebody else keeps them updated. If a tool covers most of what you need and the rest is habit, change the habit.",
        ],
      },
      {
        heading: "Build when the process is the business",
        paragraphs: ["Custom starts to make sense when several of these are true:"],
        points: [
          "The way you work is a reason customers choose you, and standard tools would flatten it.",
          "Your team keeps spreadsheets beside the software you already pay for.",
          "The same information is typed into two or more systems.",
          "No two reports agree, and every meeting starts by arguing about the numbers.",
          "Per-user fees grow faster than the value you get.",
        ],
      },
      {
        heading: "The option people forget",
        paragraphs: [
          "It is rarely all or nothing. Many teams should keep the tools that work and build only the missing piece: a dashboard that reads from all of them, an approval flow, or an integration that stops the double typing.",
          "This is usually the cheapest useful step. It also shows you what a bigger system would need to do, if you ever want one.",
        ],
      },
      {
        heading: "If you do build, check the exit",
        paragraphs: [
          "Compare costs over several years rather than on day one. Include subscriptions on one side and maintenance on the other. Software you own still needs care.",
          "Then ask three questions. If any answer is unclear, you are swapping one kind of lock-in for another:",
        ],
        steps: [
          "Who owns the source code?",
          "Whose name are the hosting accounts in?",
          "Could another developer take over?",
        ],
        cards: [
          {
            title: "What we build",
            body: "Internal software, websites and AI automations, and how we price them.",
            href: "/services",
          },
          {
            title: "The TrackBit story",
            body: "What moving off spreadsheets looked like for schools.",
            href: "/blog/from-spreadsheets-to-one-system-trackbit",
          },
        ],
      },
    ],
  },
  {
    slug: "website-redesign-checklist",
    title: "Before you redesign your website: a short checklist",
    summary:
      "A new look won't fix a site nobody can update. What to settle before you brief a designer, and what to check before you launch.",
    topic: "Websites",
    author: "Sparta Labs",
    body: [
      {
        heading: "What a redesign can and can’t fix",
        paragraphs: [
          'Most redesigns start with "it looks dated". That may be true, but looks are the part you can see. The reasons a site stops working are usually underneath: it is slow, it doesn\'t say what you do, or nobody can change it without calling a developer.',
        ],
      },
      {
        heading: "Decide the one job",
        paragraphs: [
          'Finish this sentence: "A good visit ends with the visitor…" Booking a call, placing an order and downloading a brochure lead to different sites. If your team gives three answers, settle that first. No design can do it for you.',
        ],
      },
      {
        heading: "Look at what you have",
        paragraphs: ["Before anything is deleted, find out:"],
        points: [
          "Which pages bring people in from search. Keep their addresses, or redirect them.",
          "Which pages nobody visits.",
          "What customers ask on the phone that the site should have answered.",
          "Who has the logins for the domain, hosting and analytics.",
        ],
      },
      {
        heading: "Write the words early",
        paragraphs: [
          "Late content is a common reason for a late website. Designs made around placeholder text also tend to break when the real text arrives. Draft the main pages first, even roughly, and design around them.",
        ],
      },
      {
        heading: "Make sure your team can update it",
        paragraphs: [
          "Ask for a demonstration of the everyday jobs: changing a price, adding a project, swapping a photo. We built a showcase site for an advertising agency whose own team updates it after every campaign. That was the point of the project, not an extra.",
        ],
      },
      {
        heading: "Before you launch",
        paragraphs: ["Check these on a real phone, using mobile data and not office Wi-Fi:"],
        points: [
          "The main page appears quickly and nothing jumps while it loads.",
          "Every form sends, and the message reaches a person.",
          "Old links lead somewhere useful.",
          "Analytics is recording visits.",
          "You own the domain, the hosting and the code.",
        ],
        cards: [
          {
            title: "Website services",
            body: "Business sites and online stores your team can update.",
            href: "/services",
          },
          {
            title: "See our work",
            body: "Including the showcase site an agency updates itself.",
            href: "/work",
          },
        ],
      },
    ],
  },
];

/** The topic menu beside every post. */
export const postsByTopic = [...new Set(blogPosts.map((post) => post.topic))].map((topic) => ({
  topic,
  posts: blogPosts.filter((post) => post.topic === topic),
}));

/** The order of the topic menu, which previous and next follow. */
const readingOrder = postsByTopic.flatMap((group) => group.posts);

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function adjacentPosts(post: BlogPost) {
  const index = readingOrder.indexOf(post);
  return { previous: readingOrder[index - 1], next: readingOrder[index + 1] };
}

/** The anchor for a section heading, e.g. "What changed" → "what-changed". */
export function headingId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function blockText(block: BlogBlock): string[] {
  return [
    block.heading,
    ...block.paragraphs,
    ...(block.points ?? []),
    ...(block.steps ?? []),
    ...(block.prompts ?? []).map((prompt) => prompt.text),
    ...(block.table ? [block.table.head, ...block.table.rows].flat() : []),
  ];
}

/** Minutes at 200 words a minute, rounded up. */
export function readingMinutes(post: BlogPost) {
  const text = post.body
    .flatMap((section) => [section, ...(section.topics ?? [])])
    .flatMap(blockText)
    .join(" ");
  return Math.ceil(text.split(/\s+/).length / 200);
}
