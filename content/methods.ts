// The 32 methods the app can choose from, in the order the methods page walks
// through them. The app's own registry names them more formally; the words here
// are the website's, and say only what the readings do.
export type Method = {
  /** Also the name of its working screen, in components/methods/screens. */
  id: string;
  name: string;
  /** What the method is. */
  description: string;
  /** What you do on its page in the app. */
  doing: string;
};

export type MethodGroup = { id: string; title: string; intro: string; methods: Method[] };

export const METHOD_GROUPS: MethodGroup[] = [
  {
    id: "slow-down",
    title: "Slow down",
    intro: "For days when one line is enough.",
    methods: [
      { id: "lectio", name: "Lectio divina", description: "An old way of praying with Scripture. You read a short passage slowly, notice the words that stay with you, pray them, then rest.", doing: "Touch the words that stay with you, and everything else goes quiet. Hold to rest." },
      { id: "breath_prayer", name: "Breath prayer", description: "A verse short enough to fit one breath. You pray the first half as you breathe in and the second half as you breathe out.", doing: "Breathe with the light. It opens on the first half and closes on the second." },
      { id: "memorization", name: "Meditation and memorization", description: "Learning a verse by heart, a little at a time, so it stays with you through the day.", doing: "Say the verse, then tap. A few words leave each time. Hold a line to peek." },
      { id: "praying_psalms", name: "Praying the Psalms", description: "Using a psalm as your own prayer. The writer’s trouble becomes a place to put yours.", doing: "Tap David’s trouble and name what is around you." },
      { id: "lament", name: "Lament", description: "Bringing grief or anger to God in honest words, the way many of the psalms do.", doing: "Swipe down into the psalm, one honest line at a time. You can stop anywhere." },
      { id: "examen", name: "Examen", description: "Looking back over your day with God, and noticing what was good and what was hard.", doing: "Drag the sun back through your day and leave a light where something happened." },
      { id: "poetry", name: "Poetry and Psalms", description: "Reading Hebrew poetry line by line. Its lines come in pairs, and the second often answers the first.", doing: "Slide the morning across the night to see each line answered." },
    ],
  },
  {
    id: "step-inside",
    title: "Step inside",
    intro: "For reading a scene as if you were there.",
    methods: [
      { id: "ignatian", name: "Ignatian contemplation", description: "Praying with your imagination. You picture yourself inside a Gospel scene and notice what you see and hear.", doing: "Move a lamp around the boat and find who is there. Each thing says whether it is in the text or imagined." },
      { id: "storytelling", name: "Storytelling", description: "Hearing a Bible story told again, slowly, with the sights and sounds the text leaves out.", doing: "Sit by the fire and tap for the next line." },
      { id: "narrative", name: "Narrative study", description: "Following how a story is built: where the trouble starts, where it is tightest and where it turns.", doing: "Pull the string down and feel it tighten. Let go at the turn." },
      { id: "character", name: "Character study", description: "Following one person’s life through the Bible, with the failures left in.", doing: "Swipe along Peter’s life, through the highs and the lows." },
      { id: "parable", name: "Parable study", description: "Finding the one point of a story Jesus told, and why it surprised the people who first heard it.", doing: "Pay the workers, the last ones hired first." },
      { id: "historical", name: "Historical and cultural study", description: "Learning how people lived back then, so the passage makes sense.", doing: "Lift the roof off a village house and tap the lights." },
    ],
  },
  {
    id: "look-closer",
    title: "Look closer",
    intro: "For seeing what is really on the page.",
    methods: [
      { id: "expository", name: "Expository study", description: "Going through a passage line by line, and asking what each line says and means.", doing: "Roll the scroll. You read one line, then what it means." },
      { id: "inductive", name: "Inductive study", description: "Finding it for yourself in three steps: what it says, what it means and what to do about it.", doing: "Find the word that keeps coming back. A vine grows with each one." },
      { id: "word_study", name: "Word study", description: "Looking closely at one word in the passage, and at other verses that use it.", doing: "Turn the word like a prism and see it in another verse." },
      { id: "rhetorical", name: "Rhetorical analysis", description: "Seeing how a passage is put together, such as lines that mirror each other.", doing: "Fold the page and the matching lines meet." },
      { id: "manuscript", name: "Manuscript study", description: "Reading without verse numbers or headings, closer to how the first readers saw it.", doing: "Sweep the verse numbers off the page, then make your own paragraphs." },
      { id: "verse_mapping", name: "Verse mapping", description: "Putting one verse in the middle of the page and drawing out what its key words mean.", doing: "Tap a gold word and a line grows to its meaning." },
      { id: "comparative", name: "Comparative translation", description: "Reading the same verse in the BSB and the KJV, and noticing what each one shows.", doing: "Slide between the two translations. Only the words that differ change." },
      { id: "epistle", name: "Epistle study", description: "Reading a New Testament letter as a letter, and following its argument from one step to the next.", doing: "Open the letter, then tap to follow the thought." },
    ],
  },
  {
    id: "see-the-whole",
    title: "See the whole",
    intro: "For setting a passage beside the rest of the Bible.",
    methods: [
      { id: "typological", name: "Typological study", description: "Seeing how people and events in the Old Testament point ahead to Jesus.", doing: "Move the light and watch the shadow change." },
      { id: "cross_reference", name: "Cross-reference study", description: "Following one thread from verse to verse, across the whole Bible.", doing: "Drag along the Bible, from Genesis to Revelation. Arcs join the verses that belong together." },
      { id: "topical", name: "Topical study", description: "Gathering what different parts of the Bible say about one subject.", doing: "Pull a card. Five people each leave you one line about worry." },
      { id: "thematic_thread", name: "Thematic thread", description: "Following one small picture, such as a river, through a few chosen passages.", doing: "Pull the tangled thread down until it is straight." },
      { id: "redemptive", name: "Redemptive-historical study", description: "Finding where a passage sits in the Bible’s one big story, from creation to all things made new.", doing: "Swipe down to step back from one verse until you see the whole story." },
      { id: "covenant", name: "Covenant study", description: "Reading a passage through the promises God made, and how each one was kept.", doing: "Hold your end of the cord. Then let go, and see what happens." },
      { id: "prophetic", name: "Prophetic literature", description: "Hearing what a prophet said to people then, before asking what it says now.", doing: "Swipe up to focus on the hills farther away." },
      { id: "wisdom", name: "Wisdom literature", description: "Reading Proverbs, Job and Ecclesiastes as advice and honest questions, not as guarantees.", doing: "Pick a situation and see which proverb weighs more." },
    ],
  },
  {
    id: "write-and-answer",
    title: "Write and answer",
    intro: "For putting your own words beside the passage.",
    methods: [
      { id: "soap", name: "SOAP", description: "Four short steps for a journal: Scripture, Observation, Application and Prayer.", doing: "Four big letters, with one small thing to do in each." },
      { id: "discovery", name: "Discovery Bible study", description: "Seven simple questions that let the passage speak. You need no training to answer them.", doing: "Turn the table. Each seat has a question." },
      { id: "swedish", name: "Swedish method", description: "Three marks: a light for what shines, a question mark for what puzzles you and an arrow for what to do.", doing: "Pick up a mark, then tap the line it belongs to." },
    ],
  },
];

export const METHODS = METHOD_GROUPS.flatMap(({ methods }) => methods);

/** Its place on the methods page. */
export const methodAnchor = (id: string) => id.replaceAll("_", "-");
