import type { Article } from "./types";

const DATE = "2026-12-24";

export const DAILY_DEVOTIONAL: Article = {
  path: "/daily-devotional-app",
  name: "Daily devotional app",
  title: "A Personalized Daily Devotional App for iPhone | Unfold",
  description: "Unfold writes a daily devotional around what you are walking through, with a Bible passage, a reflection, and questions to answer. First reading free on iPhone and iPad.",
  heading: "A daily devotional app written for your life",
  summary: "Unfold is a daily devotional app for iPhone and iPad. You tell it what you are walking through, and it writes a series of readings around that. Each day has a Bible passage, a reflection, and questions for your own response. Your first reading is free, and a full series is part of Premium.",
  published: DATE,
  updated: DATE,
  sections: [
    {
      id: "how-it-works",
      heading: "How your devotional is made",
      blocks: [
        { steps: [
          { name: "You answer a few questions", text: "Say what is going on in your life, what you want to explore, and how long you like to read." },
          { name: "Unfold plans a series", text: "The days build on one another, so a series has a direction instead of a new topic each morning." },
          { name: "Each day is written for you", text: "A reading pairs Scripture with a reflection, and follows one of [32 study methods](/methods)." },
          { name: "You respond", text: "Answer the questions, highlight a verse, or pray." },
        ] },
        "The reflections are written by AI, using Anthropic's Claude models. The Bible text is not. It comes from the Berean Standard Bible and the King James Version.",
        "To see what that looks like, read [three full sample devotionals](/sample-devotionals), each written for a different person.",
      ],
    },
    {
      id: "compared",
      heading: "How it differs from a printed devotional",
      blocks: [
        "A printed devotional, or a plan in most apps, gives every reader the same page on the same day. That has real strengths. A trusted author wrote it, an editor checked it, and your friends can read it with you.",
        "Unfold is for the days when you want the reading to begin where you are: a new baby, a job that ended, a question you have been avoiding. Like any AI writing, it can make mistakes, so keep your Bible open beside it and bring the big questions to people you trust. It does not replace a church or a pastor.",
      ],
    },
    {
      id: "price",
      heading: "What is free and what costs money",
      blocks: [
        { table: { caption: "Unfold pricing in the United States", columns: ["", "Free", "Premium"], rows: [
          ["Price", "$0", "$9.99 a month or $69.99 a year"],
          ["Devotionals", "One introductory reading", "Unlimited series"],
          ["Bible reader", "BSB and KJV, offline", "BSB and KJV, offline"],
          ["Companion messages", "5 a day", "Included"],
          ["Ads", "None", "None"],
        ] } },
        "Prices in other countries appear in the App Store. A free trial is available to eligible new subscribers.",
      ],
    },
    {
      id: "not-for-you",
      heading: "When another app is a better choice",
      blocks: [
        "Unfold runs only on iPhone and iPad, and it has two Bible translations. If you need Android, dozens of translations, or plans to read with friends, choose YouVersion, which is free. Our [guide to the best Bible apps](/best-bible-apps) covers more options.",
      ],
    },
  ],
  faqs: [
    { question: "Is there a free daily devotional app?", answer: "Yes, several. YouVersion and Lectio 365 are free. Unfold is free to download and includes one introductory reading and the full Bible reader. A personalized series needs Premium." },
    { question: "Does Unfold use AI?", answer: "Yes. The reflections are written by AI around the answers you give. The Bible passages come from the Berean Standard Bible and the King James Version." },
    { question: "Can I use it without an account?", answer: "Yes. Reading your devotionals does not need an account. Only gift subscriptions use Sign in with Apple." },
    { question: "Does Unfold work on Android?", answer: "Not at present. Unfold runs on iPhone and iPad with iOS or iPadOS 16.4 or later." },
  ],
  related: ["/best-daily-devotional-apps", "/ai-devotional-app", "/guides/how-to-start-a-daily-devotional"],
};

