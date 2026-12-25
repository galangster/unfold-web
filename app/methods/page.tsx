import type { Metadata } from "next";
import Link from "next/link";
import { skyAt } from "@/components/home/sky-at";
import { MethodsWalk } from "@/components/methods/methods-walk";
import { SitePage } from "@/components/site-page";
import { METHOD_GROUPS, methodAnchor } from "@/content/methods";
import { APP_STORE_URL } from "@/lib/site";
import "./methods.css";

export const metadata: Metadata = {
  title: "32 Bible Study Methods, Explained Simply | Unfold",
  description:
    "Every Bible study method in Unfold, from Lectio Divina and SOAP to verse mapping and inductive study. Each one explained in plain words, with a working screen to try.",
  alternates: { canonical: "/methods" },
  openGraph: {
    title: "The 32 Bible Study Methods in Unfold",
    description: "Each method explained in plain words, with a working screen to try.",
    url: "/methods",
    type: "website",
  },
};

export default function MethodsPage() {
  return (
    <SitePage
      invite
      opening={<>
        <h1>The 32 Bible study methods in Unfold</h1>
        <p className="opening-lead">
          A study method is a way to read a Bible passage. Unfold uses 32 of
          them, and each has its own page to read, touch and pray through.
          Every phone below works and shows an example, so try them.
        </p>
      </>}
      open={<>
        <nav className="glance night" aria-label="All 32 methods" {...skyAt({ horizon: 1.12, sun: -0.3, glow: 0.35, stars: 1 })}>
          {METHOD_GROUPS.map(({ id, title, methods }) => (
            <div key={id}>
              <h2><a href={`#${id}`}>{title}</a></h2>
              <ul>
                {methods.map((method) => <li key={method.id}><a href={`#${methodAnchor(method.id)}`}>{method.name}</a></li>)}
              </ul>
            </div>
          ))}
        </nav>
        <MethodsWalk />
        <div className="walk-end night">
          <p>
            That is all 32. Unfold picks the one that suits each day’s passage,
            so you don’t have to choose. The phones above show examples. In the
            app, the page follows your own reading that day, and the same words
            are always one tap away as a plain page. Your devotional is written
            fresh each time by Anthropic’s Claude models.
          </p>
          <p>
            Reading the Bible in Unfold is free. See{" "}
            <Link href="/#pricing">what Premium adds</Link>, or learn SOAP,
            Lectio Divina and others step by step in our{" "}
            <Link href="/guides">study guides</Link>. You can{" "}
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">get Unfold on the App Store</a>{" "}
            for iPhone, iOS 16.4 or later.
          </p>
        </div>
      </>}
    />
  );
}
