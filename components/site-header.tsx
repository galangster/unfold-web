import Image from "next/image";
import Link from "next/link";
import { SiteMenu } from "./site-menu";
import { APP_STORE_URL, HEADER_LINKS } from "@/lib/site";

function Links() {
  return HEADER_LINKS.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>);
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="site-header-bar">
        <Link href="/" className="site-logo"><Image src="/app-icon-small.png" alt="" width={28} height={28} />Unfold</Link>
        <nav aria-label="Main" className="site-nav"><Links /></nav>
        <a href={APP_STORE_URL} className="site-get">Get the app</a>
        <SiteMenu><Links /></SiteMenu>
      </div>
    </header>
  );
}
