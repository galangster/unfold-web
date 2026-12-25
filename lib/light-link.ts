import { BIBLE_BOOKS } from "./bible-books";

/** A verse sent from the app holds at most this many. */
const MOST_VERSES = 8;
/** Anyone can write a name into a link, so it stays short. */
const LONGEST_NAME = 24;

export type LightLink = {
  /** Its text is `/bsb/<slug>.json`. */
  slug: string;
  name: string;
  chapter: number;
  verses: number[];
  /** The verses the Bible has before this book. */
  before: number;
  from: string;
};

const slugOf = (name: string) => name.toLowerCase().replace(/ /g, "-");

function readVerses(written: string): number[] | null {
  const verses = new Set<number>();
  for (const run of written.split(",")) {
    const [, first, last = first] = /^(\d{1,3})(?:-(\d{1,3}))?$/.exec(run) ?? [];
    const [from, to] = [Number(first), Number(last)];
    if (!(from >= 1 && to >= from && to - from < MOST_VERSES)) return null;
    for (let verse = from; verse <= to; verse += 1) verses.add(verse);
  }
  return verses.size > MOST_VERSES ? null : [...verses].sort((a, b) => a - b);
}

/** Undoes the `%2C` a messenger may put in a link. What can't be read is left out. */
function decoded(written: string): string {
  try {
    return decodeURIComponent(written);
  } catch {
    return "";
  }
}

function readName(written: string): string {
  const first = decoded(written).trim().split(/\s+/)[0];
  return [...first.replace(/[^\p{L}\p{M}'’.-]/gu, "")].slice(0, LONGEST_NAME).join("");
}

/** Reads what stands after the `#`, such as `psalms-34.18&from=Sam`. The browser never sends that part to a server. Whatever else an app added is passed over. */
export function readLight(hash: string): LightLink | null {
  const [place, ...more] = hash.replace(/^#/, "").split("&");
  const [, slug, chapterText, versesText] = /^([a-z0-9-]+)-(\d{1,3})\.([\d,-]+)$/.exec(decoded(place)) ?? [];
  const book = BIBLE_BOOKS.find(([name]) => slugOf(name) === slug);
  const verses = versesText ? readVerses(versesText) : null;
  const chapter = Number(chapterText);
  if (!book || !verses || chapter < 1 || chapter > book[1]) return null;
  return { slug, name: book[0], chapter, verses, before: book[2], from: readName(more.find((part) => part.startsWith("from="))?.slice(5) ?? "") };
}

/** The runs of verses that stand next to each other. */
export function runsOf(verses: readonly number[]): number[][] {
  const runs: number[][] = [];
  for (const verse of verses) {
    const run = runs.at(-1);
    if (run && verse === run[run.length - 1] + 1) run.push(verse);
    else runs.push([verse]);
  }
  return runs;
}

/** One psalm is a Psalm. */
export function referenceOf({ name, chapter, verses }: Pick<LightLink, "name" | "chapter" | "verses">): string {
  const spans = runsOf(verses).map((run) => (run.length > 1 ? `${run[0]}-${run[run.length - 1]}` : run[0]));
  return `${name === "Psalms" ? "Psalm" : name} ${chapter}:${spans.join(", ")}`;
}

/** A book of the Berean Standard Bible: chapters of verses, with `null` where it leaves one out. */
export type BookText = (string | null)[][];

/** The words of the verses, or null when one of them is not in this Bible. */
export function wordsOf(book: BookText, { chapter, verses }: Pick<LightLink, "chapter" | "verses">): string | null {
  const text = book[chapter - 1];
  if (!verses.every((verse) => text[verse - 1])) return null;
  return runsOf(verses).map((run) => run.map((verse) => text[verse - 1]).join(" ")).join(" … ");
}

/** Which light of the whole Bible is the first of these verses, counted from 0. */
export function lightOf(book: BookText, { before, chapter, verses }: Pick<LightLink, "before" | "chapter" | "verses">): number {
  const earlier = [...book.slice(0, chapter - 1).flat(), ...book[chapter - 1].slice(0, verses[0] - 1)];
  return before + earlier.filter(Boolean).length;
}
