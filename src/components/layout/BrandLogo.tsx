import Link from "next/link";
import { RocketIcon } from "@/components/icons/RocketIcon";
import { siteConfig } from "@/config/site";

type BrandLogoProps = {
  compact?: boolean;
  className?: string;
};

export function BrandLogo({ compact, className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 font-extrabold tracking-tight text-fg no-underline hover:no-underline ${compact ? "text-sm" : "text-[1.05rem]"} ${className}`}
    >
      <span
        className={`grid shrink-0 place-items-center rounded-[9px] text-white ${compact ? "h-6 w-6" : "h-[30px] w-[30px]"}`}
        style={{ background: "linear-gradient(135deg, var(--accent), #9b6bd6)" }}
      >
        <RocketIcon size={compact ? 13 : 16} />
      </span>
      {siteConfig.name}
    </Link>
  );
}