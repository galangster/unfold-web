"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { lightOf, readLight, referenceOf, wordsOf, type BookText, type LightLink } from "@/lib/light-link";
import { APP_STORE_URL } from "@/lib/site";
import { createField, type Field } from "./field";

/** What someone reads who comes here without a light of their own. */
const FIRST = readLight("john-1.5") as LightLink;

const onHash = (changed: () => void) => {
  window.addEventListener("hashchange", changed);
  return () => window.removeEventListener("hashchange", changed);
};
const isStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A verse someone sent from the app: one light, and the verse opens from it. */
export function Arrival() {
  // The verse and the name stand after the #, so only this page in the browser ever reads them.
  const hash = useSyncExternalStore(onHash, () => window.location.hash, () => null);
  if (hash === null) return <main className="light dark"><noscript><p className="light-note">This page needs JavaScript to open the verse.</p></noscript></main>;
  return <Light key={hash} link={readLight(hash)} />;
}

function Light({ link }: { link: LightLink | null }) {
  const verse = link ?? FIRST;
  const [book, setBook] = useState<BookText | "failed" | "missing" | null>(null);
  const [tries, setTries] = useState(0);
  const [touched, setTouched] = useState(false);
  /** How many times the chapter was asked for: each time goes to the verse. */
  const [reading, setReading] = useState(0);
  const [life, setLife] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const light = useRef<HTMLButtonElement>(null);
  const passage = useRef<HTMLElement>(null);
  const foot = useRef<HTMLDivElement>(null);
  const chapter = useRef<HTMLElement>(null);
  const field = useRef<Field | null>(null);
  /** The light of the verse that is open. */
  const opened = useRef<number | null>(null);

  useEffect(() => {
    let gone = false;
    fetch(`/bsb/${verse.slug}.json`)
      .then((answer) => (answer.ok ? answer.json() : Promise.reject(answer.status)))
      .then((text: BookText) => { if (!gone) setBook(wordsOf(text, verse) ? text : "missing"); })
      .catch(() => { if (!gone) setBook("failed"); });
    return () => { gone = true; };
  }, [verse, tries]);

  useEffect(() => {
    if (!canvas.current) return;
    const page = canvas.current;
    const places = { light: () => light.current, words: () => passage.current, foot: () => foot.current };
    field.current = createField(page, places, opened.current);
    field.current?.rest(Boolean(chapter.current));
    page.dataset.drawn = String(Boolean(field.current));
    // A phone may take the graphics from a page in the background, and give them back later.
    const lost = (event: Event) => { event.preventDefault(); page.dataset.drawn = "false"; };
    const restored = () => setLife((n) => n + 1);
    page.addEventListener("webglcontextlost", lost);
    page.addEventListener("webglcontextrestored", restored);
    return () => {
      field.current?.stop();
      page.removeEventListener("webglcontextlost", lost);
      page.removeEventListener("webglcontextrestored", restored);
    };
  }, [life]);

  const text = touched && typeof book === "object" ? book : null;
  const words = text && wordsOf(text, verse);
  const failed = touched && typeof book === "string";
  useEffect(() => {
    if (!text) return;
    opened.current = lightOf(text, verse);
    field.current?.open(opened.current);
    passage.current?.focus({ preventScroll: true });
  }, [text, verse]);
  useEffect(() => {
    field.current?.rest(reading > 0);
    if (reading) chapter.current?.querySelector("mark")?.scrollIntoView({ block: "center", behavior: isStill() ? "auto" : "smooth" });
  }, [reading]);

  const touch = () => {
    setTouched(true);
    void new Audio("/light/open.m4a").play().catch(() => { /* A browser that keeps quiet still opens the verse. */ });
  };
  const reference = referenceOf(verse);
  const sender = link?.from;

  return (
    <main className="light dark" data-open={Boolean(words) || undefined}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="light-page">
        <div className="light-top">
          <h1 className="light-greeting" aria-hidden={Boolean(words) || undefined}>
            {!link ? "Here is a light for you." : sender ? `${sender} sent you a light.` : "Someone sent you a light."}
            <span>Touch it.</span>
          </h1>
          {words && (
            <figure ref={passage} tabIndex={-1} className="light-passage" data-long={words.length > 190 || undefined}>
              <blockquote>
                <span className="sr-only">{words}</span>
                <span className="light-words" aria-hidden="true">
                  {words.split(" ").map((word, i) => <span key={i} style={{ animationDelay: `${0.8 + i * 0.09}s` }}>{word} </span>)}
                </span>
              </blockquote>
              <figcaption>
                {reference}
                {sender && <em>From {sender}</em>}
              </figcaption>
            </figure>
          )}
        </div>

        <button ref={light} type="button" className="light-hold" aria-label="Open the light" disabled={touched} onClick={touch} />

        <div className="light-foot" ref={foot} role={failed ? "alert" : undefined}>
          {failed && (
            <>
              <p className="light-note">{book === "missing" ? "This verse isn’t in the Bible we open here." : "The verse didn’t open."}</p>
              {book === "failed" && <button type="button" className="light-quiet" onClick={() => { setBook(null); setTries(tries + 1); }}>Try again</button>}
            </>
          )}
          {words && (
            <>
              <a className="light-gold" href={APP_STORE_URL}>Read it in Unfold</a>
              <button type="button" className="light-quiet" onClick={() => setReading(reading + 1)}>
                {verse.slug === "psalms" ? "Read the psalm here" : "Read the chapter here"}
              </button>
              <p className="light-note">Unfold is a free Bible app for iPhone and iPad. Once you have it, touch the light in your message again.</p>
            </>
          )}
        </div>
      </div>

      {text && reading > 0 && (
        <article className="light-chapter" ref={chapter}>
          <h2>{verse.slug === "psalms" ? "Psalm" : verse.name} {verse.chapter}</h2>
          <p>
            {text[verse.chapter - 1].map((line, i) => line && (
              <span key={i}><sup>{i + 1}</sup>{verse.verses.includes(i + 1) ? <mark>{line}</mark> : line} </span>
            ))}
          </p>
          <footer>Berean Standard Bible</footer>
        </article>
      )}
    </main>
  );
}
