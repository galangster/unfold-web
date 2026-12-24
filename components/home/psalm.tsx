"use client";

import { Fragment, useState, type CSSProperties, type ReactNode } from "react";
import { PSALM_23, type Translation } from "@/content/psalm-23";

// The app's highlighter inks on paper.
const INKS = [
  { name: "Yellow", ink: "255, 236, 80", dot: "#f3cd46" },
  { name: "Green", ink: "180, 240, 120", dot: "#64b978" },
  { name: "Blue", ink: "150, 210, 255", dot: "#5c9ed6" },
  { name: "Purple", ink: "214, 188, 255", dot: "#a878c8" },
  { name: "Red", ink: "255, 180, 180", dot: "#e96f6c" },
];

const withLord = (line: string) =>
  line.split(/(?<=\b[Tt]he )(Lord)\b/).map((part, i) => (part === "Lord" ? <span key={i} className="lord">Lord</span> : <Fragment key={i}>{part}</Fragment>));

export function Psalm({ children }: { children: ReactNode }) {
  const [translation, setTranslation] = useState<Translation>("BSB");
  const [ink, setInk] = useState(0);
  const [marks, setMarks] = useState<Record<number, number>>({ 1: 0 });

  const mark = (verse: number) =>
    setMarks(({ [verse]: old, ...rest }) => (old === ink ? rest : { ...rest, [verse]: ink }));

  return (
    <div className="psalm">
      <div className="psalm-side">
        {children}
        <div className="psalm-tools">
          <fieldset className="psalm-inks">
            <legend>Highlighter</legend>
            {INKS.map(({ name, dot }, i) => (
              <button key={name} type="button" aria-label={name} aria-pressed={i === ink} onClick={() => setInk(i)} style={{ "--dot": dot } as CSSProperties} />
            ))}
          </fieldset>
          <fieldset className="psalm-text">
            <legend>Translation</legend>
            {(Object.keys(PSALM_23) as Translation[]).map((key) => (
              <button key={key} type="button" aria-label={PSALM_23[key].name} aria-pressed={key === translation} onClick={() => setTranslation(key)}>{key}</button>
            ))}
          </fieldset>
        </div>
      </div>
      <div className="psalm-page">
        <h3><span>Psalm</span> 23</h3>
        <p className="psalm-title">A Psalm of David.</p>
        <ol key={translation}>
          {PSALM_23[translation].verses.map((lines, verse) => (
            <li key={verse}>
              <button type="button" aria-pressed={verse in marks} onClick={() => mark(verse)} style={{ "--ink": INKS[marks[verse] ?? ink].ink } as CSSProperties}>
                {lines.map((line, i) => <span key={i} className="psalm-line" style={{ "--i": i } as CSSProperties}><mark>{withLord(line)}</mark> </span>)}
              </button>
            </li>
          ))}
        </ol>
        <p className="psalm-credit">{PSALM_23[translation].name}</p>
      </div>
    </div>
  );
}
