import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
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
import { FREE, HOME_FAQS, PREMIUM, STEPS } from "@/content/home";
import { APP_STORE_URL } from "@/lib/site";
import "./home.css";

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
      <Phone />
      <SiteHeader />
      <main id="main">
        <section className="hero tone-night" data-phone="hero" {...skyAt({ horizon: 0.8, sun: -0.06, stars: 1 })}>
          <h1>Scripture for the day you’re actually having.</h1>
          <p>Unfold is a personal Bible study and daily devotional app for iPhone and iPad. Tell it what you’re walking through, and each morning brings a passage and a reading written for you.</p>
          <div className="hero-get"><StoreBadge /><span>Free to download. iOS 16.4 or later.</span></div>
        </section>
        {STEPS.map((step) => <Step key={step.id} step={step} />)}

        <section className="picture tone-night" data-phone="away" {...skyAt({ horizon: 0.93, sun: -0.2, glow: 0.3, stars: 1 })}>
          <div className="picture-stage">
            <div className="picture-words">
              <h2>Every finished day lights a star.</h2>
              <p>Finish the series and they join into a picture from Scripture. There are fifteen more to find, and we won’t spoil them.</p>
            </div>
            <StarPicture />
          </div>
        </section>

        <section className="band tone-day" {...skyAt({ horizon: 0.98, sun: 0.3, day: 1 })}>
          <div className="feelings-head">
            <h2>How are you, really?</h2>
            <p>Pick a word. Unfold asks the same question, and answers with Scripture.</p>
          </div>
          <Feelings />
        </section>

        <section className="band tone-day" {...skyAt({ horizon: 1.1, sun: 0.8, day: 1, glow: 0.5 })}>
          <Psalm>
            <h2>Mark the line that holds you.</h2>
            <p>Tap a verse to highlight it, the way you would in the app. Tap it again to clear it.</p>
          </Psalm>
        </section>

        <section className="methods tone-day" {...skyAt({ horizon: 1.05, sun: -0.1, day: 1, glow: 0.8 })}>
          <div className="methods-stage">
            <div className="methods-head">
              <h2>Thirty-two ways to read one passage.</h2>
              <p>Unfold picks a study method to suit each day’s passage, so no two weeks read the same. <Link href="/methods">See what each one does</Link></p>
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

        <section className="finale tone-night" {...skyAt({ horizon: 0.78, sun: -0.2, glow: 0.4, stars: 0.6 })}>
          <div className="finale-words" data-phone="dawn">
            <h2>Tomorrow morning is a good place to begin.</h2>
            <div className="finale-get" {...skyAt({ horizon: 0.86, sun: 0.12, glow: 1.3 })}>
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
