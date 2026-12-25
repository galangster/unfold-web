// The RESHAPED podcast made and owns these videos. The page plays them from
// YouTube and tells what is said in our own words. Dates and lengths are
// YouTube's own; the times come from its captions.
export const CHANNEL = { name: "RESHAPED Podcast", url: "https://www.youtube.com/@ReshapedPodcast" };

export const EPISODE = {
  path: "/watch/should-christians-use-ai",
  id: "IIZtCdlRUmQ",
  title: "Should Christians Use AI? RESHAPED Podcast, Episode 13 | Unfold",
  description: "Watch Nick Galang, who made Unfold, talk with the RESHAPED podcast about faith and AI: what it can help with, what it gets wrong, and where to draw the line.",
  heading: "Should Christians use AI?",
  summary: "Used with care, it can help you study, but it can’t take the place of Scripture. That is where this conversation lands. Aaron, who hosts RESHAPED, talks with Nick Galang, who made Unfold after 11 years in full-time ministry.",
  videoName: "Episode 13: Should Christians Use AI?",
  uploaded: "2026-11-29T05:15:11-08:00",
  duration: "PT1H6M11S",
  length: "1 hour 6 minutes",
};

export const POINTS = [
  "**Usefulness and authority are separate questions.** AI can be useful, as a good book or a journal can. Nick’s point is that authority belongs to God and His word, and no tool can stand in for that.",
  "**You stay the captain.** Go into your quiet time, or your sermon, knowing what you are looking for. AI can help you think of questions and put your thoughts in order. The convictions and the words have to be yours, and come first from the Spirit.",
  "**It gets things wrong.** AI can misquote Scripture, invent quotes, and agree with you when you are mistaken.",
  "**Notice when you depend on it.** Nick offers a simple test: if it were taken away right now, would you be all right?",
  "**Follow your conscience.** Aaron points to Romans 14. If you feel that you shouldn’t use it, don’t.",
  "**Look at who you are becoming.** If a tool isn’t helping you become more like Jesus, Nick says to find something else. He says the same about Unfold.",
];

export const CHAPTERS = [
  { at: "9:11", name: "Growing up in church, and finding a faith of his own" },
  { at: "18:27", name: "What Unfold is" },
  { at: "21:47", name: "The hard year that led Nick to make it" },
  { at: "33:05", name: "Where faith and AI meet, and who is responsible" },
  { at: "39:53", name: "Usefulness and authority" },
  { at: "44:07", name: "Using AI in a quiet time" },
  { at: "51:29", name: "Boundaries, and not depending on it" },
  { at: "55:37", name: "Becoming more like Jesus" },
  { at: "59:10", name: "Work, fatherhood, and a simpler life" },
];

export const PRACTICE = [
  { name: "Read first", text: "Open your Bible before any tool. Read the passage and the verses around it." },
  { name: "Ask for questions", text: "If you use AI, ask it for questions about the passage. Then answer them yourself." },
  { name: "Look everything up", text: "Check each verse and quote it gives you against the source." },
  { name: "Write your own response", text: "One sentence is enough. Our [free SOAP worksheet](/guides/soap-bible-study#worksheet) gives you a place for it." },
];

export const CLIPS = [
  { id: "xhCUWJIjeT0", name: "Where Unfold came from", length: "1 minute" },
  { id: "s31sZI5LD64", name: "AI in personal Bible study", length: "48 seconds" },
  { id: "6GG80PE24uc", name: "AI and sermon preparation", length: "59 seconds" },
];

export const RELATED = [
  { href: "/ai-devotional-app", name: "AI devotional apps, and how to use one wisely" },
  { href: "/guides/soap-bible-study", name: "SOAP Bible study" },
  { href: "/guides/inductive-bible-study", name: "Inductive Bible study" },
  { href: "/sample-devotionals", name: "Sample devotionals" },
];

export const watchUrl = (id: string, seconds = 0) => `https://www.youtube.com/watch?v=${id}${seconds ? `&t=${seconds}s` : ""}`;
export const seconds = (time: string) => time.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);
