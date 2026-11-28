import { siteConfig } from "@/config/site";

export const heroContent = {
  eyebrow: "For founders who built the product but can't find buyers",
  titleLead: "Know exactly",
  titleGradient: "where to find",
  titleRest: "your first customers",
  sub: `${siteConfig.name} scans your positioning, matches your price to the right channels, and hands you a 30-day daily checklist with every draft pre-written. Nine growth modules. One afternoon to set up. Zero fluff.`,
  meta: ["No signup", "Works offline", "Demo data — nothing leaves your browser"],
} as const;

export const trustStripItems = [
  "9 growth modules",
  "30-day daily action plan",
  "Every draft pre-written",
  "Plan → Do → Measure → Adjust",
] as const;

export const problemSection = {
  eyebrow: "The real startup killer",
  title: "Building the product was the easy part",
  description:
    "Most great products don't die from bad code. They die quietly — ignored, invisible and leaking the few users they had.",
  cards: [
    {
      id: "invisible",
      title: "You're invisible",
      description:
        "You shipped something genuinely good, but nobody searching, scrolling or asking ever finds it. A great product with zero distribution is a hobby.",
      icon: "search" as const,
    },
    {
      id: "everywhere",
      title: "You're everywhere, so you're nowhere",
      description:
        "Posting a little on six channels means real traction on none. Beginners fail by doing everything at once — focus is the entire strategy.",
      icon: "target" as const,
    },
    {
      id: "leaking",
      title: "You're leaking users",
      description:
        "Even the visitors you win don't stay: a confusing headline loses them in five seconds, and no welcome email ever brings them back.",
      icon: "leak" as const,
    },
  ],
};

export const howSection = {
  eyebrow: "Plan → Do → Measure → Adjust",
  title: 'From "no idea where to start" to a daily checklist',
  description:
    "Four steps, one afternoon. The demo runs on realistic sample data so you can feel the full loop end to end.",
  steps: [
    {
      title: "Describe your product",
      description:
        "A two-minute form: what you built, who it's for, your price point, budget and weekly hours. Or load one of three ready examples.",
    },
    {
      title: "Get the scan",
      description:
        "The analyzer audits your messaging, profiles your buyers, and matches exactly two channels to your price — not twelve.",
    },
    {
      title: "Execute daily",
      description:
        "2-3 small tasks a day for 30 days. Launch packs, buyer replies, outreach sequences — every draft is already written.",
    },
    {
      title: "Measure & adjust",
      description:
        "Log weekly numbers. The scoreboard's AI coach says what to do more of, what to keep testing, and what to stop — in plain words.",
    },
  ],
};

export type ModuleIconId =
  | "audit"
  | "channels"
  | "pack"
  | "buyers"
  | "seo"
  | "outreach"
  | "marketplaces"
  | "loops"
  | "plan";

export const featuresSection = {
  eyebrow: "Everything in one dashboard",
  title: "Nine modules that cover the whole go-to-market",
  description:
    "Each module is one screen in the demo dashboard, loaded with realistic sample data. Click any card to open its screen.",
  modules: [
    {
      num: "01",
      slug: "audit",
      icon: "audit" as ModuleIconId,
      title: "Website Positioning & Competitor Analyzer",
      description:
        "Scans your site like a first-time visitor: rewrites confusing headlines, defines clear customer profiles, and finds 3-5 direct competitors with your gap in each.",
      linkLabel: "Open Website Audit ↗",
    },
    {
      num: "02",
      slug: "channels",
      icon: "channels" as ModuleIconId,
      title: "Channel-Fit & Buyer Match Engine",
      description:
        "Picks only the best two channels for your price point and audience — SEO and directories for a $15 tool, LinkedIn outreach for a $300 one — and explains what to skip.",
      linkLabel: "Open Channel Match ↗",
    },
    {
      num: "03",
      slug: "pack",
      icon: "pack" as ModuleIconId,
      title: "Directory & Launch Pack Generator",
      description:
        "Taglines, short descriptions, feature bullets and step-by-step submission checklists for Product Hunt, AlternativeTo, SaaSHub and niche directories.",
      linkLabel: "Open Launch Pack ↗",
    },
    {
      num: "04",
      slug: "buyers",
      icon: "buyers" as ModuleIconId,
      title: "High-Intent Buyer & Community Finder",
      description:
        "Finds people already complaining about your exact problem on Reddit, LinkedIn and forums — and drafts a helpful, non-spammy reply for each one.",
      linkLabel: "Open Buyer Finder ↗",
    },
    {
      num: "05",
      slug: "seo",
      icon: "seo" as ModuleIconId,
      title: "Bottom-Funnel SEO & AI Search (GEO)",
      description:
        '"Your App vs Competitor" pages, "Best Alternatives" roundups and FAQ schema — written to catch buyers on Google and inside ChatGPT and Gemini answers.',
      linkLabel: "Open SEO & GEO ↗",
    },
    {
      num: "06",
      slug: "outreach",
      icon: "outreach" as ModuleIconId,
      title: "Outreach & Creator Partnership Engine",
      description:
        "Newsletter writers, micro-influencers and ideal LinkedIn prospects — plus short, personalized 3-step email and DM sequences that get replies.",
      linkLabel: "Open Outreach ↗",
    },
    {
      num: "07",
      slug: "marketplaces",
      icon: "marketplaces" as ModuleIconId,
      title: "Integration & App Marketplace Launcher",
      description:
        "Checks where your product fits — Slack, Chrome, Shopify, Zapier, Figma — and writes complete store listings plus setup guides for each marketplace.",
      linkLabel: "Open Marketplaces ↗",
    },
    {
      num: "08",
      slug: "loops",
      icon: "loops" as ModuleIconId,
      title: "Viral Loop & Retention Booster",
      description:
        '"Powered by" badges, referral rewards, free mini-tools — plus three ready welcome emails that stop the leaky bucket before it starts.',
      linkLabel: "Open Growth Loops ↗",
    },
    {
      num: "09",
      slug: "plan",
      icon: "plan" as ModuleIconId,
      title: "30-Day Checklist & Growth Tracker",
      description:
        "2-3 small tasks a day, every draft pre-written. Log weekly visitor and signup numbers and the AI coach tells you what to do more of — and what to stop.",
      linkLabel: "Open Daily Plan ↗",
    },
  ],
};

