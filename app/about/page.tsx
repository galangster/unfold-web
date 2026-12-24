import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/site-page";

const title = "About Unfold | A Personal Bible Devotional App";
const description = "Unfold helps Christians build a daily rhythm of Scripture, reflection, and prayer. Learn about the app, its study methods, pricing, and the team behind it.";
const site = "https://unfoldapp.co";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", type: "website", images: [{ url: "/opengraph-image", alt: "Unfold: a personal Bible study app" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
};

const features = [
  { name: "Personalized daily devotionals", text: "Tell Unfold what you are walking through and what you hope to learn. Each series brings Scripture, a devotional reflection, and questions for your own response together in one daily reading." },
  { name: "Bible reading and study", text: "Read the Berean Standard Bible or King James Version, highlight a verse, and return to it later. Unfold includes 32 study methods, from SOAP journaling to verse-by-verse study and Lectio Divina." },
  { name: "Prayer and reflection", text: "Keep prayers and journal entries alongside your reading. Guided prompts give you a place to begin when you know something matters but do not yet have the words." },
  { name: "Audio and a daily rhythm", text: "Listen to devotional readings with Premium, or read at your own pace. Optional reminders and reading streaks help you make room for Scripture in an ordinary day." },
];

const differences = [
  { name: "A series shaped around your life", text: "Your answers help shape the topic, length, and direction of a devotional series. You can return with a new question or a different season of life when you begin another." },
  { name: "32 ways to approach Scripture", text: "Some passages invite close study. Others invite prayer or reflection. Unfold draws from 32 named study methods so you can explore more than one way of reading." },
  { name: "Scripture stays close to the reflection", text: "A devotional reading brings its Bible passage and reflection together. The full BSB and KJV Bible readers are also available when you want to keep reading in context." },
  { name: "A place to respond", text: "Reading is only part of the practice. Reflection prompts, highlighting, and a prayer journal help you put what you notice into your own words." },
  { name: "A quiet space without advertising", text: "Unfold has no advertising and does not sell your personal data. Reading themes, fonts, and a calm interface help you settle into the passage." },
];

const faqs = [
  { id: "what-is-unfold", question: "What is Unfold?", answer: "Unfold is a personal Bible study and daily devotional app. It combines devotional series, Scripture reading, guided reflection, and prayer journaling to help Christians build a regular quiet-time practice." },
  { id: "is-unfold-free", question: "Is Unfold free to use?", answer: "Unfold is free to download. Your first devotional series and the full Bible reader are included. Premium adds further devotional series, audio narration, journaling, and more customization. U.S. pricing is $9.99 per month or $69.99 per year; local prices appear in the App Store." },
  { id: "bible-translations", question: "Which Bible translations does Unfold include?", answer: "Unfold includes the Berean Standard Bible (BSB) and the King James Version (KJV). Both translations are stored on your device for Bible reading without an internet connection. Preparing a new devotional requires a connection." },
  { id: "devices", question: "Where can I download Unfold?", answer: "Download Unfold: Personal Bible Study from Apple's App Store. Unfold runs on iPhone and iPad with iOS or iPadOS 16.4 or later. There is currently no Android or browser version of the app." },
  { id: "which-unfold", question: "Is this the same as other apps named Unfold?", answer: "This website belongs to Unfold: Personal Bible Study, published by The Creative Co. Marketing Firm LLC. Its App Store ID is 6760814444. It is not connected to Unfold Bible, the Bible study app at unfoldbible.app, or to Unfold, the photo and story editor. Use the download link on this page to find the correct app." },
];

