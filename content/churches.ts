import type { Article } from "./types";

const DATE = "2026-12-24";

export const CHURCHES: Article = {
  path: "/churches",
  name: "For churches and small groups",
  title: "Bible Study Resources for Churches and Small Groups | Unfold",
  description: "Free Bible study resources for church leaders: a one-page handout, a printable SOAP worksheet, and sample devotionals to read before you share Unfold.",
  heading: "Help your people read the Bible between Sundays",
  summary: "Here are free study resources you can print and share, and an honest look at Unfold, so you can decide whether it fits your church. You don't need the app, an account or an email address to use them.",
  published: DATE,
  updated: DATE,
  sections: [
    {
      id: "print",
      heading: "Print something for Sunday",
      blocks: [
        { list: [
          "**A one-page handout.** The four steps of a SOAP Bible study, with five passages to start with. Print it for [US Letter](/worksheets/bible-study-handout-letter.pdf) or [A4](/worksheets/bible-study-handout-a4.pdf).",
          "**A worksheet to fill in.** One blank page, and one finished example. [Download the SOAP worksheet](/worksheets/soap-bible-study.pdf) (US Letter).",
        ] },
        "Copy them for your group if you like. The handout has a small code at the bottom that opens this page. It doesn’t tell us which church it came from.",
      ],
    },
    {
      id: "group",
      heading: "Use it with a group",
      blocks: [
        { steps: [
          { name: "Choose one short passage", text: "Philippians 4:4–9 works well for a first meeting." },
          { name: "Read it aloud twice", text: "Ask someone different to read the second time." },
          { name: "Give everyone ten quiet minutes", text: "They write one or two lines for each step of the handout." },
          { name: "Share one line each", text: "Nobody has to read out what they wrote for Application or Prayer." },
          { name: "Pray together", text: "Then choose the passage for next week." },
        ] },
        "For other ways in, see our guides to [inductive Bible study](/guides/inductive-bible-study), which suits stories, and [Lectio Divina](/guides/lectio-divina), which is slower and closer to prayer.",
      ],
    },
    {
      id: "what-unfold-is",
      heading: "What Unfold is",
      blocks: [
        "Unfold is an iPhone and iPad app that writes a daily devotional around what a person is going through. AI writes the reflections. The Bible passages come from published translations, the Berean Standard Bible and the King James Version.",
        "Before you share it, read [three full sample readings](/sample-devotionals). [How AI devotional apps work](/ai-devotional-app) covers what to check in any app like this one, ours included.",
      ],
    },
    {
      id: "what-it-is-not",
      heading: "What it is not",
      blocks: [
        "Unfold doesn’t replace a pastor, a counselor or your church. AI can be wrong, so read it with an open Bible.",
        "It isn’t a crisis service. Someone in danger needs a person: in the United States they can call or text 988, or call 911 in an emergency.",
      ],
    },
    {
      id: "privacy",
      heading: "What church leaders can see",
      blocks: [
        "Nothing. You can’t see who uses Unfold or what anyone writes in it, and we don’t offer reports about a church or a group.",
        "What people write is backed up to our server, and some of it is sent to AI providers to write their next reading. The [privacy policy](/privacy) explains who can read it.",
      ],
    },
  ],
  faqs: [
    { question: "What does Unfold cost?", answer: "The app is free to download, with the full Bible reader and one introductory devotional reading. Premium, which includes devotional series and writing in the journal, is $9.99 a month or $69.99 a year in the United States. The handout and the worksheet are free, and they don't need the app." },
    { question: "Does Unfold work on Android?", answer: "No. Unfold runs on iPhone and iPad. The handout, the worksheet and the guides on this website work for everyone." },
    { question: "Is there a church plan or a group discount?", answer: "No. Each person downloads Unfold from the App Store for themselves." },
    { question: "How can I ask a question?", answer: "Write to support@unfoldapp.co." },
  ],
  related: ["/guides/soap-bible-study", "/sample-devotionals", "/ai-devotional-app"],
};