export const JOURNALING: Article = {
  path: "/bible-journaling-app",
  name: "Bible journaling app",
  title: "A Bible Journaling App With a Prayer Journal | Unfold",
  description: "Keep your prayers, reflections, and highlighted verses beside your daily Bible reading. See how journaling works in Unfold, what it costs, and who can read it.",
  heading: "A Bible app with a prayer journal",
  summary: "Unfold keeps a prayer journal beside your daily Bible reading on iPhone and iPad. Each reading ends with questions, so you begin with something to answer instead of a blank page. Journaling is part of Premium, at $9.99 a month or $69.99 a year.",
  published: DATE,
  updated: DATE,
  sections: [
    {
      id: "what-you-can-do",
      heading: "What you can do",
      blocks: [
        { list: [
          "Write a response to the day's reading, starting from a question about the passage.",
          "Keep prayers and reflections together and return to them later.",
          "Highlight verses as you read the Berean Standard Bible or King James Version.",
          "Ask for a deeper question about something you wrote. The app calls this Go Deeper.",
        ] },
      ],
    },
    {
      id: "privacy",
      heading: "Who can read your journal",
      blocks: [
        "Your journal is stored on your device and backed up to our server, so that it is not lost. The backup is encrypted on its way to us. It is not end-to-end encrypted, which means we are technically able to read it. We open it only to run, debug, and support the service. We never sell it or use it for advertising.",
        "What you write is sent to an AI model when Unfold writes your next devotional, when you message your companion, and when you tap Go Deeper on an entry. The [privacy policy](/privacy) has the details. If you want something that no company could ever read, use paper.",
      ],
    },
    {
      id: "prompts",
      heading: "Five prompts to use tonight, in any journal",
      blocks: [
        { list: [
          "What did today's passage show me about God that I find hard to believe?",
          "What have I asked God for this month, and what has happened since?",
          "Which line would I have skipped? Why?",
          "Who came to mind while I was reading?",
          "What am I carrying that I could hand over, by name?",
        ] },
        "For more structure, try the [SOAP method](/guides/soap-bible-study) or [verse mapping](/guides/verse-mapping).",
      ],
    },
  ],
  faqs: [
    { question: "Is journaling free in Unfold?", answer: "Writing in the journal is part of Premium, at $9.99 a month or $69.99 a year in the United States. A free trial is available to eligible new subscribers. The Bible reader and one introductory devotional reading are free." },
    { question: "Is my prayer journal private?", answer: "It is never sold or used for advertising, and nothing in it is public. It is backed up to Unfold's server without end-to-end encryption, so it is private in the way that most apps are, and not in the way a sealed notebook is." },
    { question: "What should I write in a prayer journal?", answer: "Date the page, write what you are asking for and what you are thankful for, and leave a little space. When something changes, go back and write down what happened." },
  ],
  related: ["/guides/soap-bible-study", "/guides/praying-the-psalms", "/daily-devotional-app"],
};

