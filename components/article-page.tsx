import type { Metadata } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { SitePage } from "@/components/site-page";
import { articleByPath } from "@/content";
import type { Article, Block } from "@/content/types";

/** Pages about one part of the app open beside that screen. */
const PHONES: Record<string, "devotional" | "journaling"> = { "/daily-devotional-app": "devotional", "/bible-journaling-app": "journaling" };

const SITE = "https://unfoldapp.co";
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
  if (typeof block === "string") return <p>{inline(block)}</p>;
  if ("list" in block) {
    return (
      <ul className="points">
        {block.list.map((item) => <li key={item}>{inline(item)}</li>)}
      </ul>
    );
  }
  if ("steps" in block) {
    return (
      <ol className="steps">
        {block.steps.map(({ name, text }) => <li key={name}><strong>{name}.</strong> {inline(text)}</li>)}
      </ol>
    );
  }
  if ("quote" in block) {
    return (
      <figure className={block.quote.length < 320 ? "passage is-marked" : "passage"}>
        <blockquote><span>{block.quote}</span></blockquote>
        <figcaption>{block.reference}</figcaption>
      </figure>
    );
  }
  const { caption, columns, rows } = block.table;
  return (
    <div className="compare">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column, i) => column
              ? <th key={i} scope="col">{column}</th>
              : <td key={i} />)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, i) => i === 0
                ? <th key={i} scope="row">{cell}</th>
                : <td key={i} data-label={columns[i]}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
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
    <SitePage invite phone={PHONES[article.path]} opening={<>
      {inGuides && <p className="opening-trail"><Link href="/guides">Guides</Link></p>}
      <h1>{article.heading}</h1>
      <p className="opening-lead">{article.summary}</p>
      <p className="opening-note">By <Link href="/about">the team at Unfold</Link>. Updated <time dateTime={article.updated}>{updated}</time>.</p>
    </>}>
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
        {article.sections.map(({ id, heading, blocks }) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id}>{heading}</h2>
            <div className="blocks">{blocks.map((block, i) => <BlockView key={i} block={block} />)}</div>
          </section>
        ))}

        <section aria-labelledby="faq">
          <h2 id="faq">Questions people ask</h2>
          <div className="answers">
            {article.faqs.map(({ question, answer }) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <nav aria-labelledby="related" className="read-next">
        <h2 id="related">Read next</h2>
        <ul>
          {article.related.map((path) => <li key={path}><Link href={path}>{articleByPath(path)?.name ?? "All 32 study methods"}</Link></li>)}
        </ul>
      </nav>
    </SitePage>
  );
}