const facts = [
  ["App name", "Unfold: Personal Bible Study"],
  ["Publisher", "The Creative Co. Marketing Firm LLC"],
  ["Founder", "Nick Galang"],
  ["Founded", "2026"],
  ["Based in", "Honolulu, Hawaii"],
  ["Category", "Bible study and daily devotionals"],
  ["Made for", "Christians building a daily rhythm of Scripture, reflection, and prayer"],
  ["Platforms", "iPhone and iPad; iOS / iPadOS 16.4 or later"],
  ["Bible translations", "Berean Standard Bible (BSB) and King James Version (KJV)"],
  ["Study methods", "32 named methods"],
  ["Pricing", "Free to download. Premium: $9.99/month or $69.99/year in the U.S. Local prices may vary."],
  ["Subscription terms", "Optional monthly or annual auto-renewing subscription, managed through Apple"],
  ["App Store ID", "6760814444"],
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${site}/about#page`,
      url: `${site}/about`,
      name: title,
      description,
      dateModified: "2026-12-24",
      about: [{ "@id": `${site}/#app` }, { "@id": `${site}/#publisher` }],
      isPartOf: { "@id": `${site}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Unfold", item: site },
        { "@type": "ListItem", position: 2, name: "About", item: `${site}/about` },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${site}/about#faq`,
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question", name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function AboutPage() {
  return (
    <SitePage invite opening={<>
      <p className="opening-trail">A daily rhythm with God</p>
      <h1>About Unfold</h1>
      <p className="opening-lead">Unfold is a Bible devotional app that helps Christians build a daily rhythm of Scripture, reflection, and prayer.</p>
      <p className="opening-more">Bring the questions, hopes, and ordinary moments of your life. Unfold gives you a passage to sit with and space to respond.</p>
      <p className="opening-note">Product details reviewed <time dateTime="2026-12-24">December 24, 2026</time>.</p>
    </>}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

        <section aria-labelledby="what-unfold-does">
          <h2 id="what-unfold-does">What Unfold does</h2>
          <div className="pairs">{features.map(({ name, text }) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}</div>
          <ul className="onward">
            {[["/daily-devotional-app", "How the daily devotional works"], ["/bible-journaling-app", "How the prayer journal works"], ["/methods", "Explore all 32 study methods"], ["/guides", "Read our Bible study guides"], ["/best-bible-apps", "Compare Unfold with other Bible apps"]].map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </section>

        <section aria-labelledby="different">
          <h2 id="different">What makes Unfold different</h2>
          <div className="pairs">{differences.map(({ name, text }) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}</div>
        </section>

        <section aria-labelledby="who-unfold-is-for">
          <h2 id="who-unfold-is-for">Who Unfold is for</h2>
          <ul className="points">
            <li>People beginning a Bible reading habit who want a clear place to start.</li>
            <li>Christians returning to Scripture after time away.</li>
            <li>Readers who want to connect Bible study with the season of life they are in.</li>
            <li>People who value guided reflection, prayer journaling, and time to listen.</li>
          </ul>
        </section>

        <section aria-labelledby="team">
          <h2 id="team">The team behind Unfold</h2>
          <h3 id="founder">Nick Galang, founder</h3>
          <p>Nick built Unfold because he needed it himself. He was a new dad, in a season of life that felt like the wilderness. Unfold began there, in Honolulu in 2026.</p>
          <p>That personal beginning still shapes the app: a place to bring the life you are living to Scripture. Unfold is published by The Creative Co. Marketing Firm LLC, the company listed on our App Store page.</p>
          <p>Questions and feedback reach us at <a href="mailto:support@unfoldapp.co" className="break-words">support@unfoldapp.co</a>. Tell us what is helping and where the experience could be clearer.</p>
        </section>

        <section aria-labelledby="how-unfold-works">
          <h2 id="how-unfold-works">How Unfold works</h2>
          <ol className="steps">
            <li><strong>Start with your life.</strong> Download the app and answer a few questions about your spiritual life and what you want to explore.</li>
            <li><strong>Make room each day.</strong> Read your passage and devotional, then use the reflection prompts to notice what stays with you.</li>
            <li><strong>Keep the conversation going.</strong> Write, pray, highlight a verse, or ask the companion a question. Begin another series when you are ready.</li>
          </ol>
          <p>The first devotional series is free. Premium is optional, and you can manage or cancel a subscription through Apple. Visit <Link href="/support">Support</Link> for help with the app.</p>
        </section>

        <section aria-labelledby="key-facts">
          <h2 id="key-facts">Key facts</h2>
          <dl className="facts">
            {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            <div><dt>Website</dt><dd><a href={site}>unfoldapp.co</a></dd></div>
            <div><dt>Contact</dt><dd><a href="mailto:support@unfoldapp.co" className="break-words">support@unfoldapp.co</a></dd></div>
          </dl>
        </section>

        <section aria-labelledby="faq">
          <h2 id="faq">Frequently asked questions</h2>
          <div className="answers">{faqs.map(({ id, question, answer }) => <div key={id} id={id}><h3>{question}</h3><p>{answer}</p></div>)}</div>
        </section>

    </SitePage>
  );
}
