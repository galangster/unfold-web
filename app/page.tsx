import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Duo } from "@/components/home/duo";
import { Feelings } from "@/components/home/feelings";
import { MethodsWheel } from "@/components/home/methods-wheel";
import { Phone } from "@/components/home/phone";
import { Psalm } from "@/components/home/psalm";
import { Sky } from "@/components/home/sky";
import { skyAt } from "@/components/home/sky-at";
import { StarPicture } from "@/components/home/star-picture";
import { Step } from "@/components/home/step";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StoreBadge } from "@/components/store-badge";
import { FREE, HOME_FAQS, PREMIUM, STEPS } from "@/content/home";
import "./home.css";

const STORY = "Nick built Unfold because he needed it himself. He was a new dad, in a season of life that felt like the wilderness. Unfold began there, in Honolulu in 2026.".split(" ");

export default function Home() {
  return (
    <div className="home">
      <Sky />
      <Phone />
      <SiteHeader />
      <main id="main">
        <section className="hero tone-night" data-phone="hero" {...skyAt({ horizon: 0.8, sun: -0.06, stars: 1 })}>
          <h1>Scripture for the day you’re actually having.</h1>
          <p>Unfold is a personal Bible study and daily devotional app for iPhone and iPad. Tell it what’s going on in your life, and each day you get a Bible passage and a reading written for you.</p>
          <div className="hero-get"><StoreBadge /><span>Free to download. iOS 16.4 or later.</span></div>
        </section>
        {STEPS.map((step) => <Step key={step.id} step={step} />)}
        <Duo />

        <section className="picture tone-night" data-phone="away" {...skyAt({ horizon: 0.93, sun: -0.2, glow: 0.3, stars: 1 })}>
          <div className="picture-stage">
            <div className="picture-words">
              <h2>Finish a day, light a star.</h2>
              <p>Each day you finish adds a star. At the end of a series, the stars join into a picture from the Bible. This one is a harp, and there are fifteen more to find.</p>
            </div>
            <StarPicture />
          </div>
        </section>

        <section className="band tone-day" {...skyAt({ horizon: 0.98, sun: 0.3, day: 1 })}>
          <div className="feelings-head">
            <h2>How are you feeling?</h2>
            <p>Pick a word to read a Bible passage for it. You can do the same in the app.</p>
          </div>
          <Feelings />
        </section>

        <section className="band tone-day" {...skyAt({ horizon: 1.1, sun: 0.8, day: 1, glow: 0.5 })}>
          <Psalm>
            <h2>Highlight your favorite verses.</h2>
            <p>Try it here. Pick a color and tap a verse. Tap the verse again to remove the highlight.</p>
          </Psalm>
        </section>

        <section className="methods tone-day" {...skyAt({ horizon: 1.05, sun: -0.1, day: 1, glow: 0.8 })}>
          <div className="methods-stage">
            <div className="methods-head">
              <h2>32 ways to study the Bible.</h2>
              <p>Each one is a different way to read a passage. Unfold picks one that suits the day’s reading, so your days don’t all feel the same. <Link href="/methods">See all 32 methods</Link></p>
            </div>
            <MethodsWheel />
          </div>
        </section>

        <section className="band founder tone-night" data-phone="waiting" {...skyAt({ horizon: 0.88, sun: -0.2, glow: 0.6, stars: 0.4 })}>
          <p className="founder-story">
            {STORY.map((word, i) => <span key={i} style={{ "--at": i / STORY.length } as CSSProperties}>{word} </span>)}
          </p>
          {/* The sun waits for the words to pass, here and at the end. */}
          <p className="founder-name" {...skyAt({ horizon: 0.88, sun: 0.02, glow: 0.8, stars: 0.3 })}>Nick Galang, founder. <Link href="/about">About Unfold</Link></p>
        </section>

        <section className="band tone-night" id="pricing" {...skyAt({ horizon: 1.1, sun: -0.1, glow: 0.35, stars: 0.22 })}>
          <div className="band-head">
            <h2>Free to start. Premium if you want more.</h2>
            <p>There are no ads on either plan, and we never sell your data.</p>
          </div>
          <div className="plans">
            <div>
              <h3>Free</h3>
              <p className="plan-price">$0</p>
              <p className="plan-terms">No account needed.</p>
              <ul>{FREE.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="plan-premium">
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

        <section className="finale tone-night" {...skyAt({ horizon: 0.96, sun: -0.2, glow: 0.4, stars: 0.6 })}>
          <div className="finale-words" data-phone="dawn">
            <h2>Your first reading is free.</h2>
            <p>Answer a few questions and Unfold writes your first reading. A full series, with a new reading each day, is part of Premium.</p>
            <div className="finale-get" {...skyAt({ horizon: 0.72, sun: 0.12, glow: 1.3 })}>
              <StoreBadge />
              <Image src="/app-store-qr.svg" alt="QR code that opens Unfold on the App Store" width={92} height={92} className="finale-qr" loading="lazy" />
              <span className="finale-scan">On a computer? Scan this with your iPhone.</span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
