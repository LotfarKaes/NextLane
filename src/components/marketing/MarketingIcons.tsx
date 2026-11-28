import type { ModuleIconId } from "@/config/marketing";

const iconProps = {
  width: 21,
  height: 21,
  viewBox: "0 0 24 24",
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export function ProblemIcon({ type }: { type: "search" | "target" | "leak" }) {
  const size = 20;
  if (type === "search") {
    return (
      <svg {...iconProps} width={size} height={size}>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    );
  }
  if (type === "target") {
    return (
      <svg {...iconProps} width={size} height={size}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    );
  }
  return (
    <svg {...iconProps} width={size} height={size}>
      <path d="M12 2v20" />
      <path d="M5 7c2 2 5 2 7 0c2 2 5 2 7 0" />
      <path d="M5 13c2 2 5 2 7 0c2 2 5 2 7 0" />
      <path d="M5 19c2 2 5 2 7 0c2 2 5 2 7 0" />
    </svg>
  );
}

export function ModuleIcon({ id }: { id: ModuleIconId }) {
  switch (id) {
    case "audit":
      return (
        <svg {...iconProps}>
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case "channels":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case "pack":
      return (
        <svg {...iconProps}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      );
    case "buyers":
      return (
        <svg {...iconProps}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "seo":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18" />
        </svg>
      );
    case "outreach":
      return (
        <svg {...iconProps}>
          <path d="m22 2-7 20-4-9-9-4z" />
          <path d="M22 2 11 13" />
        </svg>
      );
    case "marketplaces":
      return (
        <svg {...iconProps}>
          <path d="M4 7 5.5 3h13L20 7" />
          <path d="M4 7v13h16V7" />
          <path d="M9 20v-6h6v6" />
        </svg>
      );
    case "loops":
      return (
        <svg {...iconProps}>
          <path d="M17 2l4 4-4 4" />
          <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
          <path d="M7 22l-4-4 4-4" />
          <path d="M21 13v1a4 4 0 0 1-4 4H3" />
        </svg>
      );
    case "plan":
      return (
        <svg {...iconProps}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    default:
      return null;
  }
}