// Every price and feature here was read on the maker's own site or App Store
// page on the date above. Check them again before changing `updated`.
export const BEST_BIBLE_APPS: Article = {
  path: "/best-bible-apps",
  name: "Best Bible apps",
  title: "The Best Bible Apps in 2026, by What You Need | Unfold",
  description: "Compare YouVersion, Blue Letter Bible, Logos, Olive Tree, Hallow, Dwell, Lectio 365, Glorify, and Unfold on price, strengths, and who each one suits.",
  heading: "The best Bible apps, by what you need",
  summary: "For most people, YouVersion is the best free Bible app. Choose Blue Letter Bible for free Greek and Hebrew study, Logos for a serious library, Dwell for listening, Hallow for Catholic prayer, Lectio 365 for free guided prayer, and Unfold for a daily devotional written around your own life.",
  published: DATE,
  updated: DATE,
  sections: [
    {
      id: "disclosure",
      heading: "Who wrote this",
      blocks: [
        "We make Unfold, one of the apps on this page, so read our view of it with that in mind. We compared prices and features from each maker's own website or App Store page on December 24, 2026. We have not scored the apps, and no one paid to be included. If something is out of date, write to support@unfoldapp.co.",
      ],
    },
    {
      id: "comparison",
      heading: "Compared at a glance",
      blocks: [
        { table: { caption: "Nine Bible apps compared, U.S. prices, December 2026", columns: ["App", "Best for", "Price", "Works on"], rows: [
          ["YouVersion", "Reading in almost any translation", "Free", "iPhone, Android, web"],
          ["Blue Letter Bible", "Free Greek and Hebrew study", "Free", "iPhone, iPad, Android, web"],
          ["Logos", "A deep study library", "Free app; paid plans from $10.99 a month", "iPhone, Android, computer, web"],
          ["Olive Tree", "Buying study books to keep", "Free app, books sold separately", "iPhone, Android, Mac, Windows"],
          ["Dwell", "Listening to the Bible", "$9.99 a month or $59.99 a year", "iPhone, Android"],
          ["Hallow", "Catholic prayer", "Free version; Plus is $9.99 a month or $69.99 a year", "iPhone, Android"],
          ["Lectio 365", "Free guided daily prayer", "Free", "iPhone, Android"],
          ["Glorify", "A short daily worship routine", "Free with paid Plus plan", "iPhone, Android"],
          ["Unfold", "A devotional written around your life", "One reading free; Premium is $9.99 a month or $69.99 a year", "iPhone, iPad"],
        ] } },
      ],
    },
    {
      id: "youversion",
      heading: "YouVersion: best free Bible app for most people",
      blocks: ["YouVersion offers more than 3,500 Bible versions in some 2,300 languages, with audio, offline reading, highlights, notes, and a very large set of reading plans. It costs nothing. It is a broad app, so it is less suited to close study or to a devotional about your own situation. [Visit YouVersion](https://www.youversion.com/bible-app)."],
    },
    {
      id: "blue-letter-bible",
      heading: "Blue Letter Bible: best free study tools",
      blocks: ["Blue Letter Bible gives you a Hebrew and Greek lexicon, concordances, dictionaries, cross-references, and text and audio commentaries, all free, with more than 30 translations. The screens are dense, and it takes a little while to learn. [Visit Blue Letter Bible](https://www.blueletterbible.org/)."],
    },
    {
      id: "logos",
      heading: "Logos: best for pastors and serious students",
      blocks: ["Logos connects a large library of commentaries, original-language tools, and sermon preparation. Premium is $10.99 a month, Pro is $16.49, and Max is $21.99, each with a 30-day trial. It is more than most people need for daily reading. [Visit Logos](https://www.logos.com/subscriptions)."],
    },
    {
      id: "olive-tree",
      heading: "Olive Tree: best for owning your study books",
      blocks: ["Olive Tree is free and works offline on phones and computers. You can add study Bibles and commentaries one at a time from a store of more than 35,000 books, and read them beside the text. Costs can add up if you like books. [Visit Olive Tree](https://www.olivetree.com)."],
    },
    {
      id: "dwell",
      heading: "Dwell: best for listening",
      blocks: ["Dwell is built around audio, with many narrators, several translations, and original music. You can repeat a passage, which helps with memorizing. It has a 7-day trial and then needs a subscription. [Visit Dwell](https://dwellapp.io/)."],
    },
    {
      id: "hallow",
      heading: "Hallow: best for Catholic prayer",
      blocks: ["Hallow offers audio-guided prayer from the Catholic tradition. The free version includes the daily Rosary, daily Gospel, Mass readings, and Bible in a Year. Hallow Plus opens the rest. [Visit Hallow](https://hallow.com)."],
    },
    {
      id: "lectio-365",
      heading: "Lectio 365: best free guided prayer",
      blocks: ["Lectio 365 comes from the 24-7 Prayer movement. It offers prayer in the morning, at midday, and at night. Mornings follow the word PRAY: pause, rejoice and reflect, ask, yield. Everyone receives the same prayers each day, which makes it good to share. [Visit Lectio 365](https://lectio365.com/)."],
    },
    {
      id: "glorify",
      heading: "Glorify: best for a short daily routine",
      blocks: ["Glorify puts a passage, a devotional, and worship music into about ten minutes, and adds guided meditations and sleep stories. The App Store lists several prices for Glorify Plus, so check the one you are offered. [See Glorify on the App Store](https://apps.apple.com/us/app/id1490587079)."],
    },
    {
      id: "unfold",
      heading: "Unfold: best for a devotional about your own life",
      blocks: ["Unfold asks what you are walking through and writes a series of daily readings around it, using 32 study methods. The reflections are written by AI, and the Bible text is the BSB or KJV. It has no ads. It is newer and smaller than the other apps here, it has only two translations, and it is not on Android. See [how the daily devotional works](/daily-devotional-app)."],
    },
    {
      id: "how-to-choose",
      heading: "How to choose",
      blocks: [
        { list: [
          "If you do not have a Bible app yet, install YouVersion. It is free, and you can add another later.",
          "If you want to know what a word means in Greek, add Blue Letter Bible.",
          "If you keep starting devotionals and dropping them, try one that is guided: Lectio 365 for prayer, or Unfold for readings about your own situation.",
          "If you drive or walk a lot, try Dwell or the audio in YouVersion.",
        ] },
      ],
    },
  ],
  faqs: [
    { question: "What is the best free Bible app?", answer: "YouVersion for reading, and Blue Letter Bible for study. Both are free, and many people use the two together." },
    { question: "What is the best Bible app for daily devotionals?", answer: "It depends on the kind you want. YouVersion has thousands of plans by many authors, Lectio 365 is free guided prayer, Glorify offers a ten-minute routine, and Unfold writes a personal series around what you are going through." },
    { question: "Which Bible app is best for beginners?", answer: "YouVersion is the simplest place to begin, because it is free and has easy-to-read translations and short plans." },
    { question: "Is Unfold the same as Unfold Bible?", answer: "No. Unfold: Personal Bible Study, made by The Creative Co. Marketing Firm LLC, is the app on this website. Other companies publish separate apps with similar names. Ours has App Store ID 6760814444." },
  ],
  related: ["/best-daily-devotional-apps", "/daily-devotional-app", "/bible-journaling-app"],
};

