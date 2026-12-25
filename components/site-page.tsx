import type { ReactNode } from "react";
import { Phone } from "./home/phone";
import { Sky } from "./home/sky";
import { skyAt } from "./home/sky-at";
import { PageRail } from "./page-rail";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { StoreBadge } from "./store-badge";
import { ThemeToggle } from "./theme-toggle";
import "./site-page.css";

type Props = {
  /** The heading and what stands with it, under the sky. */
  opening: ReactNode;
  /** The app screen that stands beside the heading. */
  phone?: "devotional" | "journaling";
  /** Ends on a sunrise and the App Store badge. Leave out on legal and help pages. */
  invite?: boolean;
  /** What stands under the open sky, for a page whose words don't lie on the world below. */
  open?: ReactNode;
  children?: ReactNode;
};

/** Every page except the home page: a night sky, and the words on the world below it. */
export function SitePage({ opening, phone, invite, open, children }: Props) {
  return (
    <div className="site-page">
      <Sky />
      {phone && <Phone />}
      <SiteHeader />
      <main id="main">
        <div className={`opening night${phone ? " opening-phone" : ""}${children || open ? "" : " opening-only"}`} data-phone={phone} {...skyAt({ horizon: 0.86, sun: -0.05, glow: 1.1, stars: 1 })}>
          <div className="opening-words">{opening}</div>
        </div>
        {open}
        {children && (
          <div className="sheet" data-sheet="">
            <PageRail />
            <div className="sheet-words">{children}</div>
          </div>
        )}
        {invite && (
          <div className="invite night" {...skyAt({ horizon: 0.86, sun: 0.07, glow: 1.2, stars: 0.4 })}>
            <p>Your first reading is free.</p>
            <StoreBadge />
            <span>Free to download. iOS 16.4 or later.</span>
          </div>
        )}
      </main>
      <SiteFooter><ThemeToggle /></SiteFooter>
    </div>
  );
}
