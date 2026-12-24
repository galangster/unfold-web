import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { DayStory } from "@/components/home/day-story";
import { Feelings } from "@/components/home/feelings";
import { Psalm } from "@/components/home/psalm";
import { Sky } from "@/components/home/sky";
import { skyAt } from "@/components/home/sky-at";
import { StarPicture } from "@/components/home/star-picture";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FREE, HOME_FAQS, PREMIUM, STEPS } from "@/content/home";
import { METHODS } from "@/content/methods";
import { APP_STORE_URL } from "@/lib/site";
import "./home.css";

const STEP_SKY = {
  today: skyAt({ horizon: 0.86, narrow: 0.6, sun: 0, glow: 1.1, stars: 0.4 }),
  reading: skyAt({ horizon: 1.05, sun: 0.5, day: 1, glow: 0.8 }),
  bible: skyAt({ horizon: 1.1, sun: 0.95, day: 1, glow: 0.6 }),
  companion: skyAt({ horizon: 0.84, narrow: 0.6, sun: -0.03, glow: 0.55, stars: 0.6 }),
  journal: skyAt({ horizon: 0.92, narrow: 0.62, sun: -0.12, glow: 0.35, stars: 1 }),
};
const PAPER_STEPS = new Set(["reading", "bible"]);

const STORY = "Nick built Unfold because he needed it himself. He was a new dad, in a season of life that felt like the wilderness. Unfold began there, in Honolulu in 2026.".split(" ");

function StoreBadge() {
  return (
    <a href={APP_STORE_URL} className="store-badge">
      <Image src="/app-store-badge.svg" alt="Download Unfold on the App Store" width={180} height={60} />
    </a>
  );
}

export default function Home() {
  return (
    <div className="home">
      <Sky />
      <SiteHeader />
      <main id="main">
        <DayStory>
          <section className="hero tone-night" {...skyAt({ horizon: 0.8, sun: -0.06, stars: 1 })}>
            <h1>Scripture for the day you’re actually having.</h1>
            <p>Unfold is a personal Bible study and daily devotional app for iPhone and iPad. Tell it what you’re walking through, and each morning brings a passage and a reading written for you.</p>
            <div className="hero-get"><StoreBadge /><span>Free to download. iOS 16.4 or later.</span></div>
          </section>
          {STEPS.map((step) => (
            <section key={step.id} id={step.id === "today" ? "day" : undefined} data-step className={`step ${PAPER_STEPS.has(step.id) ? "tone-day" : "tone-night"}`} {...STEP_SKY[step.id]}>
              <div className="step-words">
                <h2>{step.title}</h2>
                <div>
                  <p>{step.text}</p>
                  {"note" in step && <p className="step-note">{step.note}</p>}
                </div>
              </div>
            </section>
          ))}
        </DayStory>

        <section className="picture tone-night" {...skyAt({ horizon: 0.93, sun: -0.2, glow: 0.3, stars: 1 })}>
          <div className="picture-stage">
            <div className="picture-words">
              <h2>Every finished day lights a star.</h2>
              <p>Finish the series and they join into a picture from Scripture. There are fifteen more to find, and we won’t spoil them.</p>
            </div>
            <StarPicture />
          </div>
        </section>

        <section className="band tone-day" {...skyAt({ horizon: 0.98, sun: 0.3, day: 1 })}>
          <div className="band-head">
            <h2>How are you, really?</h2>
            <p>Pick a word. Unfold asks the same question, and answers with Scripture.</p>
          </div>
          <Feelings />
        </section>

        <section className="band tone-day" {...skyAt({ horizon: 1.1, sun: 0.8, day: 1, glow: 0.5 })}>
          <div className="band-head">
            <h2>Mark the line that holds you.</h2>
            <p>Tap a verse to highlight it, the way you would in the app. Tap it again to clear it.</p>
          </div>
          <Psalm />
        </section>

        <section className="band methods tone-day" {...skyAt({ horizon: 1.05, sun: 0.4, day: 1, glow: 0.8 })}>
          <div className="band-head">
            <h2>Thirty-two ways to read one passage.</h2>
            <p>Unfold picks a study method to suit each day’s passage, so no two weeks read the same. <Link href="/methods">See what each one does</Link></p>
          </div>
          <ul className="methods-names">{METHODS.map(({ name }) => <li key={name}>{name}</li>)}</ul>
        </section>

        <section className="band founder tone-night" {...skyAt({ horizon: 0.88, sun: 0, glow: 0.8, stars: 0.3 })}>
          <p className="founder-story">
            {STORY.map((word, i) => <span key={i} style={{ "--at": i / STORY.length } as CSSProperties}>{word} </span>)}
          </p>
          <p className="founder-name">Nick Galang, founder. <Link href="/about">About Unfold</Link></p>
        </section>

        <section className="band tone-night" id="pricing" {...skyAt({ horizon: 1.1, sun: -0.1, glow: 0.25, stars: 0.5 })}>
          <div className="band-head">
            <h2>Start free. Stay free if you like.</h2>
            <p>There are no ads on either plan, and we never sell your data.</p>
          </div>
          <div className="plans">
            <div>
              <h3>Free</h3>
              <p className="plan-price">$0</p>
              <p className="plan-terms">No account needed.</p>
              <ul>{FREE.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h3>Premium</h3>
              <p className="plan-price">$69.99 <span>a year</span></p>
              <p className="plan-terms">That is $5.83 a month. Or pay $9.99 month to month. Eligible new subscribers get a free trial.</p>
              <ul>{PREMIUM.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="band faqs tone-night" id="faq">
          <h2>Questions people ask</h2>
          <div>
            {HOME_FAQS.map(({ question, answer }) => (
              <div key={question}><h3>{question}</h3><p>{answer}</p></div>
            ))}
          </div>
        </section>

        <section className="finale tone-night" {...skyAt({ horizon: 0.78, sun: -0.15, glow: 0.4, stars: 0.6 })}>
          <div className="finale-words" {...skyAt({ horizon: 0.86, sun: 0.12, glow: 1.3 })}>
            <h2>Tomorrow morning is a good place to begin.</h2>
            <div className="finale-get">
              <StoreBadge />
              <Image src="/app-store-qr.svg" alt="QR code that opens Unfold on the App Store" width={92} height={92} className="finale-qr" loading="lazy" />
              <span className="finale-scan">Or point your iPhone’s camera here.</span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