// Checked against each maker's own site or App Store page on the date above.
// Check them again before changing `updated`.
export const BEST_DEVOTIONAL_APPS: Article = {
  path: "/best-daily-devotional-apps",
  name: "Best daily devotional apps",
  title: "The Best Daily Devotional Apps for iPhone in 2026 | Unfold",
  description: "Eight daily devotional apps for iPhone compared by who writes them, what they cost, and who they suit, including free, guided, and personalized options.",
  heading: "The best daily devotional apps for iPhone",
  summary: "For most people, YouVersion is the best free place to find devotionals. Choose Our Daily Bread for a short classic reading, First 5 to study through books of the Bible, Lectio 365 for guided prayer, and Glorify for a ten-minute routine. If you want readings written around your own situation, compare Unfold, Devote, and FaithSpark.",
  published: DATE,
  updated: DATE,
  sections: [
    {
      id: "disclosure",
      heading: "Who wrote this",
      blocks: [
        "We make Unfold, one of the apps on this page, so read our view of it with that in mind. We compared what each maker says on its own website or App Store page in December 2026. We have not tested the other apps side by side or scored them, and no one paid to be included. If something is out of date, write to support@unfoldapp.co.",
      ],
    },
    {
      id: "comparison",
      heading: "Compared at a glance",
      blocks: [
        { table: { caption: "Eight devotional apps for iPhone, U.S. prices, December 2026", columns: ["App", "Best for", "Who writes the devotional", "Price"], rows: [
          ["YouVersion", "The widest choice of plans", "Many authors and ministries", "Free"],
          ["Our Daily Bread", "A short classic reading", "Our Daily Bread Ministries", "Free"],
          ["First 5", "Studying through books of the Bible", "Proverbs 31 Ministries", "Free app"],
          ["Lectio 365", "Guided prayer, three times a day", "The 24-7 Prayer movement", "Free"],
          ["Glorify", "A ten-minute routine with worship music", "Glorify", "Free with paid Plus plan"],
          ["Unfold", "A series built around your life and study methods", "AI, around your answers", "One reading free; Premium is $9.99 a month or $69.99 a year"],
          ["Devote", "Personal plans with a wide choice of translations", "AI, around your answers", "Free version; Plus is $12.99 a month or $69.99 a year"],
          ["FaithSpark", "Personal readings with no paywall on the devotional", "AI, around your answers", "Core devotional free"],
        ] } },
      ],
    },
    {
      id: "same-for-everyone",
      heading: "Devotionals that everyone reads together",
      blocks: [
        "These are written by people, and everyone gets the same page. That makes them easy to share with a spouse, a friend, or a small group.",
        { list: [
          "**YouVersion** has thousands of plans on almost any topic, from a few days to a year. The quality varies by author, so look at who wrote a plan before you start. [Visit YouVersion](https://www.youversion.com/bible-app).",
          "**Our Daily Bread** gives you one devotion a day with a reflection question and a prayer. You can also listen to it. [See Our Daily Bread on the App Store](https://apps.apple.com/us/app/id437496538).",
          "**First 5** offers a short daily teaching that moves through whole books of the Bible, with community groups. [Visit First 5](https://first5.org/).",
          "**Lectio 365** leads you through prayer in the morning, at midday, and at night. It is closer to prayer than to study. [Visit Lectio 365](https://lectio365.com/).",
          "**Glorify** puts a passage, a devotional, and worship music into about ten minutes. [See Glorify on the App Store](https://apps.apple.com/us/app/id1490587079).",
        ] },
      ],
    },
    {
      id: "personalized",
      heading: "Devotionals written around you",
      blocks: [
        "These apps ask what you are going through and use AI to write a reading for it. They suit a season that no printed page seems to fit. AI can be wrong, so check what you read against the Bible itself. Our page on [AI devotional apps](/ai-devotional-app) lists what to look for.",
        { list: [
          "**Unfold** plans a connected series and draws on [32 study methods](/methods), such as SOAP and Lectio Divina. It downloads the BSB and the KJV once, and after that you can read them without an internet connection. It has no ads. It is new, and it runs only on iPhone and iPad. See [how it works](/daily-devotional-app).",
          "**Devote** writes a plan for as many days as you ask, and has an audio Bible in the NIV, ESV, and NKJV. [See Devote on the App Store](https://apps.apple.com/us/app/devote-bible-study/id6738973167).",
          "**FaithSpark** writes one reading a day around your name and situation, and also runs on Android. [Visit FaithSpark](https://faithspark.app/daily-devotional-app).",
        ] },
      ],
    },
    {
      id: "how-to-choose",
      heading: "How to choose one you will keep using",
      blocks: [
        { list: [
          "Decide who you want writing to you: a known author, a ministry, or an app that answers your own situation.",
          "Be honest about time. Five minutes you keep is worth more than thirty you skip.",
          "Try one app for two weeks before adding another.",
          "Check what stays free after the first series or the trial.",
        ] },
        "If the habit is the hard part, read [how to start a daily devotional](/guides/how-to-start-a-daily-devotional).",
      ],
    },
  ],
  faqs: [
    { question: "What is the best free daily devotional app for iPhone?", answer: "YouVersion has the most to choose from. Our Daily Bread and Lectio 365 are also free, and each gives you one clear thing to do each day." },
    { question: "Which devotional app is personalized?", answer: "Unfold, Devote, and FaithSpark all write readings around what you tell them. Unfold builds a connected series with study methods, Devote offers more translations, and FaithSpark keeps its core devotional free." },
    { question: "How long does a daily devotional take?", answer: "Most take five to fifteen minutes. In Unfold you choose how long you like to read." },
  ],
  related: ["/daily-devotional-app", "/ai-devotional-app", "/best-bible-apps"],
};

