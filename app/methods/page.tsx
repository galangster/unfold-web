import type { Metadata } from "next";
import Link from "next/link";
import { METHODS } from "@/content/methods";
import { APP_STORE_URL } from "@/lib/site";
import { SitePage } from "@/components/site-page";

export const metadata: Metadata = {
  title: "32 Bible Study Methods, Explained Simply | Unfold",
  description:
    "Every Bible study method Unfold uses, from Lectio Divina and SOAP journaling to verse mapping and inductive study. 32 named methods, each with what it is and how it feels to read.",
  alternates: { canonical: "/methods" },
  openGraph: {
    title: "The 32 Bible Study Methods in Unfold",
    description:
      "Every Bible study method Unfold uses, each with what it is and how it feels to read.",
    url: "/methods",
    type: "website",
  },
};

const DIFFICULTY_LABEL: Record<string, string> = {
  accessible: "Anyone can start here",
  intermediate: "Some familiarity helps",
  advanced: "For deeper study",
};

const GROUPS = ["accessible", "intermediate", "advanced"] as const;

export default function MethodsPage() {
  return (
    <SitePage invite opening={<>
        <h1>The 32 Bible study methods in Unfold</h1>
        <p className="opening-lead">
          A study method is the shape a day&apos;s reading takes. Unfold draws on
          32 of them, and assigns one to a day when that day&apos;s passage calls
          for it, so a series moves between close analysis, quiet contemplation
          and honest lament rather than doing the same thing every morning.
        </p>
    </>}>
        <p className="sheet-lead">
          These are fixed frameworks written into the app, not something
          generated for you. The devotional writing around them is written fresh
          each time by Anthropic&apos;s Claude models. Reading the Bible in Unfold
          is free; see{" "}
          <Link href="/#pricing">
            pricing
          </Link>{" "}
          for what a subscription opens. For step-by-step help with SOAP, Lectio
          Divina and others, see our{" "}
          <Link href="/guides">
            study guides
          </Link>
          .
        </p>

        {GROUPS.map((level) => {
          const group = METHODS.filter((m) => m.difficulty === level);
          if (group.length === 0) return null;
          return (
            <section key={level}>
              <h2>
                {DIFFICULTY_LABEL[level]}
              </h2>
              <p className="methods-count">
                {group.length} {group.length === 1 ? "method" : "methods"}
              </p>
              <dl className="methods-list">
                {group.map((m) => (
                  <div key={m.name}>
                    <dt>
                      {m.name}
                    </dt>
                    <dd>
                      {m.description}
                    </dd>
                    <dd className="methods-texture">
                      {m.texture}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}

        <p>
          That is 32 methods in total. Unfold is free to download on iPhone,
          iOS 16.4 or later.{" "}
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get it on the App Store
          </a>
          .
        </p>

    </SitePage>
  );
}
