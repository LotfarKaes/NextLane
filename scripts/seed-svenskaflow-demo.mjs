/**
 * Adds SvenskaFlow (svenskaflow.se) to demo.json from public marketing copy.
 * Module bodies are adapted from the fokus SaaS template unless overwritten below.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const demoPath = path.join(__dirname, "../src/data/demo.json");
const demo = JSON.parse(fs.readFileSync(demoPath, "utf8"));

if (demo.examples.some((e) => e.id === "svenskaflow")) {
  console.log("svenskaflow already in demo.json — skip");
  process.exit(0);
}

const MODULE_KEYS = [
  "analysis",
  "channels",
  "launchPack",
  "buyers",
  "seo",
  "outreach",
  "marketplaces",
  "growthLoops",
  "plan",
  "results",
  "results2",
];

const SOURCE = "fokus";

for (const key of MODULE_KEYS) {
  if (demo[key]?.[SOURCE]) {
    demo[key].svenskaflow = structuredClone(demo[key][SOURCE]);
  }
}

demo.examples.push({
  id: "svenskaflow",
  productName: "SvenskaFlow",
  description:
    "One platform for newcomers: professional Swedish, curated Swedish job listings, and citizenship prep — language, careers, and integration in one place.",
  customer: "International professionals moving to Sweden (IT, healthcare, trades) who need Swedish for work and daily life",
  price: "Subscription (online, self-paced + job board)",
  businessType: "SaaS",
  hours: 10,
  budget: "$100-500",
  site: "svenskaflow.se",
});

demo.analysis.svenskaflow = {
  currentHeadline: "Learn Swedish. Land your dream job in Sweden.",
  verdict:
    "Passes the 5-second test better than most language apps: the promise is clear (language → job). Weakness: the page is long — 1 500+ modules, job cards, citizenship, testimonials — before a price or 'start free' anchor. Visitors may scroll past the offer comparing you to free Duolingo unless the 'jobs + citizenship' bundle is repeated early.",
  rewrites: [
    "Swedish for work + real job listings + citizenship prep — one platform for newcomers",
    "1 500+ workplace lessons and 500+ Swedish jobs — built for engineers, nurses, and trades",
    "From personnummer stress to fika confidence — learn Swedish that recruiters actually care about",
  ],
  icp: [
    {
      name: "Tech newcomer (0–18 months in Sweden)",
      traits:
        "Engineer or developer, English at work, A2–B1 Swedish, personnummer secured, targets Spotify/scale-up roles in Stockholm",
      pains:
        "Duolingo feels touristy; LinkedIn jobs are English-only but interviews need Swedish; citizenship rules feel opaque",
      where: [
        "Reddit r/TillSverige",
        "Facebook newcomer groups",
        "LinkedIn #lifeinSweden",
      ],
    },
    {
      name: "Healthcare / public sector newcomer",
      traits: "Nurse or care worker, needs vocational Swedish + citizenship knowledge, limited study time",
      pains: "SFI schedule doesn't fit shifts; must pass language + society knowledge for long-term stay",
      where: [
        "Arbetsförmedlingan pathways",
        "Migrant mentor networks",
        "YouTube Swedish-for-work channels",
      ],
    },
  ],
  competitors: [
    {
      name: "Duolingo",
      pricing: "Free; Super ~$7/mo",
      positioning: "Gamified language for everyone",
      strength: "Free, huge brand, daily habit loop",
      weakness: "Weak workplace Swedish and zero job or citizenship path",
      yourGap: "SvenskaFlow bundles profession lessons, job board, and 18 citizenship topics — integration, not streaks",
    },
    {
      name: "Babbel / Folkuniversitetet online",
      pricing: "~$7–15/mo or course fees",
      positioning: "Structured courses",
      strength: "Trusted pedagogy, clear levels",
      weakness: "No Swedish job aggregation or citizenship quiz track",
      yourGap: "Real job matches (e.g. tech roles) + AI interview practice positioning on site",
    },
    {
      name: "SFI (public adult education)",
      pricing: "Free (eligible residents)",
      positioning: "Government Swedish for immigrants",
      strength: "Free, recognised, in-person community",
      weakness: "Slow slots, generic curriculum, not job-search oriented",
      yourGap: "Online, professional vocabulary by industry, 10 interface languages",
    },
    {
      name: "LinkedIn Jobs alone",
      pricing: "Free browse",
      positioning: "Job search only",
      strength: "Every listing, filter by city",
      weakness: "No language upskilling; overwhelming for newcomers",
      yourGap: "Jobs + lessons in one flow; 4 800+ learners/month social proof on homepage",
    },
  ],
  positioning:
    "For international professionals building a life in Sweden, SvenskaFlow combines workplace Swedish (1 500+ modules), daily job listings, and citizenship preparation — so you move from first phrases to confident interviews without juggling Duolingo, Arbetsförmedlingen, and random PDFs.",
};

demo.channels.svenskaflow = {
  top: [
    {
      rank: 1,
      name: "Bottom-funnel SEO + GEO (work + citizenship intent)",
      fit: 93,
      effort: "Medium",
      timeToResult: "4–8 weeks",
      cost: "$0",
      why: "Searchers ask 'learn Swedish for work Sweden', 'citizenship test topics', and the same questions in ChatGPT. Comparison pages and FAQ match the site's 18 citizenship topics and profession tracks (IT 131 lessons, healthcare 120).",
    },
    {
      rank: 2,
      name: "Short-form video + newcomer communities",
      fit: 86,
      effort: "Medium",
      timeToResult: "2–4 weeks",
      cost: "$0–200",
      why: "Homepage shows 4 800+ learners/month and multilingual UI (10 languages). TikTok/Reels + r/TillSverige and Facebook groups reach people before they know SFI exists — job card screenshots (e.g. Spotify listing) are shareable proof.",
    },
  ],
  rejected: [
    {
      name: "Enterprise L&D outbound",
      reason: "Core buyer is individual newcomers, not HR buying 500 seats — Lexicon-style sales cycle is wrong motion.",
    },
    {
      name: "Product Hunt as sole channel",
      reason: "Useful launch spike for edtech, but retention comes from SEO and community, not PH audience alone.",
    },
    {
      name: "Generic display ads",
      reason: "Duolingo owns cheap language keywords; CPA only works with tight landing pages per profession (IT vs healthcare).",
    },
  ],
};

demo.launchPack.svenskaflow = {
  ...demo.launchPack.svenskaflow,
  taglines: [
    "SvenskaFlow — Swedish, jobs, and citizenship for newcomers",
    "Learn workplace Swedish. Browse 500+ jobs. Pass your citizenship prep.",
    "1 500+ lessons · 18 citizenship topics · Built for life in Sweden",
  ],
  shortDescription:
    "SvenskaFlow (svenskaflow.se) helps international professionals integrate: structured Swedish (grammar through workplace fika scenarios), aggregated job listings across Sweden, and 15–18 citizenship topics with quizzes. Supports 10 languages in the UI; 1 500+ lesson modules across professions including IT, healthcare, and SFI levels.",
  featureBullets: [
    "Three pillars: Language · Job market · Citizenship prep on one platform",
    "Profession tracks: Engineering/IT, healthcare, hospitality, SFI B–D, and more",
    "Workplace culture: fika scenarios, flat hierarchy tips, real dialogue lines",
    "Job board: filter by city and industry; listings updated daily (per site)",
    "Independent platform — study online at your own pace (info@svenskaflow.se)",
  ],
};

function adaptStrings(value) {
  if (typeof value === "string") {
    return value
      .replaceAll("Fokus", "SvenskaFlow")
      .replaceAll("fokus", "svenskaflow")
      .replaceAll("fokus.app", "svenskaflow.se")
      .replaceAll("$15/mo", "subscription")
      .replaceAll("solo consultant", "newcomer professional")
      .replaceAll("consultant", "newcomer")
      .replaceAll("consultants", "newcomers")
      .replaceAll("Trello", "Duolingo")
      .replaceAll("client work", "Swedish study")
      .replaceAll("client", "learner");
  }
  if (Array.isArray(value)) return value.map(adaptStrings);
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = adaptStrings(v);
    return out;
  }
  return value;
}

for (const key of MODULE_KEYS) {
  if (demo[key]?.svenskaflow && key !== "analysis" && key !== "channels") {
    if (key === "launchPack") {
      const kept = {
        taglines: demo.launchPack.svenskaflow.taglines,
        shortDescription: demo.launchPack.svenskaflow.shortDescription,
        featureBullets: demo.launchPack.svenskaflow.featureBullets,
      };
      demo[key].svenskaflow = { ...adaptStrings(demo[key].svenskaflow), ...kept };
    } else {
      demo[key].svenskaflow = adaptStrings(demo[key].svenskaflow);
    }
  }
}

demo.results.svenskaflow = demo.results.svenskaflow.map((row, i) => ({
  ...row,
  top: ["SEO", "Social", "SEO", "Communities", "SEO"][i] ?? row.top,
}));
demo.results2.svenskaflow = demo.results2.svenskaflow.map((row, i) => ({
  ...row,
  top: ["Email", "Product", "Social", "Other", "Paid search"][i] ?? row.top,
}));

const note =
  "Demo mode: module outputs are simulated, but Lexicon (laxicon) and SvenskaFlow (svenskaflow) use public facts from their websites. Other examples are fictional.";
demo.demoNote = note;

const svenskaflowExample = demo.examples.find((e) => e.id === "svenskaflow");
demo.examples = [
  svenskaflowExample,
  ...demo.examples.filter((e) => e.id !== "svenskaflow"),
];

demo.version = "2.2";

fs.writeFileSync(demoPath, `${JSON.stringify(demo, null, 2)}\n`, "utf8");
console.log("Added svenskaflow example to", demoPath);