import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import About from "@/app/about/page";
import Guides from "@/app/guides/page";
import Methods from "@/app/methods/page";
import NotFound from "@/app/not-found";
import Privacy from "@/app/privacy/page";
import Support from "@/app/support/page";
import Terms from "@/app/terms/page";
import { ArticlePage } from "@/components/article-page";
import { ARTICLES } from "@/content";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const PAGES: [string, ComponentType][] = Object.entries({ About, Guides, Methods, NotFound, Privacy, Support, Terms });

describe("pages without scripts", () => {
  it.each(PAGES)("%s has one heading, inside the opening", (_, Page) => {
    const html = renderToStaticMarkup(<Page />);
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html.indexOf("<h1")).toBeGreaterThan(html.indexOf("opening-words"));
  });

  it.each(ARTICLES.map((article) => [article.path, article] as const))("%s says all of its content", (_, article) => {
    const html = renderToStaticMarkup(<ArticlePage article={article} />);
    expect(html.match(/<h1/g)).toHaveLength(1);
    for (const { id } of article.sections) expect(html).toContain(`<h2 id="${id}">`);
    expect(html.match(/<h3/g)!.length).toBeGreaterThanOrEqual(article.faqs.length);
  });
});
