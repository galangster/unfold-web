import Link from "next/link";
import type { ReactNode } from "react";
import { FOOTER_GROUPS, SUPPORT_EMAIL } from "@/lib/site";

export function SiteFooter({ children }: { children?: ReactNode }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-groups">
        <p className="site-footer-about">Unfold is a personal Bible study and daily devotional app for iPhone and iPad.<a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
        {FOOTER_GROUPS.map(({ name, links }) => (
          <nav key={name} aria-label={name}>
            <p>{name}</p>
            <ul>{links.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="site-footer-end">
        <p>© 2026 The Creative Co. Marketing Firm LLC. All rights reserved.</p>
        {children}
      </div>
    </footer>
  );
}
