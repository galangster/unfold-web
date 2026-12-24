import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { ARTICLES, articleByPath } from "@/content";

const llms = readFileSync("public/llms.txt", "utf8");
const isPage = (path: string) => Boolean(articleByPath(path)) || existsSync(`app${path}/page.tsx`)
  || (path.includes(".") && existsSync(`public${path}`));

describe("search pages", () => {
  it.each(ARTICLES.map((article) => [article.path, article] as const))("%s is complete and reachable", (path, article) => {
    expect(article.title.length).toBeLessThanOrEqual(70);
    expect(article.description.length).toBeGreaterThan(70);
    expect(article.description.length).toBeLessThanOrEqual(170);
    expect(llms).toContain(`https://unfoldapp.co${path})`);
    expect(sitemap().map(({ url }) => url)).toContain(`https://unfoldapp.co${path}`);

    const ids = article.sections.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    const links = [...JSON.stringify(article).matchAll(/\]\((\/[^)]*)\)/g)].map((match) => match[1]);
    for (const link of [...links, ...article.related]) expect(isPage(link), link).toBe(true);
  });

  it("has no repeated titles or descriptions", () => {
    expect(new Set(ARTICLES.map(({ title }) => title)).size).toBe(ARTICLES.length);
    expect(new Set(ARTICLES.map(({ description }) => description)).size).toBe(ARTICLES.length);
  });
});
