import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/site-page";

export const metadata: Metadata = { title: "Page not found | Unfold", robots: { index: false } };

export default function NotFound() {
  return (
    <SitePage opening={<>
      <h1>This page isn’t here.</h1>
      <p className="opening-lead">The address may have changed, or it was mistyped.</p>
      <p className="opening-links">
        {[["/", "Go to the home page"], ["/guides", "Read the guides"], ["/support", "Get help"]].map(([href, label]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </p>
    </>} />
  );
}
