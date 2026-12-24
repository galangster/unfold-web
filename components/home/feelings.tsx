"use client";

import { useState, type CSSProperties } from "react";
import { FEELINGS } from "@/content/feelings";

const START = FEELINGS.findIndex(({ word }) => word === "Weary");

/** The app's own check-in: twelve words, each answered by Scripture. */
export function Feelings() {
  const [at, setAt] = useState({ feeling: START, passage: 0 });
  const { label, passages } = FEELINGS[at.feeling];
  const { reference, text } = passages[at.passage];

  const pick = (feeling: number) =>
    // The same word again brings its next passage.
    setAt((now) => (now.feeling === feeling ? { feeling, passage: (now.passage + 1) % passages.length } : { feeling, passage: 0 }));

  return (
    <div className="feelings">
      <ul className="feelings-words">
        {FEELINGS.map(({ word }, i) => (
          <li key={word}><button type="button" aria-pressed={i === at.feeling} onClick={() => pick(i)}>{word}</button></li>
        ))}
      </ul>
      <figure className="feelings-answer" aria-live="polite">
        <p className="feelings-label">{label}</p>
        <blockquote key={reference}>
          {text.split(" ").map((word, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{word} </span>)}
        </blockquote>
        <figcaption>
          <cite>{reference}</cite>
          <button type="button" onClick={() => pick(at.feeling)}>Another passage</button>
        </figcaption>
      </figure>
    </div>
  );
}
