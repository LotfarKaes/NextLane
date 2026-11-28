import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { FooterYear } from "@/components/layout/FooterYear";
import { footerNavLinks } from "@/config/navigation";

export function SiteFooter() {
  return (
    <footer className="site-footer mt-[72px] border-t border-border py-7">
      <div className="wrap footer-inner flex flex-wrap items-center justify-between gap-4 text-[0.82rem] text-muted">
        <BrandLogo compact />

        <div className="footer-links flex flex-wrap gap-[18px]">
          {footerNavLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted no-underline hover:text-fg-secondary"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <span>
          <FooterYear /> · NextLane demo. Plain React build. Sample data only.
        </span>
      </div>
    </footer>
  );
}