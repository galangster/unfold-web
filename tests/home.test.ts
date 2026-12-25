import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FEELINGS } from "@/content/feelings";
import { HOME_FAQS } from "@/content/home";
import { METHODS, methodAnchor } from "@/content/methods";
import { PSALM_23 } from "@/content/psalm-23";
import { FOOTER_GROUPS, HEADER_LINKS } from "@/lib/site";
import { planSky } from "@/lib/sky-figure";

describe("home page", () => {
  it("links only to pages that exist", () => {
    for (const { href } of [...HEADER_LINKS, ...FOOTER_GROUPS.flatMap(({ links }) => links)]) {
      const path = href.split("#")[0].replace(/\/$/, "");
      expect(existsSync(`app${path}/page.tsx`), href).toBe(true);
    }
  });

  it("states the price, the minimum iOS version and the method count", () => {
    const words = HOME_FAQS.map(({ answer }) => answer).join(" ");
    for (const fact of ["$9.99 a month", "$69.99 a year", "16.4 or later", "32 study methods"]) expect(words).toContain(fact);
    expect(METHODS).toHaveLength(32);
  });

  it("has a working screen, a picture and a place on the page for every method", () => {
    for (const { id } of METHODS) {
      expect(existsSync(`components/methods/screens/${id}.jsx`), id).toBe(true);
      expect(existsSync(`public/methods/${id}.webp`), id).toBe(true);
    }
    expect(new Set(METHODS.map(({ id }) => methodAnchor(id))).size).toBe(32);
  });

  it("has a passage for all twelve feelings, and six verses in both translations", () => {
    expect(FEELINGS).toHaveLength(12);
    for (const { passages } of FEELINGS) expect(passages.length).toBeGreaterThan(1);
    expect(PSALM_23.BSB.verses).toHaveLength(6);
    expect(PSALM_23.KJV.verses).toHaveLength(6);
  });

  it("lights each star next to one that is already lit", () => {
    const { stars, lines } = planSky(14);
    expect(stars).toHaveLength(14);
    for (let day = 1; day < 14; day++) expect(lines.some(({ to, from }) => to === day && from < day)).toBe(true);
  });
});
