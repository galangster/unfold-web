import type { Article } from "./types";

const DATE = "2026-12-24";

export const GUIDES: Article[] = [
  {
    path: "/guides/how-to-start-a-daily-devotional",
    name: "Starting a daily devotional",
    title: "How to Start a Daily Devotional (and Keep Going) | Unfold",
    description: "A simple way to begin a daily devotional: one short passage, one question, and one prayer, with a seven-day plan and what to do when you miss a day.",
    heading: "How to start a daily devotional",
    summary: "Pick one time of day, read one short passage, ask one question about it, and answer God in a sentence or two of prayer. Ten minutes is enough. Start with seven days in one book, so you never have to decide what to read next.",
    published: DATE,
    updated: "2026-12-25",
    sections: [
      {
        id: "ten-minutes",
        heading: "A ten-minute devotional, step by step",
        blocks: [
          { steps: [
            { name: "Settle (1 minute)", text: "Put the phone on Do Not Disturb and sit down. Ask God to help you listen. A plain sentence will do." },
            { name: "Read (3 minutes)", text: "Read five to fifteen verses, slowly, twice. The second reading is where most people start to notice things." },
            { name: "Notice (3 minutes)", text: "Ask one question: what does this passage show me about God? If something puzzles you, write the puzzle down instead of skipping it." },
            { name: "Respond (3 minutes)", text: "Pray about what you noticed. Then name one thing it changes about today, such as a conversation, a worry, or a decision." },
          ] },
        ],
      },
      {
        id: "what-to-read",
        heading: "What to read in your first week",
        blocks: [
          "Philippians is a good first book. It is four chapters long, it is written to a church Paul loved, and most passages make sense without much background. This plan splits it over seven days.",
          { table: { caption: "A seven-day plan through Philippians", columns: ["Day", "Passage", "One question to carry"], rows: [
            ["1", "Philippians 1:1–11", "Who am I thankful for today?"],
            ["2", "Philippians 1:12–30", "Where has a setback opened a door?"],
            ["3", "Philippians 2:1–11", "What would humility look like at home?"],
            ["4", "Philippians 2:12–30", "What do I complain about most?"],
            ["5", "Philippians 3:1–11", "What do I count on besides Christ?"],
            ["6", "Philippians 3:12–21", "What do I need to stop looking back at?"],
            ["7", "Philippians 4:1–23", "What can I turn from a worry into a request?"],
          ] } },
          "After that, try the Gospel of Mark, or one psalm a day.",
        ],
      },
      {
        id: "missing-days",
        heading: "What to do when you miss a day",
        blocks: [
          "Read the next passage. Do not go back and do two. A backlog is what ends most reading plans, because the guilt grows faster than the reading does.",
          { quote: "They are new every morning; great is Your faithfulness!", reference: "Lamentations 3:23, BSB" },
          "It helps to tie the reading to something you already do: the first coffee, the train, the ten minutes after the kids are in bed. If mornings never work, stop trying to make them work and pick a different time.",
        ],
      },
      {
        id: "different-approach",
        heading: "When it starts to feel dry",
        blocks: [
          "Change the method before you change the habit. If you have been studying, try [Lectio Divina](/guides/lectio-divina), which is slower and closer to prayer. If your mind wanders, try [SOAP](/guides/soap-bible-study), which keeps a pen in your hand. If you aren't sure whether you need a devotional or a study, [see both on the same passage](/guides/bible-study-vs-devotional).",
        ],
      },
      {
        id: "with-unfold",
        heading: "Doing this in Unfold",
        blocks: [
          "Unfold asks what you are walking through, then writes a series of daily readings around it. Each day brings a Bible passage, a reflection, and questions to answer. Your first reading is free, and a full series is part of Premium. See [how the daily devotional works](/daily-devotional-app).",
        ],
      },
    ],
    faqs: [
      { question: "How long should a daily devotional take?", answer: "Ten minutes is plenty to begin with. A short reading you do most days will teach you more than an hour you manage twice a month." },
      { question: "What is the best time of day for a devotional?", answer: "The time you will actually keep. Many people choose the morning because fewer things interrupt it, but lunch or bedtime works just as well." },
      { question: "Where should a beginner start reading the Bible?", answer: "Start with the Gospel of Mark or the letter to the Philippians. Both are short and easy to follow. Genesis is also readable, but many people who start there stall in Leviticus." },
    ],
    related: ["/guides/bible-study-vs-devotional", "/guides/soap-bible-study", "/guides/lectio-divina", "/daily-devotional-app"],
  },
  {
    path: "/guides/bible-study-vs-devotional",
    name: "Bible study vs. devotional",
    title: "Bible Study vs. Devotional: What's the Difference? | Unfold",
    description: "A devotional turns a passage into prayer and a response today. Bible study asks what it means first. Compare both on James 1:19-27, and see which one to do.",
    heading: "Bible study vs. a devotional: what’s the difference?",
    summary: "A devotional helps you turn a passage of Scripture into prayer, reflection, and a faithful response today. Bible study asks you to slow down and find out what the passage says and means in its context before you apply it. They are not rivals. They can be two parts of one time with God.",
    published: "2026-12-25",
    updated: "2026-12-25",
    sections: [
      {
        id: "which-one",
        heading: "Which one should I do?",
        blocks: [
          "If you have five minutes, start with a short passage and a prayer. If you want to know what a verse means, or you are getting ready to teach it, set aside time to study the whole passage. Neither one replaces reading the Bible itself.",
          { table: { caption: "A devotional and a Bible study side by side", columns: ["", "Devotional", "Bible study"], rows: [
            ["What you do", "Read, notice, reflect, pray", "Observe, interpret, check the context, apply"],
            ["Main question", "How can I respond to God today?", "What is the author saying, and how should I respond?"],
            ["What you need", "A Bible and a notebook", "A Bible, a notebook, related passages, and a commentary you trust"],
            ["What you end with", "One prayer, or one clear next step", "A better understanding that shapes how you pray and act"],
          ] } },
        ],
      },
      {
        id: "example",
        heading: "One passage, two ways",
        blocks: [
          "Open your own Bible to James 1:19–27. James tells his readers to listen readily, to hold back their words and their anger, and to put what they hear from God into practice.",
          { quote: "Be doers of the word, and not hearers only. Otherwise, you are deceiving yourselves.", reference: "James 1:22, BSB" },
        ],
      },
      {
        id: "five-minute-devotional",
        heading: "A five-minute devotional on James 1:19–27",
        blocks: [
          { steps: [
            { name: "Read", text: "Read verses 19–27 slowly." },
            { name: "Notice", text: "More than once, James warns against hearing without doing." },
            { name: "Reflect", text: "Is someone you love trying to tell you something difficult? Before you offer advice today, give them room to say all of it." },
            { name: "Pray", text: "Ask God for humility, and for the patience to act on what you hear." },
          ] },
        ],
      },
      {
        id: "twenty-minute-study",
        heading: "A twenty-minute study of the same verses",
        blocks: [
          { steps: [
            { name: "Observe", text: "Read all of chapter 1, then come back to verses 19–27. Mark each instruction James gives, and each reason. Notice the person who looks in a mirror and then forgets what they saw." },
            { name: "Interpret", text: "James uses the mirror to picture hearing without doing. Verses 21–25 are about receiving God's word and doing it, so ask whether \"quick to listen\" in verse 19 is only about other people. Then ask why verses 26–27 put the way we speak next to the care of orphans and widows." },
            { name: "Check", text: "Now open a commentary or your study notes, and see where they agree with you and where they don't." },
            { name: "Apply", text: "The passage asks for more than being a good listener. It describes people who humbly accept God's word and then do what it says: in how they speak, in how they care for others, and in keeping themselves from what is wrong in the world. You might listen before you speak today, and then do one practical thing for someone who is going through hardship." },
          ] },
          "Both can end in prayer. The study also helps you see why your response fits the passage.",
        ],
      },
      {
        id: "rhythm",
        heading: "A simple rhythm for both",
        blocks: [
          "Try a short devotional on ordinary days, and one longer study when you have room. For the study, go back to a passage that raised a question that week, so you don't need a new topic. Write down three things:",
          { list: [
            "What the text says.",
            "What you still don't understand.",
            "One response that follows from it.",
          ] },
          "Take the hard questions to a pastor or a mature Christian you trust. You don't have to settle everything alone.",
          "For the short days, see [how to start a daily devotional](/guides/how-to-start-a-daily-devotional). For the longer one, use the [inductive method](/guides/inductive-bible-study). [SOAP](/guides/soap-bible-study) sits between the two: it takes about fifteen minutes and ends in prayer.",
        ],
      },
      {
        id: "apps-and-study-bibles",
        heading: "What if I use a devotional app or a study Bible?",
        blocks: [
          "A devotional can help you get started, whether a person or an AI wrote it. It is not Scripture, and it can be wrong. Read the passage it names, and the verses around it, for yourself. Then test what it says against the text.",
          "A study Bible or a commentary helps with language, history, and difficult passages. Read the text first, and the notes after.",
          "Unfold's readings are written by AI. The Bible reader and one introductory reading are free, and a full personalized series is part of Premium. You can read three [sample devotionals](/sample-devotionals) without the app, and every one of our [guides](/guides) works with a paper Bible and a notebook.",
        ],
      },
    ],
    faqs: [
      { question: "Do devotionals count as Bible study?", answer: "They can, if they take the meaning and the context of the passage seriously. Many devotionals only comment on a verse or two, so don't expect one to explain a whole book of the Bible." },
      { question: "Does Bible study have to be long?", answer: "No. Ten careful minutes on one paragraph is real study." },
      { question: "Do I need both every day?", answer: "No. Many weeks will be short devotionals with one longer study, and that is a good week." },
    ],
    related: ["/guides/how-to-start-a-daily-devotional", "/guides/inductive-bible-study", "/guides/soap-bible-study", "/sample-devotionals"],
  },
  {
    path: "/guides/soap-bible-study",
    name: "SOAP Bible study",
    title: "SOAP Bible Study: What It Means, With a Worked Example | Unfold",
    description: "SOAP stands for Scripture, Observation, Application, Prayer. Learn each step, follow a complete example on Philippians 4:6-7, and avoid the common mistakes.",
    heading: "The SOAP Bible study method",
    summary: "SOAP stands for Scripture, Observation, Application, and Prayer. You write out a verse, note what it says, decide what it asks of you today, and turn that into a prayer. It takes about fifteen minutes and needs only a Bible and something to write in.",
    published: DATE,
    updated: DATE,
    sections: [
      {
        id: "steps",
        heading: "The four steps",
        blocks: [
          { steps: [
            { name: "Scripture", text: "Read a short passage. Write out the verse or two that stand out, by hand if you can. Copying slows you down enough to see the words." },
            { name: "Observation", text: "Write what the text says. Who is speaking, and to whom? Which words repeat? What is promised, and what is commanded? Keep yourself out of it for now." },
            { name: "Application", text: "Write what this means for you, today, in one specific sentence. Include a person, a place, or a time." },
            { name: "Prayer", text: "Write a short prayer that asks for help with the application, or thanks God for what you observed." },
          ] },
        ],
      },
      {
        id: "example",
        heading: "A worked example: Philippians 4:6–7",
        blocks: [
          { quote: "Be anxious for nothing, but in everything, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.", reference: "Philippians 4:6–7, BSB" },
          "**Observation.** Paul sets \"nothing\" against \"everything\". He gives an alternative to worry, which is asking. Thanksgiving comes with the request, before any answer. The promise is peace that guards, and he does not promise that the request will be granted. The line just before this one says that the Lord is near.",
          "**Application.** I have been going over Thursday's appointment every night. Tonight, when I start again, I will say the request out loud once, and name one thing from this week I am thankful for.",
          "**Prayer.** Lord, You are near. I am asking You for good news on Thursday, and for steadiness if it is not good. Thank You for the friend who offered to drive me. Guard my mind tonight. Amen.",
        ],
      },
      {
        id: "worksheet",
        heading: "A free worksheet to print",
        blocks: [
          "One page to fill in, and one with the finished example above. [Download the SOAP Bible study worksheet](/worksheets/soap-bible-study.pdf) (PDF, US Letter). Copy it for your group if you like, or see our [resources for churches](/churches).",
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes",
        blocks: [
          { list: [
            "Jumping to application. If your observation has the word \"I\" in it, go back to the text.",
            "Choosing too much. One paragraph is better than a chapter.",
            "Applying it to everyone. \"We should all worry less\" is hard to act on. \"I will call my sister on Saturday\" is not.",
            "Skipping context. Read the verses before and after yours, so that a promise made to someone in particular is not mistaken for a general one.",
          ] },
        ],
      },
      {
        id: "passages",
        heading: "Good passages to try first",
        blocks: [
          { list: ["Psalm 23", "Matthew 11:28–30", "Romans 12:1–2", "Colossians 3:12–14", "James 1:2–5"] },
          "SOAP suits letters and psalms best. For a story, the questions in the [inductive method](/guides/inductive-bible-study) give you more to work with.",
        ],
      },
    ],
    faqs: [
      { question: "What does SOAP stand for in Bible study?", answer: "Scripture, Observation, Application, and Prayer. Some groups use the P for Praise, or add a K for Kingdom, but the first version is the most common." },
      { question: "How long does a SOAP study take?", answer: "About fifteen minutes for a short passage. If you only have five, write out one verse and one sentence for each of the other steps." },
      { question: "Is there an app for SOAP Bible study?", answer: "Unfold includes SOAP as one of its 32 study methods, and uses it for a day's reading when the passage suits it. It runs on iPhone and iPad. A paper notebook works perfectly well too." },
    ],
    related: ["/guides/inductive-bible-study", "/guides/verse-mapping", "/bible-journaling-app"],
  },
  {
    path: "/guides/lectio-divina",
    name: "Lectio Divina",
    title: "Lectio Divina: A Simple Guide With an Example | Unfold",
    description: "Lectio Divina is a slow, prayerful way to read Scripture in four movements: read, meditate, pray, contemplate. Follow a guided example using Psalm 62.",
    heading: "How to practice Lectio Divina",
    summary: "Lectio Divina, Latin for \"divine reading\", is a slow way of praying with a short Bible passage. You read it, stay with one phrase, answer God about it, and then rest in silence. It aims at listening to God rather than gathering information.",
    published: DATE,
    updated: DATE,
    sections: [
      {
        id: "movements",
        heading: "The four movements",
        blocks: [
          { steps: [
            { name: "Read (lectio)", text: "Read the passage slowly, out loud if you can. Listen for a word or phrase that holds your attention." },
            { name: "Meditate (meditatio)", text: "Read it again. Repeat the phrase and let it meet whatever is on your mind today. Ask why this phrase, and why now." },
            { name: "Pray (oratio)", text: "Read it a third time. Tell God what the phrase brings up, whether that is thanks, grief, a request, or an argument." },
            { name: "Contemplate (contemplatio)", text: "Stop talking. Sit quietly for a few minutes. When your mind wanders, come back to the phrase." },
          ] },
          "The practice goes back to early monastic life. A twelfth-century Carthusian monk, Guigo II, described these four movements as the rungs of a ladder.",
        ],
      },
      {
        id: "example",
        heading: "An example with Psalm 62:1–2",
        blocks: [
          { quote: "In God alone my soul finds rest; my salvation comes from Him. He alone is my rock and my salvation. He is my fortress; I will never be shaken.", reference: "Psalm 62:1–2, BSB" },
          "**Read.** On a first slow reading, the word \"alone\" may stand out. It appears twice.",
          "**Meditate.** Where else do I look for rest? The phone in bed. A quiet inbox. Being told that I did well. None of these is wicked, and none of them holds for long.",
          "**Pray.** \"God, I am tired, and I have been trying to rest in things that wear out. I would like to rest in You. I do not really know how.\"",
          "**Contemplate.** Three minutes of quiet, with \"in God alone\" to return to.",
        ],
      },
      {
        id: "tips",
        heading: "Tips for a first attempt",
        blocks: [
          { list: [
            "Use four to eight verses. More than that turns back into ordinary reading.",
            "Set a gentle timer for the silence, so you are not checking the clock.",
            "Do not judge the session by how you felt. Some days nothing seems to happen.",
            "Pair it with study on other days. Knowing what a passage meant to its first readers protects you from making it say anything you like.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Is Lectio Divina only for Catholics?", answer: "No. It grew up in monasteries and is still central to Benedictine life, but Christians in many Protestant churches use it too. All it needs is a Bible passage and some quiet." },
      { question: "How long should Lectio Divina take?", answer: "Fifteen to twenty minutes is common. Five minutes with two verses is a fair way to start." },
      { question: "Which passages work best for Lectio Divina?", answer: "Psalms, short Gospel scenes, and the words of Jesus work well. Psalm 23, Psalm 62, Matthew 11:28–30, and Mark 4:35–41 are good first choices." },
    ],
    related: ["/guides/breath-prayer", "/guides/praying-the-psalms", "/methods"],
  },
  {
    path: "/guides/inductive-bible-study",
    name: "Inductive Bible study",
    title: "Inductive Bible Study: Observe, Interpret, Apply | Unfold",
    description: "Learn the inductive Bible study method with questions for each stage and a full example from Mark 4:35-41, where Jesus calms the storm.",
    heading: "How to do an inductive Bible study",
    summary: "Inductive Bible study starts with the text and works toward a conclusion. You observe what the passage says, interpret what it meant to its first readers, and then apply it to your life, in that order. Most of the time goes to observation.",
    published: DATE,
    updated: "2026-12-25",
    sections: [
      {
        id: "stages",
        heading: "The three stages, with questions to ask",
        blocks: [
          { steps: [
            { name: "Observation: what does it say?", text: "Who is there? Where and when does it happen? What repeats? What surprises you? Look for \"but\", \"therefore\", and \"so that\". Make a list of at least ten things before moving on." },
            { name: "Interpretation: what did it mean?", text: "Why did the author include this? What would the first readers have heard? How do the verses around it, and the rest of the book, shape the meaning?" },
            { name: "Application: what does it ask of me?", text: "What does this show about God that I find hard to believe? What would change this week if I did believe it?" },
          ] },
        ],
      },
      {
        id: "example",
        heading: "A worked example: Mark 4:35–41",
        blocks: [
          { quote: "But Jesus was in the stern, sleeping on the cushion. So they woke Him and said, “Teacher, don’t You care that we are perishing?”", reference: "Mark 4:38, BSB" },
          "**Observations.** It was Jesus who suggested the crossing. It was evening. Other boats were there. The boat was being swamped. Jesus was asleep on a cushion, an oddly specific detail. The disciples' question is about whether He cares, and not whether He can help. He speaks to the wind first and to them second. The disciples are overwhelmed with fear after the storm has stopped. The scene ends on a question.",
          "**Interpretation.** Several of these men fished this lake for a living, so their fear was well informed. In the Psalms, it is God who stills the sea (Psalm 107:29). The disciples' last question, about who this is that even wind and sea obey, invites the reader to answer it. Mark is telling us who Jesus is.",
          "**Application.** Following Jesus took the disciples into the storm. If I read trouble as proof that I took a wrong turn, this passage corrects me. The question I need to bring Him is the honest one that they asked: do You care?",
        ],
      },
      {
        id: "tools",
        heading: "What you need",
        blocks: [
          { list: [
            "A Bible without study notes for the first stage, so that you see the text before you see someone's view of it.",
            "Paper and two or three colored pens to mark repeated words, people, and contrasts.",
            "A commentary at the end of the interpretation stage, to check your work. The free [Blue Letter Bible](https://www.blueletterbible.org/) has several.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "What are the three steps of inductive Bible study?", answer: "Observation, interpretation, and application. They are sometimes shortened to OIA." },
      { question: "What is the difference between inductive and deductive Bible study?", answer: "Inductive study begins with a passage and draws a conclusion from it. Deductive study begins with a statement, such as a doctrine, and looks for passages that support or test it." },
      { question: "How is it different from SOAP?", answer: "SOAP is a short daily journaling format that ends in prayer. Inductive study spends much longer on observation and adds a separate interpretation stage." },
    ],
    related: ["/guides/bible-study-vs-devotional", "/guides/soap-bible-study", "/guides/verse-mapping", "/methods"],
  },
  {
    path: "/guides/verse-mapping",
    name: "Verse mapping",
    title: "Verse Mapping: How to Map a Bible Verse, Step by Step | Unfold",
    description: "Verse mapping takes one verse apart, word by word and link by link. See the five steps and a finished map of Romans 12:2.",
    heading: "How to do verse mapping",
    summary: "Verse mapping is a close study of one verse on one page. You write the verse in the middle, mark its key words, look up what they mean, add related passages, and finish with one sentence that says what the verse is telling you.",
    published: DATE,
    updated: DATE,
    sections: [
      {
        id: "steps",
        heading: "The five steps",
        blocks: [
          { steps: [
            { name: "Write the verse", text: "Copy it into the middle of a blank page and leave space around it. Note who wrote it and to whom." },
            { name: "Compare translations", text: "Read it in two or three versions. Mark any place where they choose different words. Those are the places worth looking up." },
            { name: "Look up key words", text: "Choose two or three words. A free tool such as Blue Letter Bible shows the Hebrew or Greek word and where else it appears." },
            { name: "Add cross-references", text: "Write down two or three passages that use the same idea, and a few words on what each adds." },
            { name: "Say it in one sentence", text: "Finish with your own summary, and one thing to do about it." },
          ] },
        ],
      },
      {
        id: "example",
        heading: "A finished map: Romans 12:2",
        blocks: [
          { quote: "Do not be conformed to this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what is the good, pleasing, and perfect will of God.", reference: "Romans 12:2, BSB" },
          { table: { caption: "Notes on Romans 12:2", columns: ["Part of the map", "What goes there"], rows: [
            ["Context", "Paul, writing to Christians in Rome. The chapter opens with \"therefore\", so it rests on the eleven chapters about God's mercy before it."],
            ["\"Transformed\"", "Greek metamorphoō, the source of our word metamorphosis. The Gospels use it for the transfiguration of Jesus (Mark 9:2)."],
            ["Grammar", "\"Be transformed\" is passive. It is something done to us, which we can welcome or resist."],
            ["Cross-reference", "2 Corinthians 3:18 uses the same word for being changed into the Lord's likeness."],
            ["Cross-reference", "Ephesians 4:23 also speaks of the mind being renewed."],
            ["In one sentence", "God changes how I think, and that is how I learn to recognize what He wants."],
          ] } },
        ],
      },
      {
        id: "care",
        heading: "One caution about word studies",
        blocks: [
          "A word does not carry every one of its meanings each time it is used. \"Metamorphosis\" helps us picture the verse, but the sentence decides what Paul meant. When a definition you found seems to change the plain sense of the passage, trust the passage.",
        ],
      },
    ],
    faqs: [
      { question: "Do I need to know Greek or Hebrew for verse mapping?", answer: "No. Free tools link each English word to the original and give a short definition. Comparing a few good translations will take you most of the way." },
      { question: "Which verses are good for verse mapping?", answer: "Choose a verse with weight in each phrase. Romans 12:2, Psalm 46:10, Philippians 4:6, and Lamentations 3:22–23 are good ones." },
      { question: "How long does it take to map a verse?", answer: "Allow twenty to thirty minutes for one verse. It also spreads well across a week, with one step each day." },
    ],
    related: ["/guides/inductive-bible-study", "/guides/soap-bible-study", "/bible-journaling-app"],
  },
  {
    path: "/guides/praying-the-psalms",
    name: "Praying the Psalms",
    title: "How to Pray the Psalms, Even When You Have No Words | Unfold",
    description: "Turn a psalm into your own prayer. A simple method, a worked example from Psalm 13, and a list of psalms for anxiety, grief, guilt, and thanks.",
    heading: "How to pray the Psalms",
    summary: "Read a psalm one line at a time, and after each line talk to God about whatever it brings up. The psalm gives you the next subject, so you are never stuck for words. If a line does not fit, move on to the next one.",
    published: DATE,
    updated: DATE,
    sections: [
      {
        id: "method",
        heading: "A simple method",
        blocks: [
          { steps: [
            { name: "Choose a psalm that matches today", text: "Use the list below, or take the psalm that matches the day of the month." },
            { name: "Read it through once", text: "Notice where the mood changes. Many psalms turn partway through." },
            { name: "Pray it line by line", text: "Read a line, then say it again in your own words, with your own names and details in it." },
            { name: "End where the psalm ends", text: "If it ends in praise and you are not there yet, tell God that. Psalm 88 ends in darkness, and it is still in the Bible." },
          ] },
        ],
      },
      {
        id: "example",
        heading: "An example from Psalm 13",
        blocks: [
          { quote: "How long, O LORD? Will You forget me forever? How long will You hide Your face from me?", reference: "Psalm 13:1, BSB" },
          "\"God, it has been eleven months of looking for work. I feel forgotten. I pray, and it is quiet.\"",
          { quote: "Consider me and respond, O LORD my God. Give light to my eyes.", reference: "From Psalm 13:3, BSB" },
          "\"Look at me. Answer me. I am running out of energy to keep trying, so give me enough for this week.\"",
          { quote: "But I have trusted in Your loving devotion; my heart will rejoice in Your salvation.", reference: "Psalm 13:5, BSB" },
          "\"I have trusted You before, and You did carry us through that winter. I am not rejoicing yet. I am willing to.\"",
        ],
      },
      {
        id: "which-psalm",
        heading: "Which psalm to pray",
        blocks: [
          { table: { caption: "Psalms for different days", columns: ["When you are", "Try"], rows: [
            ["Anxious", "Psalms 27, 46, 56, 121"],
            ["Grieving", "Psalms 6, 13, 34, 42"],
            ["Guilty", "Psalms 32, 51, 130"],
            ["Unable to sleep", "Psalms 4, 63, 77"],
            ["Angry about injustice", "Psalms 10, 37, 73, 94"],
            ["Thankful", "Psalms 30, 100, 103, 116"],
            ["Far from God", "Psalms 22, 42, 88"],
          ] } },
        ],
      },
    ],
    faqs: [
      { question: "Is it all right to pray the angry psalms?", answer: "Yes. They bring anger to God instead of acting on it, and they leave judgment with Him. Pray them honestly, and remember that Jesus also told us to pray for our enemies." },
      { question: "Can I pray through all 150 psalms in a month?", answer: "Yes. Reading five a day takes you through all 150 in thirty days. A common pattern on the first of the month is Psalms 1, 31, 61, 91, and 121, adding one to each number every day." },
      { question: "Did Jesus pray the Psalms?", answer: "Yes. On the cross He quoted Psalm 22:1 and Psalm 31:5, as Matthew 27:46 and Luke 23:46 record." },
    ],
    related: ["/guides/lectio-divina", "/guides/breath-prayer", "/bible-journaling-app"],
  },
  {
    path: "/guides/breath-prayer",
    name: "Breath prayer",
    title: "Breath Prayer: How It Works, With 8 Scripture Examples | Unfold",
    description: "A breath prayer is one short line of Scripture prayed in time with your breathing. Learn how to do it, with eight examples you can use today.",
    heading: "How to pray a breath prayer",
    summary: "A breath prayer is one short line, prayed in time with your breathing: the first half as you breathe in, the second half as you breathe out. It takes about a minute and can be prayed anywhere, including a waiting room or a dark bedroom.",
    published: DATE,
    updated: DATE,
    sections: [
      {
        id: "steps",
        heading: "How to do it",
        blocks: [
          { steps: [
            { name: "Choose one line", text: "Take it from Scripture and keep it to about ten words." },
            { name: "Split it in two", text: "Turn it into words you can say to God. The first half usually names Him, and the second asks or answers." },
            { name: "Breathe normally", text: "Pray the first half on the breath in, and the second on the breath out. Do not hold your breath or force it." },
            { name: "Repeat for a minute or two", text: "When your mind drifts, start again at the next breath." },
          ] },
        ],
      },
      {
        id: "examples",
        heading: "Eight breath prayers from Scripture",
        blocks: [
          "These are adapted from the verses named, and are not direct quotations.",
          { table: { caption: "Breath prayers and the verses behind them", columns: ["Breathe in", "Breathe out", "From"], rows: [
            ["Lord, You are my shepherd", "I have what I need", "Psalm 23:1"],
            ["Be still, my soul", "You are God", "Psalm 46:10"],
            ["My soul finds rest", "in You alone", "Psalm 62:1"],
            ["Your mercies are new", "this morning", "Lamentations 3:22–23"],
            ["I am weary, Jesus", "give me rest", "Matthew 11:28"],
            ["I bring You this worry", "guard my heart", "Philippians 4:6–7"],
            ["Teach me Your way", "give me an undivided heart", "Psalm 86:11"],
            ["Lord Jesus Christ, Son of God", "have mercy on me", "Luke 18:38"],
          ] } },
          "The last one is a form of the Jesus Prayer, which Eastern Christians have prayed for many centuries.",
        ],
      },
      {
        id: "when",
        heading: "When it helps",
        blocks: [
          { list: ["Before a hard conversation", "While feeding a baby at night", "In traffic, with your eyes open", "When you are too tired or upset for longer prayers"] },
          "Breath prayer can steady you in an anxious moment. It is not a treatment for anxiety or panic attacks. If those are part of your life, please talk to a doctor or counselor as well.",
        ],
      },
    ],
    faqs: [
      { question: "Is breath prayer biblical?", answer: "The Bible does not describe the technique, but it does tell us to meditate on Scripture and to pray continually (Psalm 1:2 and 1 Thessalonians 5:17). Breath prayer is one simple way to do both." },
      { question: "Is breath prayer the same as meditation?", answer: "It is a form of Christian meditation. Breathing sets the pace, but attention rests on God and on words from Scripture." },
      { question: "How often should I do it?", answer: "As often as it helps. Many people keep one line for a whole week, so that it comes to mind without effort." },
    ],
    related: ["/guides/lectio-divina", "/guides/praying-the-psalms", "/guides/how-to-start-a-daily-devotional"],
  },
  {
    path: "/guides/swedish-bible-study-method",
    name: "The Swedish method",
    title: "The Swedish Bible Study Method: 3 Symbols, 20 Minutes | Unfold",
    description: "Read a passage and mark three things: a light bulb, a question mark, and an arrow. See how the Swedish method works alone or in a group, with an example.",
    heading: "The Swedish Bible study method",
    summary: "Read a short passage and look for three things. Mark a light bulb beside something that shines, a question mark beside something you do not understand, and an arrow beside something to put into practice. It needs no preparation, so it works well for groups and beginners.",
    published: DATE,
    updated: DATE,
    sections: [
      {
        id: "symbols",
        heading: "The three symbols",
        blocks: [
          { table: { caption: "What each symbol means", columns: ["Symbol", "Ask yourself"], rows: [
            ["Light bulb", "What stands out? What helps me see God, or people, more clearly?"],
            ["Question mark", "What is hard to understand? What would I ask the author?"],
            ["Arrow", "What should I do, believe, or stop doing because of this?"],
          ] } },
        ],
      },
      {
        id: "group",
        heading: "Running it with a group",
        blocks: [
          { steps: [
            { name: "Read aloud", text: "One person prays, and another reads ten to fifteen verses out loud." },
            { name: "Work alone for ten minutes", text: "Everyone rereads quietly and writes at least one note for each symbol." },
            { name: "Share in rounds", text: "Go around once for each symbol. Hear everyone's light bulbs before you start on questions." },
            { name: "Answer from the passage", text: "Try to answer the question marks from the text itself. Write down what is left, and ask someone later." },
            { name: "Pray the arrows", text: "Pray for one another about what each person wants to put into practice." },
          ] },
        ],
      },
      {
        id: "example",
        heading: "An example: James 1:2–5",
        blocks: [
          { quote: "Now if any of you lacks wisdom, he should ask God, who gives generously to all without finding fault, and it will be given to him.", reference: "James 1:5, BSB" },
          { list: [
            "**Light bulb:** God gives \"without finding fault\". I can ask even when the mess is my own doing.",
            "**Question mark:** How can a trial be \"pure joy\"? Verse 3 seems to answer: because of what it produces.",
            "**Arrow:** Ask for wisdom about the move before asking three more friends.",
          ] },
        ],
      },
    ],
    faqs: [
      { question: "Why is it called the Swedish method?", answer: "Ada Lum, who worked with the student movement IFES, is usually credited with naming it after a Swedish student group where she saw it used." },
      { question: "Is the Swedish method good for beginners?", answer: "Yes. Nobody needs to know the right answer, and \"I do not understand this\" counts as taking part." },
      { question: "How long does it take?", answer: "About twenty minutes alone, or forty-five to sixty minutes with a group of six." },
    ],
    related: ["/guides/soap-bible-study", "/guides/inductive-bible-study", "/methods"],
  },
];