export const miniDemoSection = {
  eyebrow: "Try the match engine",
  title: "See the channel match in five seconds",
  description:
    "Type any product idea. The mini engine picks the two channels it would focus on — the real dashboard explains and executes them.",
  inputPlaceholder: "Type your product... e.g. invoicing for freelancers",
  submitLabel: "Find my channels",
  ctaLabel: "See the full plan, drafts and scoreboard in the dashboard ↗",
};

export type PricingPlan = {
  id: string;
  name: string;
  monthly: number;
  yearly: number;
  tagline: string;
  features: string[];
  cta: string;
  ctaVariant: "primary" | "ghost";
  highlight?: boolean;
  flag?: string;
};

export const pricingSection = {
  eyebrow: "Simple pricing",
  title: "Start free, upgrade when it pays for itself",
  description:
    "The demo dashboard is fully open — pricing below is what the real product would charge.",
  note: "All three buttons open the same free demo. No payment, no signup, no backend.",
  plans: [
    {
      id: "free",
      name: "Free",
      monthly: 0,
      yearly: 0,
      tagline: "See the whole system with one project",
      features: [
        "1 project",
        "Website audit + channel match",
        "7-day starter checklist",
        "Buyer Finder (5 posts)",
        "Watermarked exports",
      ],
      cta: "Start free",
      ctaVariant: "ghost",
    },
    {
      id: "pro",
      name: "Pro",
      monthly: 29,
      yearly: 23,
      tagline: "For solo founders doing distribution seriously",
      features: [
        "3 projects",
        "All 9 growth modules",
        "Full 30-day daily plan",
        "SEO/GEO drafts + CSV export",
        "Unlimited outreach & reply drafts",
      ],
      cta: "Go Pro",
      ctaVariant: "primary",
      highlight: true,
      flag: "Most popular",
    },
    {
      id: "team",
      name: "Team",
      monthly: 59,
      yearly: 47,
      tagline: "For agencies running client growth",
      features: [
        "10 projects",
        "5 team seats",
        "Shared scoreboard + weekly digest",
        "Client-ready PDF reports",
        "Priority support",
      ],
      cta: "Get Team",
      ctaVariant: "ghost",
    },
  ] satisfies PricingPlan[],
};

export const faqSection = {
  eyebrow: "Questions",
  title: "Frequently asked",
  items: [
    {
      q: "Is the AI output real?",
      a: "In this demo, everything is simulated — no crawling, no API calls, no data leaves your browser. In the real product, the scanner reads your site and drafts are generated by AI, but always editable by you.",
    },
    {
      q: "Do I need to connect my website?",
      a: "For the demo, no — the Website Audit screen shows a simulated scan. In the real product you paste your URL and the analyzer rewrites headlines, profiles and competitor lists from your actual page.",
    },
    {
      q: "I'm pre-launch with zero visitors. Does this still work?",
      a: "Yes — that is the best time. Directories, communities and outreach work without any existing traffic, and the plan starts with assets you can build in days.",
    },
    {
      q: "Does this work for e-commerce or services, not just SaaS?",
      a: "Yes. The channel engine matches channels to your price point and audience — load the candle shop or designer examples in Setup and watch the whole plan change.",
    },
    {
      q: "How is this different from just asking ChatGPT?",
      a: `ChatGPT gives you a chat; ${siteConfig.name} gives you a system — nine connected modules that turn analysis into a daily checklist, track your numbers weekly, and tell you what to fix next. Execution, not another wall of text.`,
    },
  ],
};

export const finalCtaSection = {
  title: "Your plan is already written. Go execute it.",
  description:
    "Open the demo dashboard, load an example or describe your product, and start Day 1 in the next five minutes.",
  cta: "Open the demo dashboard",
};