import type { Metadata } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { articleByPath } from "@/content";
import type { Article, Block } from "@/content/types";

const SITE = "https://unfoldapp.co";
const APP_STORE = "https://apps.apple.com/app/id6760814444";
const LINK = "text-gold-accent underline underline-offset-4";

export function articleMetadata(article: Article): Metadata {
  const { title, description, path } = article;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "article",
      siteName: "Unfold",
      publishedTime: article.published,
      modifiedTime: article.updated,
      images: [{ url: "/opengraph-image", alt: "Unfold: a personal Bible study app" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
  };
}

// Supports the two marks the content uses: [label](href) and **bold**.
export function inline(text: string): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      // Files such as PDFs are not pages, so they need a plain link.
      return link[2].startsWith("/") && !link[2].includes(".")
        ? <Link key={i} href={link[2]} className={LINK}>{link[1]}</Link>
        : <a key={i} href={link[2]} className={LINK}>{link[1]}</a>;
    }
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={i} className="text-foreground">{bold[1]}</strong>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") return <p className="text-muted-foreground leading-relaxed">{inline(block)}</p>;
  if ("list" in block) {
    return (
      <ul className="list-disc pl-5 space-y-3 text-muted-foreground leading-relaxed">
        {block.list.map((item) => <li key={item}>{inline(item)}</li>)}
      </ul>
    );
  }
  if ("steps" in block) {
    return (
      <ol className="list-decimal pl-5 space-y-4 text-muted-foreground leading-relaxed">
        {block.steps.map(({ name, text }) => <li key={name}><strong className="text-foreground">{name}.</strong> {inline(text)}</li>)}
      </ol>
    );
  }
  if ("quote" in block) {
    return (
      <figure className="border-l-2 border-gold-accent pl-5">
        <blockquote className="font-serif text-xl leading-relaxed">{block.quote}</blockquote>
        <figcaption className="mt-2 text-sm text-muted-foreground">{block.reference}</figcaption>
      </figure>
    );
  }
  const { caption, columns, rows } = block.table;
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[32rem] text-left text-sm">
        <caption className="text-left text-muted-foreground pb-3">{caption}</caption>
        <thead>
          <tr className="border-b border-border">
            {columns.map((column, i) => column
              ? <th key={i} scope="col" className="py-3 pr-4 font-medium">{column}</th>
              : <td key={i} />)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-border align-top">
              {row.map((cell, i) => i === 0
                ? <th key={i} scope="row" className="py-3 pr-4 font-medium">{cell}</th>
                : <td key={i} className="py-3 pr-4 text-muted-foreground leading-relaxed">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <nav aria-label="Main navigation" className="max-w-5xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="font-serif text-2xl min-h-11 inline-flex items-center">Unfold</Link>
          <div className="flex flex-wrap gap-x-6 text-sm text-muted-foreground">
            <Link href="/guides" className="min-h-11 inline-flex items-center hover:text-foreground">Guides</Link>
            <Link href="/about" className="min-h-11 inline-flex items-center hover:text-foreground">About</Link>
            <a href={APP_STORE} className="min-h-11 inline-flex items-center text-gold-accent hover:underline">Get Unfold</a>
          </div>
        </nav>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-16 sm:py-24">{children}</main>
      <footer className="border-t border-border">
        <nav aria-label="Footer navigation" className="max-w-3xl mx-auto px-6 py-8 flex flex-wrap gap-x-6 text-sm text-muted-foreground">
          {[
            ["/", "Home"],
            ["/daily-devotional-app", "Daily devotional app"],
            ["/bible-journaling-app", "Bible journaling app"],
            ["/best-bible-apps", "Best Bible apps"],
            ["/guides", "Guides"],
            ["/methods", "Study methods"],
            ["/about", "About"],
            ["/privacy", "Privacy"],
            ["/support", "Support"],
          ].map(([href, label]) => <Link key={href} href={href} className="min-h-11 inline-flex items-center hover:text-foreground">{label}</Link>)}
        </nav>
      </footer>
    </div>
  );
}

export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function breadcrumbs(trail: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Unfold", path: "" }, ...trail].map(({ name, path }, i) => ({
      "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}`,
    })),
  };
}

export function ArticlePage({ article }: { article: Article }) {
  const url = `${SITE}${article.path}`;
  const inGuides = article.path.startsWith("/guides/");
  const trail = [...(inGuides ? [{ name: "Guides", path: "/guides" }] : []), { name: article.name, path: article.path }];
  const updated = new Date(`${article.updated}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

  return (
    <PageShell>
      <JsonLd graph={[
        {
          "@type": "Article",
          "@id": `${url}#article`,
          headline: article.heading,
          description: article.description,
          mainEntityOfPage: url,
          image: `${SITE}/opengraph-image`,
          datePublished: article.published,
          dateModified: article.updated,
          inLanguage: "en",
          author: { "@id": `${SITE}/#publisher` },
          publisher: { "@id": `${SITE}/#publisher` },
          isPartOf: { "@id": `${SITE}/#website` },
        },
        breadcrumbs(trail),
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: article.faqs.map(({ question, answer }) => ({
            "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        },
      ]} />
      <article>
        {inGuides && <p className="mb-5 text-sm"><Link href="/guides" className="text-gold-accent hover:underline">Guides</Link></p>}
        <h1 className="font-serif text-4xl sm:text-6xl leading-tight mb-7">{article.heading}</h1>
        <p className="text-xl leading-relaxed text-foreground/90">{article.summary}</p>
        <p className="mt-6 text-sm text-muted-foreground">By <Link href="/about" className="underline underline-offset-4">the team at Unfold</Link>. Updated <time dateTime={article.updated}>{updated}</time>.</p>

        {article.sections.map(({ id, heading, blocks }) => (
          <section key={id} aria-labelledby={id} className="mt-14 border-t border-border pt-10">
            <h2 id={id} className="font-serif text-3xl mb-6 scroll-mt-8">{heading}</h2>
            <div className="space-y-5">{blocks.map((block, i) => <BlockView key={i} block={block} />)}</div>
          </section>
        ))}

        <section aria-labelledby="faq" className="mt-14 border-t border-border pt-10">
          <h2 id="faq" className="font-serif text-3xl mb-8">Questions people ask</h2>
          <div className="space-y-8">
            {article.faqs.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="text-lg font-semibold mb-2">{question}</h3>
                <p className="text-muted-foreground leading-relaxed">{answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <nav aria-labelledby="related" className="mt-14 border-t border-border pt-10">
        <h2 id="related" className="font-serif text-3xl mb-6">Read next</h2>
        <ul className="space-y-2">
          {article.related.map((path) => <li key={path}><Link href={path} className={`${LINK} min-h-11 inline-flex items-center`}>{articleByPath(path)?.name ?? "All 32 study methods"}</Link></li>)}
        </ul>
      </nav>
      <a href={APP_STORE} className="mt-12 inline-flex min-h-12 items-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90">Download Unfold on the App Store</a>
    </PageShell>
  );
}
