import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { STEPS } from "@/content/home";
import { StepWords } from "./step-words";
import chat from "./shots/chat-still.webp";
import journal from "./shots/journal-dark.webp";
import bible from "./shots/bible-light.webp";
import read from "./shots/read-light.webp";
import today from "./shots/today-dark.webp";
import { skyAt } from "./sky-at";

type Id = (typeof STEPS)[number]["id"];

const LOOK: Record<Id, { shot: StaticImageData; alt: string; paper?: boolean; sky: ReturnType<typeof skyAt> }> = {
  today: { shot: today, alt: "Unfold’s Today screen: a horizon before sunrise and one button, Read day 5", sky: skyAt({ horizon: 0.82, narrow: 0.6, sun: 0, glow: 1.15, stars: 0.6 }) },
  reading: { shot: read, alt: "A day’s reading in Unfold, called Mercy keeps its hours", paper: true, sky: skyAt({ horizon: 1.05, sun: 0.5, day: 1, glow: 0.8 }) },
  bible: { shot: bible, alt: "Psalm 23 in Unfold’s Bible reader", paper: true, sky: skyAt({ horizon: 1.1, sun: 0.95, day: 1, glow: 0.6 }) },
  companion: { shot: chat, alt: "A conversation with the companion about waking at 3am", sky: skyAt({ horizon: 0.86, narrow: 0.6, sun: -0.03, glow: 0.6, stars: 0.9 }) },
  journal: { shot: journal, alt: "The journal, with the question Whose name have you been carrying at night?", sky: skyAt({ horizon: 0.93, narrow: 0.62, sun: -0.12, glow: 0.4, stars: 1 }) },
};

export function Step({ step }: { step: (typeof STEPS)[number] }) {
  const { shot, alt, paper, sky } = LOOK[step.id];
  return (
    <section id={step.id === "today" ? "day" : step.id} data-phone={step.id} className={`step ${paper ? "tone-day" : "tone-night"}`} {...sky}>
      <StepWords>
        <h2>{step.title}</h2>
        <div>
          <p>{step.text}</p>
          {"note" in step && (
            <p className="step-note">{step.note}{"link" in step && <> <Link href={step.link.href}>{step.link.label}</Link></>}</p>
          )}
          {step.id === "today" && <p className="step-note phone-hint">This phone works. Tap the tabs and try it.</p>}
        </div>
        <Image src={shot} alt={alt} className="step-shot" loading="lazy" />
      </StepWords>
    </section>
  );
}
