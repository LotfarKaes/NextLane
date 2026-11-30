/**
 * Adds the Lexicon (lexicongruppen.se) example to demo.json.
 * Researched from public site copy — dashboard module text is adapted from the pixel B2B template.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const demoPath = path.join(__dirname, "../src/data/demo.json");
const demo = JSON.parse(fs.readFileSync(demoPath, "utf8"));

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

const SOURCE = "pixel";

for (const key of MODULE_KEYS) {
  if (demo[key]?.[SOURCE]) {
    demo[key].laxicon = structuredClone(demo[key][SOURCE]);
  }
}

demo.examples.push({
  id: "laxicon",
  productName: "Lexicon",
  description:
    "Sweden's largest corporate training partner — IT, Microsoft 365, leadership and YH programmes for organizations, in classroom and online since 1979.",
  customer: "HR, L&D and IT managers in Swedish companies (≈200–5 000 employees)",
  price: "Enterprise / per course (custom quote)",
  businessType: "Service",
  hours: 8,
  budget: "$500+",
  site: "lexicongruppen.se",
});

demo.analysis.laxicon = {
  currentHeadline: "Sveriges största kompetensutvecklare av företag och organisationer",
  verdict:
    "Fails the 5-second test for a specific buyer. The headline is credible but generic — the page immediately splits into recruiting (Python teachers), open courses (Excel, Copilot), and news. A procurement or L&D lead cannot tell which path is for them, what you deliver first, or why Lexicon vs Informator or LinkedIn Learning — so they bounce to compare elsewhere.",
  rewrites: [
    "Corporate IT & leadership training — 420+ courses, classroom or live online across Sweden",
    "Microsoft 365, Excel and AI courses your teams actually use — booked by HR in one call",
    "From Excel basics to SAFe and ITIL — Sweden's training partner since 1979 (1.7M learners)",
  ],
  icp: [
    {
      name: "L&D / HR manager (mellanstort bolag)",
      traits:
        "200–2 000 employees, yearly kompetensbudget, buys 10–40 course seats/year, needs invoices and supplier agreements",
      pains:
        "Vendors are fragmented; hard to prove ROI; managers request Excel, Teams and AI training ad hoc; compliance deadlines",
      where: ["LinkedIn (HR Sverige)", "HR Sverige community", "Kompetensföretagens nätverk"],
    },
    {
      name: "IT-/digitaliseringschef",
      traits: "Public or private sector, Microsoft 365 rollout, security and AI literacy mandates",
      pains: "Teams adoption stalls; Copilot licences underused; needs vendor who can combine Excel, Power BI and säkerhet",
      where: ["Microsoft partner events", "IT-chefsforum", "Offentlig sektor upphandling (e.g. VGR-style frameworks)"],
    },
  ],
  competitors: [
    {
      name: "Informator",
      pricing: "Per course / corporate agreement",
      positioning: "IT- och affärsutbildning i Sverige",
      strength: "Strong IT course catalog, known brand with enterprises",
      weakness: "Less breadth outside IT; weaker on leadership/YH narrative",
      yourGap: "Lexicon combines IT, affärsutbildning, YH and arbetsmarknad under one national footprint (47 years, 630 trainers)",
    },
    {
      name: "LinkedIn Learning for Business",
      pricing: "Per seat / year",
      positioning: "On-demand video library",
      strength: "Low friction, unlimited consumption, global content",
      weakness: "No live trainers, weak completion rates, no Swedish public-sector procurement comfort",
      yourGap: "Lexicon delivers live, trainer-led outcomes and certificates employers recognize (e.g. ITIL, SAFe)",
    },
    {
      name: "Academic Work / niche bootcamps",
      pricing: "Project-based",
      positioning: "Short intensive tech training",
      strength: "Agile positioning for developers",
      weakness: "Not a full competence partner for Excel → ledarskap → projekt",
      yourGap: "Lexicon is the 'one invoice' partner for mixed teams, not only developers",
    },
    {
      name: "Coursera for Business",
      pricing: "Enterprise license",
      positioning: "University-backed online courses",
      strength: "Brand prestige, analytics dashboards",
      weakness: "Self-serve; HR still chases completion; limited Swedish-language live support",
      yourGap: "Lexicon Interactive + classroom = accountability and local language delivery",
    },
  ],
  positioning:
    "For Swedish organizations that need measurable competence — not another empty video library — Lexicon combines 420+ trainer-led courses (IT, Microsoft 365, leadership, YH) with consulting and digital learning, so HR and IT leaders buy once and cover Excel, Copilot, projekt and säkerhet from Sweden's largest provider since 1979.",
};

demo.channels.laxicon = {
  top: [
    {
      rank: 1,
      name: "Bottom-funnel SEO (comparison + course intent)",
      fit: 94,
      effort: "Medium",
      timeToResult: "6–10 weeks",
      cost: "$0",
      why: "Buyers search 'Excel utbildning företag', 'ITIL kurs Stockholm', 'Microsoft 365 Copilot utbildning'. Lexicon already has the catalog — comparison and locality pages capture procurement-ready traffic both Google and AI assistants cite.",
    },
    {
      rank: 2,
      name: "LinkedIn organic + thought leadership (HR & IT leaders)",
      fit: 88,
      effort: "Medium",
      timeToResult: "2–4 weeks",
      cost: "$0–500 (boost)",
      why: "L&D and IT-chefer live on LinkedIn. Course outcomes (Copilot, Excel, säkerhet), customer cases (e.g. public sector wins), and YH news build trust faster than cold outreach for high-ticket corporate training.",
    },
  ],
  rejected: [
    {
      name: "Product Hunt / indie hacker directories",
      reason: "Audience is founders hunting SaaS tools, not Swedish HR buying 20 Excel seats.",
    },
    {
      name: "TikTok / Reels-first",
      reason: "Can support employer brand later, but B2B training decisions are not made on pour videos.",
    },
    {
      name: "Low-budget Google Ads on generic keywords",
      reason: "Broad 'utbildning' CPC competes with universities; without landing pages per intent, CPA exceeds margin on open courses.",
    },
  ],
};

demo.launchPack.laxicon = {
  ...demo.launchPack.laxicon,
  taglines: [
    "Lexicon — trainer-led IT & leadership courses for Swedish organizations since 1979",
    "420+ courses: Excel, Microsoft 365 Copilot, ITIL, SAFe — classroom or live online",
    "One national partner for kompetensutveckling: IT, affär, YH and arbetsmarknad",
  ],
  shortDescription:
    "Lexicon is Sweden's largest corporate training provider (lexicongruppen.se). Since 1979 we have trained 1.7M learners through 630 educators and 420 courses — from Excel and Power BI to ITIL®, SAFe® and practical informationssäkerhet. HR and IT leaders book open courses or tailored programmes in Stockholm, Göteborg, Örebro and online.",
  featureBullets: [
    "420+ open and tailored courses across IT, affärsutbildning, ledarskap and YH",
    "Microsoft 365, Excel, Power BI, AI promptning and Teams — trainer-led, not passive video",
    "Certifications: ITIL®, SAFe®, project management and säker utveckling",
    "Lexicon Interactive — e-learning and blended paths for distributed teams",
    "Public-sector and enterprise frameworks (e.g. regional procurement wins)",
  ],
};

function adaptStrings(value) {
  if (typeof value === "string") {
    return value
      .replaceAll("PixelPro Studio", "Lexicon")
      .replaceAll("PixelPro", "Lexicon")
      .replaceAll("pixelpro.studio", "lexicongruppen.se")
      .replaceAll("$1,200 / project", "Enterprise / per course")
      .replaceAll("$1,200", "Offert")
      .replaceAll("landing page", "course catalogue page")
      .replaceAll("landing pages", "training pages")
      .replaceAll("startup founders", "HR and IT managers")
      .replaceAll("founders", "L&D leads")
      .replaceAll("Founders", "L&D leads");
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
  if (demo[key]?.laxicon && key !== "analysis" && key !== "channels") {
    if (key === "launchPack") {
      const kept = {
        taglines: demo.launchPack.laxicon.taglines,
        shortDescription: demo.launchPack.laxicon.shortDescription,
        featureBullets: demo.launchPack.laxicon.featureBullets,
      };
      demo[key].laxicon = { ...adaptStrings(demo[key].laxicon), ...kept };
    } else {
      demo[key].laxicon = adaptStrings(demo[key].laxicon);
    }
  }
}

demo.results.laxicon = demo.results.laxicon.map((row, i) => ({
  ...row,
  top: ["SEO", "LinkedIn", "LinkedIn", "Partnerships", "SEO"][i] ?? row.top,
}));
demo.results2.laxicon = demo.results2.laxicon.map((row, i) => ({
  ...row,
  top: ["Social", "Email", "Product", "Other", "Email"][i] ?? row.top,
}));

demo.version = "2.1";

fs.writeFileSync(demoPath, `${JSON.stringify(demo, null, 2)}\n`, "utf8");
console.log("Added laxicon example to", demoPath);