export const AI_DEVOTIONAL: Article = {
  path: "/ai-devotional-app",
  name: "AI devotional app",
  title: "AI Devotional Apps: How They Work and What to Check | Unfold",
  description: "How AI devotional apps write a reading, where they go wrong, what happens to your words, and seven checks to make before you trust one. By the makers of Unfold.",
  heading: "AI devotional apps, and how to use one wisely",
  summary: "An AI devotional app asks about your life and writes a reading around your answers. It can meet you in a season no printed page covers. It can also be wrong, so choose one that uses a real Bible translation, says plainly that AI wrote the reflection, and tells you where your words go. Unfold is one of these apps, and we make it.",
  published: DATE,
  updated: DATE,
  sections: [
    {
      id: "how-unfold-does-it",
      heading: "How Unfold uses AI",
      blocks: [
        { list: [
          "**The reflections are written by AI.** Unfold uses Anthropic's Claude models, guided by the answers you give and some of what you write in the app. Standalone notes are not used.",
          "**The Bible text is not.** Passages come from the Berean Standard Bible and the King James Version.",
          "**You can ask questions.** A companion answers inside the app, with 5 messages a day on the free version.",
        ] },
        "A pastor does not review each reading before you see it. Read it the way you would read a thoughtful friend's notes, with your Bible open.",
      ],
    },
    {
      id: "limits",
      heading: "What AI gets wrong",
      blocks: [
        { list: [
          "It can misquote a verse from memory, or give the wrong reference.",
          "It can state one side of a question that Christians disagree about as if it were settled.",
          "It can sound certain and caring about something it does not understand.",
          "It does not know you, pray for you, or sit with you. People do.",
        ] },
        "Nick Galang, who made Unfold, talks about what AI gets wrong on the RESHAPED podcast. [Watch the conversation](/watch/should-christians-use-ai).",
        "If you are in danger or thinking about harming yourself, do not turn to an app. Call your local emergency number, or in the United States call or text 988.",
      ],
    },
    {
      id: "checks",
      heading: "Seven checks before you trust one",
      blocks: [
        { steps: [
          { name: "Look up the verse", text: "Read the passage in a Bible you trust, along with the verses around it." },
          { name: "Find the translation", text: "The app should name the Bible translation it uses." },
          { name: "Look for the word AI", text: "It should be easy to find out that AI writes the readings." },
          { name: "Ask it a hard question", text: "Try one that churches answer differently. A careful app says that they do." },
          { name: "Read the privacy policy", text: "Find out who receives what you type, and whether you can delete it." },
          { name: "Check the price after the trial", text: "Note the date it renews." },
          { name: "Tell someone what you are reading", text: "A pastor or friend will notice things that an app will not." },
        ] },
      ],
    },
    {
      id: "privacy",
      heading: "Where your words go in Unfold",
      blocks: [
        "What you write is stored on your device and backed up to our server. The backup is not end-to-end encrypted, so we are technically able to read it. Your answers and some of what you write are also sent to an AI provider, through our server, when Unfold writes your next devotional, when you message the companion, and in some other features. Standalone notes are not sent to an AI model. If you record a voice check-in or a spoken answer, the recording goes to a transcription provider to be turned into text; for spoken life updates, that provider is OpenAI.",
        "You can delete a note, a companion conversation, or a voice check-in. You cannot delete a single journal entry. To clear everything, open Profile and choose Reset app data, which erases the app's data from your device and asks our server to delete its copy. Gift records are handled separately. Deleting a note or conversation hides it from your devices, but its record stays on our server until your data is deleted in full.",
        "We do not sell your data, and there are no ads. The [privacy policy](/privacy) lists what each feature sends and how deletion works.",
      ],
    },
    {
      id: "alternatives",
      heading: "If you would rather not use AI",
      blocks: [
        "That is a good choice too. YouVersion, Our Daily Bread, and Lectio 365 are free and written by people. Our list of the [best daily devotional apps](/best-daily-devotional-apps) covers them, and our [study guides](/guides) need nothing but a Bible and a pen.",
      ],
    },
  ],
  faqs: [
    { question: "Is it wrong to use AI for a devotional?", answer: "Christians hold different views. Many treat it as a study aid, like a commentary that can be mistaken, and keep Scripture, prayer, and church at the center. If it bothers your conscience, choose a devotional written by a person." },
    { question: "Can AI replace a pastor or a church?", answer: "No. It cannot know you, pray for you, or be present with you. Unfold is meant to sit beside your church life." },
    { question: "Does Unfold's AI write the Bible verses?", answer: "No. The Bible text comes from the Berean Standard Bible and the King James Version. AI writes the reflection around it." },
  ],
  related: ["/daily-devotional-app", "/best-daily-devotional-apps", "/guides/how-to-start-a-daily-devotional"],
};

export const PAGES: Article[] = [DAILY_DEVOTIONAL, JOURNALING, BEST_BIBLE_APPS, BEST_DEVOTIONAL_APPS, AI_DEVOTIONAL];
