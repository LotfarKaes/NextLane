import type { OutreachPlatform } from "@/types/dashboard-modules";

const labels: Record<OutreachPlatform, string> = {
  instagram: "Instagram",
  tiktok: "TikTok",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  reddit: "Reddit",
  youtube: "YouTube",
  newsletter: "Newsletter",
  podcast: "Podcast",
  blog: "Blog",
  x: "X",
};

export function outreachPlatformLabel(platform: OutreachPlatform): string {
  return labels[platform];
}

export function OutreachPlatformIcon({
  platform,
  size = 28,
}: {
  platform: OutreachPlatform;
  size?: number;
}) {
  const s = size;
  const common = { width: s, height: s, className: "outreach-platform-icon", "aria-hidden": true as const };

  switch (platform) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...common}>
          <path d="M16 5.2c1.2 1 2.6 1.6 4 1.6V9.8a7 7 0 01-4-.9v6.8a5.4 5.4 0 11-2.5-4.6V12a2.8 2.8 0 001.3.3V9.6a5.4 5.4 0 00-5.8 5.4 5.4 5.4 0 005.8-5.4V5.2H16z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...common}>
          <path d="M14 8.5V6.8c0-.5.3-.8.9-.8H17V3h-3.2C10.9 3 10 5 10 7.2V8.5H8v3.2h2V21h4v-9.3h2.7l.4-3.2H14z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...common}>
          <path d="M6 9.5H3.5V21H6V9.5zM4.7 8a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM20.5 21h-2.5v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H11.5V9.5H14v1.4h.1c.5-.9 1.6-1.9 3.3-1.9 3.5 0 4.1 2.3 4.1 5.3V21z" />
        </svg>
      );
    case "reddit":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...common}>
          <path d="M18 14.5c0 .8-.7 1.5-1.5 1.5-.6 0-1.1-.3-1.4-.8-1 .6-2.2 1-3.5 1.1l.7 2.2 2-.5.5 1.6-2.9.7-.9-2.8a9 9 0 01-4.6-1.5c-.4.6-1.1.9-1.9.9A1.5 1.5 0 012 14.5c0-.7.5-1.3 1.1-1.5a3 3 0 01-.2-1.2c0-3.4 3.9-6.2 8.7-6.2s8.7 2.8 8.7 6.2c0 .4-.1.8-.2 1.2.7.2 1.2.8 1.2 1.5zM8.5 13a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm7 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...common}>
          <path d="M21.6 7.2a2.8 2.8 0 00-2-2C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.6.6a2.8 2.8 0 00-2 2A29.4 29.4 0 002 12a29.4 29.4 0 00.4 4.8 2.8 2.8 0 002 2c1.9.6 7.6.6 7.6.6s5.7 0 7.6-.6a2.8 2.8 0 002-2 29.4 29.4 0 00.4-4.8 29.4 29.4 0 00-.4-4.8zM10 15.5V8.5l6 3.5-6 3.5z" />
        </svg>
      );
    case "newsletter":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case "podcast":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...common}>
          <rect x="9" y="2" width="6" height="11" rx="3" />
          <path d="M5 10a7 7 0 0014 0M12 17v4M8 21h8" />
        </svg>
      );
    case "blog":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...common}>
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...common}>
          <path d="M17.3 3h3.2l-7 8.1L21.5 21h-6l-4.7-6.1L5.4 21H2.2l7.5-8.5L2.5 3h6.1l4.3 5.6L17.3 3z" />
        </svg>
      );
    default:
      return null;
  }
}