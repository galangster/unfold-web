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
    <SitePage>

        <h1 className="mb-6">
          The 32 Bible study methods in Unfold
        </h1>

        <p className="text-lg text-foreground/90 leading-relaxed mb-4">
          A study method is the shape a day&apos;s reading takes. Unfold draws on
          32 of them, and assigns one to a day when that day&apos;s passage calls
          for it, so a series moves between close analysis, quiet contemplation
          and honest lament rather than doing the same thing every morning.
        </p>
        <p className="text-foreground/80 leading-relaxed mb-12">
          These are fixed frameworks written into the app, not something
          generated for you. The devotional writing around them is written fresh
          each time by Anthropic&apos;s Claude models. Reading the Bible in Unfold
          is free; see{" "}
          <Link href="/#pricing" className="underline underline-offset-2">
            pricing
          </Link>{" "}
          for what a subscription opens. For step-by-step help with SOAP, Lectio
          Divina and others, see our{" "}
          <Link href="/guides" className="text-gold-accent underline underline-offset-4">
            study guides
          </Link>
          .
        </p>

        {GROUPS.map((level) => {
          const group = METHODS.filter((m) => m.difficulty === level);
          if (group.length === 0) return null;
          return (
            <section key={level} className="mb-14">
              <h2 className="mb-1">
                {DIFFICULTY_LABEL[level]}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {group.length} {group.length === 1 ? "method" : "methods"}
              </p>
              <dl className="space-y-7">
                {group.map((m) => (
                  <div key={m.name}>
                    <dt className="text-lg font-semibold text-foreground">
                      {m.name}
                    </dt>
                    <dd className="text-foreground/80 leading-relaxed mt-1">
                      {m.description}
                    </dd>
                    <dd className="text-sm text-muted-foreground mt-1">
                      {m.texture}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}

        <p className="text-foreground/80 leading-relaxed border-t border-border pt-8">
          That is 32 methods in total. Unfold is free to download on iPhone,
          iOS 16.4 or later.{" "}
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Get it on the App Store
          </a>
          .
        </p>

    </SitePage>
  );
}
