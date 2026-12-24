import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/site-page";

export const metadata: Metadata = { title: "Page not found | Unfold", robots: { index: false } };

export default function NotFound() {
  return (
    <SitePage>
      <h1>This page isn’t here.</h1>
      <p className="mt-6 text-xl leading-relaxed text-muted-foreground">The address may have changed, or it was mistyped.</p>
      <p className="mt-10 flex flex-wrap gap-x-8 text-lg">
        {[["/", "Go to the home page"], ["/guides", "Read the guides"], ["/support", "Get help"]].map(([href, label]) => (
          <Link key={href} href={href} className="inline-flex min-h-11 items-center text-gold-accent underline underline-offset-4">{label}</Link>
        ))}
      </p>
    </SitePage>
  );
}
