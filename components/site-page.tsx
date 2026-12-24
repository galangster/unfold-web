import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ThemeToggle } from "./theme-toggle";

/** Every page except the home page: a quiet horizon, then the words. */
export function SitePage({ children }: { children: ReactNode }) {
  return (
    <div className="site-page">
      <div className="site-dawn" aria-hidden="true" />
      <SiteHeader />
      <main id="main" className="site-main">{children}</main>
      <SiteFooter><ThemeToggle /></SiteFooter>
    </div>
  );
}
