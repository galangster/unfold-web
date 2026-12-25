export const STEPS = [
  {
    id: "today",
    title: "One reading, ready each day.",
    text: "Open Unfold and tap to read today’s devotional. There is no feed to scroll, and there are no ads.",
  },
  {
    id: "reading",
    title: "Written for what you’re going through.",
    text: "Tell Unfold that your father is ill, or that a new job starts Monday. Each day, AI writes a new reading that connects it to a Bible passage. You choose how long it is.",
    note: "Your first reading is free. A full series is part of Premium.",
    link: { href: "/sample-devotionals", label: "Read three samples" },
  },
  {
    id: "bible",
    title: "The whole Bible, even offline.",
    text: "Unfold downloads the Berean Standard Bible and the King James Version once. After that you can read them without an internet connection. Highlight a verse and find it again later.",
    note: "Free, in both translations.",
  },
  {
    id: "companion",
    title: "Talk it through, even at 3am.",
    text: "The companion is an AI you can chat with. It answers with Scripture, helps you write a prayer, and asks you questions too.",
    note: "Five messages a day are free.",
  },
  {
    id: "journal",
    title: "Write down what you’re learning.",
    text: "Each reading gives you a question to answer in your journal. You can write your prayers there too, and read them again later.",
    note: "Journaling is part of Premium.",
  },
] as const;

export const FREE = [
  "One introductory devotional reading",
  "The full Bible in two translations, offline",
  "Five companion messages a day",
  "One app theme",
];

export const PREMIUM = [
  "Unlimited devotional series",
  "A companion that adapts to you",
  "Prayer journal and guided prompts",
  "Midday and evening check-ins",
  "Longer, deeper readings",
  "All themes, fonts and colors",
];

export const HOME_FAQS = [
  { question: "What is Unfold?", answer: "Unfold is a personal Bible study and daily devotional app for iPhone and iPad. It brings together devotional series written around your life, a full Bible reader, 32 study methods, guided reflection and a prayer journal." },
  { question: "Is Unfold free?", answer: "Unfold is free to download. One introductory devotional reading and the full Bible reader are included. Premium adds unlimited personalized series, journaling, check-ins and more for $9.99 a month or $69.99 a year in the U.S. Local prices appear in the App Store." },
  { question: "Who writes the devotionals?", answer: "Anthropic’s Claude AI models write each reading fresh, using what you tell Unfold about your life. In a series, each day’s reading also follows one of 32 established study methods. The Bible reader holds the published text of the Berean Standard Bible and the King James Version." },
  { question: "Does Unfold work offline?", answer: "Yes, for reading the Bible. The app downloads both translations once and keeps them on your device, so you can read them without a connection. Preparing a new devotional needs one." },
  { question: "What happens to what I write?", answer: "Your entries stay on your device and are backed up to our server so they are not lost. The backup is encrypted in transit but not end-to-end encrypted. What you write is sent to an AI model when a feature needs it, for example to write your next devotional, answer you in the companion, go deeper on a journal entry or reflect on your evening. We never sell your data, and there is no advertising or ad tracking. The privacy policy lists each one." },
  { question: "Is there an Android version?", answer: "Not today. Unfold runs on iPhone and iPad with iOS or iPadOS 16.4 or later. There is no Android or browser version of the app." },
];
