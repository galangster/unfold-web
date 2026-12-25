import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BIBLE_BOOKS } from "@/lib/bible-books";
import { lightOf, readLight, referenceOf, wordsOf, type BookText } from "@/lib/light-link";

const bookOf = (slug: string) => JSON.parse(readFileSync(`public/bsb/${slug}.json`, "utf8")) as BookText;
const open = (hash: string) => {
  const link = readLight(hash)!;
  const book = bookOf(link.slug);
  return { reference: referenceOf(link), words: wordsOf(book, link), light: lightOf(book, link), from: link.from };
};

describe("a verse in a link", () => {
  it("opens as the app wrote it", () => {
    expect(open("#psalms-34.18&from=Sam")).toEqual({
      reference: "Psalm 34:18", words: "The LORD is near to the brokenhearted; He saves the contrite in spirit.", light: 14406, from: "Sam",
    });
    expect(open("#john-3.16-18,21").reference).toBe("John 3:16-18, 21");
    expect(open("#john-3.16-18,21").words).toContain(" … But whoever practices the truth");
    expect(open("#1-john-4.8").reference).toBe("1 John 4:8");
    expect(open("#song-of-solomon-2.16").words).toContain("My beloved is mine");
  });

  it("gives a light to every verse, from the first to the last", () => {
    expect(open("#genesis-1.1").light).toBe(0);
    expect(open("#revelation-22.21").light).toBe(31085);
  });

  it("shows a name as a short first name and nothing else", () => {
    expect(readLight("#john-1.5&from=%3Cimg%20src%3Dx%3E")?.from).toBe("img");
    expect(readLight(`#john-1.5&from=${"x".repeat(90)}`)?.from).toHaveLength(24);
    expect(readLight("#john-1.5&from=%E0%A4%A")?.from).toBe("");
    expect(readLight("#john-1.5&from=Zo%C3%AB%20Smith")?.from).toBe("Zoë");
  });

  it("still opens when an app rewrote the link or added to it", () => {
    expect(readLight("#john-3.16%2C18&utm_source=x&from=Sam&n=1")).toMatchObject({ verses: [16, 18], from: "Sam" });
    expect(readLight("#john-3.16%E0%A4%A")).toBeNull();
  });

  it.each(["", "#", "#john", "#john-3", "#john-0.1", "#john-22.1", "#john-3.0", "#john-3.18-16", "#john-3.1-999", "#john-3.1,3,5,7,9,11,13,15,17", "#enoch-1.1", "#../../x-1.1"])("does not open %j", (hash) => {
    expect(readLight(hash)).toBeNull();
  });

  it("knows when a verse is not in this Bible, or past the end of its chapter", () => {
    expect(wordsOf(bookOf("matthew"), { chapter: 17, verses: [21] })).toBeNull();
    expect(wordsOf(bookOf("john"), { chapter: 3, verses: [36, 37] })).toBeNull();
  });
});

describe("the Bible the page reads from", () => {
  it("has every book, chapter and verse", () => {
    let verses = 0;
    for (const [name, chapters, before] of BIBLE_BOOKS) {
      const book = bookOf(name.toLowerCase().replace(/ /g, "-"));
      expect(book, name).toHaveLength(chapters);
      expect(before, name).toBe(verses);
      for (const verse of book.flat()) {
        if (verse === null) continue;
        expect(verse).toMatch(/^[^\\<>{}|]+$/);
        // Words that ran together where a line of the source ended.
        expect(verse).not.toMatch(/[a-z][.;:,?!]?[A-Z]/);
        verses += 1;
      }
    }
    expect(verses).toBe(31086);
    expect(readdirSync("public/bsb")).toHaveLength(66);
  });
});

describe("what lets the app open the link", () => {
  it("names only the page of a sent verse, and is served as JSON", () => {
    const { applinks } = JSON.parse(readFileSync("public/.well-known/apple-app-site-association", "utf8"));
    expect(applinks.details).toHaveLength(1);
    expect(applinks.details[0].appIDs).toEqual(["2M8UE59WH7.com.unfoldapp.ios"]);
    expect(applinks.details[0].components.map((one: Record<string, string>) => one["/"])).toEqual(["/v", "/v/"]);
    const { headers } = JSON.parse(readFileSync("vercel.json", "utf8"));
    expect(headers.at(-1)).toEqual({
      source: "/.well-known/apple-app-site-association", headers: [{ key: "Content-Type", value: "application/json" }],
    });
  });
});
