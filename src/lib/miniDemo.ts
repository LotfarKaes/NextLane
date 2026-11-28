export type ChannelPick = {
  name: string;
  why: string;
};

export const CHANNEL_POOL: ChannelPick[] = [
  {
    name: "Bottom-funnel SEO & AI answers",
    why: 'Buyers search "X alternative" and ask ChatGPT — comparison pages catch them ready to pay.',
  },
  {
    name: "Niche directories & launch platforms",
    why: "Product Hunt-style sites send first visitors, backlinks and social proof in week one.",
  },
  {
    name: "LinkedIn outreach",
    why: "For $100+/mo offers, 30 personalized DMs a week lands early B2B customers directly.",
  },
  {
    name: "Short-form video (Reels / TikTok)",
    why: "Visual and consumer products get cheap organic reach from native-feeling videos.",
  },
  {
    name: "Community answers (Reddit & forums)",
    why: "People already asking about your exact problem convert faster than any ad.",
  },
  {
    name: "Referral partnerships",
    why: "Agencies and adjacent freelancers already own your audience — borrow it with a rev-share.",
  },
];

function hash(str: string): number {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export type MatchedChannel = ChannelPick & { rank: number; fit: number };

export function matchChannels(productInput: string): MatchedChannel[] {
  const value = productInput.trim() || "your product";
  let h = hash(value.toLowerCase());
  const picks: ChannelPick[] = [];
  const used: Record<number, boolean> = {};

  while (picks.length < 2) {
    const idx = h % CHANNEL_POOL.length;
    if (!used[idx]) {
      used[idx] = true;
      picks.push(CHANNEL_POOL[idx]);
    }
    h = Math.floor(h / 7) + 13 + picks.length * 31;
  }

  return picks.map((c, i) => ({
    ...c,
    rank: i + 1,
    fit: 84 + ((h + i * 17) % 13),
  }));
}