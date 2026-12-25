// Mirrored from the app's own method registry, which a unit test pins at 32
// entries. Name, description and emotional texture only: the prompt text that
// tells the model how to write each devotional is deliberately not published.
// Word Study and Comparative Translation Study are worded here to match what
// the readings do, so keep these two when copying the registry again.
export type Method = {
  name: string;
  description: string;
  texture: string;
  difficulty: string;
};

export const METHODS: Method[] = [
  { name: "Expository (Verse-by-Verse)", description: "Systematic line-by-line analysis unpacking what the text says, meant, and means today.", texture: "Intellectual depth and layered understanding.", difficulty: "intermediate" },
  { name: "Inductive Study (OIA)", description: "Self-discovery through Observation, Interpretation, Application — the reader is the detective.", texture: "Empowering, detective-like discovery.", difficulty: "intermediate" },
  { name: "Word Study", description: "Deep dive into one Hebrew or Greek word — how it is translated, how often it appears, and how context shapes meaning.", texture: "Mind-expanding, with fresh eyes on familiar text.", difficulty: "intermediate" },
  { name: "Rhetorical / Literary Analysis", description: "Surface the literary architecture — parallelism, chiasmus, inclusio, repetition, irony.", texture: "Elegant and revelatory — seeing the artistry behind the text.", difficulty: "advanced" },
  { name: "Manuscript Study", description: "Strip away verse numbers and headings — engage the raw text as the original audience received it.", texture: "Immersive and raw — seeing the text as whole cloth.", difficulty: "advanced" },
  { name: "Typological Study", description: "Old Testament people, events, and objects that foreshadow Christ — the shadow points to the substance.", texture: "Awe-inducing — “it was all pointing here.”", difficulty: "intermediate" },
  { name: "Cross-Reference / Theme Tracing", description: "Trace a single theme across the entire biblical narrative — how it develops and resolves in Christ.", texture: "Epic and cinematic — part of a story larger than any passage.", difficulty: "intermediate" },
  { name: "Historical-Cultural Background", description: "Investigate the cultural context that transforms how we read the passage.", texture: "Illuminating and grounding — the text becomes real.", difficulty: "intermediate" },
  { name: "Lectio Divina (Divine Reading)", description: "Ancient 4-movement contemplative practice: Read, Meditate, Pray, Contemplate.", texture: "Intimate, slow, and receptive — listening to God, not studying about God.", difficulty: "accessible" },
  { name: "Ignatian Contemplation (Imaginative Prayer)", description: "Enter a Gospel scene using all five senses and encounter Jesus within the imagined story.", texture: "Vivid, emotional, and personal.", difficulty: "accessible" },
  { name: "Scripture Meditation & Memorization", description: "Commit a short passage to memory and ruminate on it throughout the day.", texture: "Deeply personal and accumulative — building over the day.", difficulty: "accessible" },
  { name: "Breath Prayer with Scripture", description: "Extract a short phrase from the passage and synchronize it with breathing.", texture: "Calming and embodied — bridging theology and physiology.", difficulty: "accessible" },
  { name: "SOAP Journaling", description: "Scripture, Observation, Application, Prayer — a structured journaling framework.", texture: "Grounded, practical, and personal.", difficulty: "accessible" },
  { name: "Verse Mapping", description: "Visual multi-layer annotation of a single verse — keywords, Greek/Hebrew, cross-references, context.", texture: "Creative and exploratory — unpacking layer by layer.", difficulty: "intermediate" },
  { name: "Swedish Method", description: "Three symbols: lightbulb (what shines), question mark (what confuses), arrow (what applies).", texture: "Accessible, non-threatening, and warm.", difficulty: "accessible" },
  { name: "Discovery Bible Study (DBS)", description: "Seven simple questions that let the Bible do the heavy lifting — no expertise required.", texture: "Communal, action-oriented, and externally focused.", difficulty: "accessible" },
  { name: "Topical Study", description: "Comprehensive examination of a topic across multiple passages, genres, and time periods.", texture: "Comprehensive and authoritative — hearing the full biblical witness.", difficulty: "intermediate" },
  { name: "Character / Biographical Study", description: "Reconstruct a biblical figure\u2019s life, choices, failures, and growth as a mirror for the reader.", texture: "Relatable and narrative-driven — seeing yourself in their story.", difficulty: "accessible" },
  { name: "Thematic Thread", description: "Trace one narrow thread through carefully selected passages — deeper than topical, more focused.", texture: "Focused and progressive — the thread tightens each day.", difficulty: "intermediate" },
  { name: "Narrative / Story Analysis", description: "Follow the story structure: exposition, conflict, climax, resolution. Show, don\u2019t tell.", texture: "Tension and resolution — story-driven.", difficulty: "accessible" },
  { name: "Poetry & Psalms Study", description: "Slow reading of Hebrew poetry — parallelism, imagery, emotional arc, the turning point.", texture: "Emotional and beautiful — feeling the turn.", difficulty: "intermediate" },
  { name: "Wisdom Literature Study", description: "Proverbs as patterns (not promises), Ecclesiastes as honest observation, Job as dramatic dialogue.", texture: "Honest and challenging — permission to wrestle.", difficulty: "intermediate" },
  { name: "Prophetic Literature Study", description: "Forth-telling before foretelling — historical context first, then a bridge to today.", texture: "Urgent — bridging past and present.", difficulty: "advanced" },
  { name: "Epistle / Letter Study", description: "Follow the logical flow — map the therefore-because chain, identify the problem being addressed.", texture: "Logical and persuasive — following an argument.", difficulty: "intermediate" },
  { name: "Redemptive-Historical (Biblical Theology)", description: "Read every passage through the lens of Creation → Fall → Redemption → Restoration.", texture: "Grand-scale and purposeful — every passage has a place in the epic.", difficulty: "advanced" },
  { name: "Covenant Study", description: "Examine the passage through the lens of God\u2019s covenants — their promises, terms, signs, and fulfillment.", texture: "Foundational and relational — God binding Himself to people.", difficulty: "advanced" },
  { name: "Parable Study", description: "Interpret Jesus\u2019 parables with proper guardrails — one central point, audience context, first-century culture.", texture: "Surprising and subversive — parables flip expectations.", difficulty: "intermediate" },
  { name: "Lament Study", description: "Follow the lament structure: address → complaint → trust → petition → praise. Permission to grieve.", texture: "Raw and honest — permission to bring pain to God.", difficulty: "accessible" },
  { name: "Comparative Translation Study", description: "Read the same verse in the BSB and the KJV and notice what each reveals.", texture: "Illuminating and accessible — familiar verses become fresh.", difficulty: "accessible" },
  { name: "Praying the Psalms", description: "Use the psalm as an actual prayer — substitute your situation into the psalmist\u2019s language.", texture: "Conversational and personal — the psalm becomes your prayer.", difficulty: "accessible" },
  { name: "Scriptural Storytelling / Re-narration", description: "Retell the biblical text in vivid detail, filling the sensory and emotional gaps the text leaves sparse.", texture: "Immersive and alive — the text becomes a world you enter.", difficulty: "accessible" },
  { name: "Examen with Scripture", description: "Review the day\u2019s events through the lens of a passage — where did God show up? Where was He absent?", texture: "Reflective and integrative — connecting Scripture to lived experience.", difficulty: "accessible" },
];
