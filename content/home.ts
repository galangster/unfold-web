export const STEPS = [
  {
    id: "today",
    title: "The day starts with one thing.",
    text: "Open Unfold and one reading is waiting behind the horizon. There is no feed to scroll and there are no ads.",
  },
  {
    id: "reading",
    title: "It’s written around your life.",
    text: "Say your father is ill, or that the new job starts Monday. Each day AI writes a fresh reading around that and a passage of Scripture, at the length you choose.",
    note: "Your first series is free.",
  },
  {
    id: "bible",
    title: "The whole Bible comes with it.",
    text: "Read the Berean Standard Bible or the King James Version, stored on your phone so it opens without a connection. Highlight a verse and find it again later.",
    note: "Free, in both translations.",
  },
  {
    id: "companion",
    title: "Ask what you’d ask at 3am.",
    text: "The companion is an AI you can talk to. It answers with Scripture, helps you put a prayer into words, and asks a question back.",
    note: "Five messages a day are free.",
  },
  {
    id: "journal",
    title: "Then put it in your own words.",
    text: "A question from the day’s reading, a few empty lines, and somewhere to keep your prayers beside the passage that started them.",
    note: "Journaling is part of Premium.",
  },
] as const;

export const FREE = [
  "Your first devotional series",
  "The full Bible in two translations, offline",
  "Five companion messages a day",
  "One app theme",
];

export const PREMIUM = [
  "Unlimited devotional series",
  "A companion that adapts to you",
  "Prayer journal and guided prompts",
  "Every reading, read aloud",
  "Longer, deeper readings",
  "All themes, fonts and colors",
];

export const HOME_FAQS = [
  { question: "What is Unfold?", answer: "Unfold is a personal Bible study and daily devotional app for iPhone and iPad. It brings together devotional series written around your life, a full Bible reader, 32 study methods, guided reflection and a prayer journal." },
  { question: "Is Unfold free?", answer: "Unfold is free to download. Your first devotional series and the full Bible reader are included. Premium adds unlimited series, narration, journaling and more for $9.99 a month or $69.99 a year in the U.S. Local prices appear in the App Store." },
  { question: "Who writes the devotionals?", answer: "Anthropic’s Claude AI models write each reading fresh, using what you tell Unfold about your life and one of 32 established study methods. The Bible reader holds the published text of the Berean Standard Bible and the King James Version." },
  { question: "Does Unfold work offline?", answer: "Both Bible translations are stored on your device, so you can read them without a connection. Preparing a new devotional needs one." },
  { question: "What happens to what I write?", answer: "Your entries stay on your device and are backed up to our server so they are not lost. The backup is encrypted in transit but not end-to-end encrypted. What you write is sent to an AI model when a feature needs it, for example to write your next devotional, answer you in the companion, go deeper on a journal entry or reflect on your evening. We never sell your data, and there is no advertising or ad tracking. The privacy policy lists each one." },
  { question: "Is there an Android version?", answer: "Not today. Unfold runs on iPhone and iPad with iOS or iPadOS 16.4 or later. There is no Android or browser version of the app." },
];
