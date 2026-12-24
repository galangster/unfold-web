// The app's own twelve feelings and the passages it answers them with.
// Scripture: Berean Standard Bible, public domain.
export type Feeling = {
  word: string;
  label: string;
  passages: Array<{ reference: string; text: string }>;
};

export const FEELINGS: Feeling[] = [
  {
    word: "Anxious",
    label: "For the anxious",
    passages: [
      { reference: "1 Peter 5:7", text: "Cast all your anxiety on Him, because He cares for you." },
      { reference: "Philippians 4:6–7", text: "Be anxious for nothing, but in everything, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus." },
      { reference: "Psalm 94:19", text: "When anxiety overwhelms me, Your consolation delights my soul." },
    ],
  },
  {
    word: "Weary",
    label: "For the weary",
    passages: [
      { reference: "Matthew 11:28", text: "Come to Me, all you who are weary and burdened, and I will give you rest." },
      { reference: "Isaiah 40:29", text: "He gives power to the faint and increases the strength of the weak." },
      { reference: "Psalm 116:7", text: "Return to your rest, O my soul, for the LORD has been good to you." },
    ],
  },
  {
    word: "Alone",
    label: "For when you feel alone",
    passages: [
      { reference: "Deuteronomy 31:8", text: "The LORD Himself goes before you; He will be with you. He will never leave you nor forsake you. Do not be afraid or discouraged." },
      { reference: "Psalm 145:18", text: "The LORD is near to all who call on Him, to all who call out to Him in truth." },
      { reference: "Psalm 25:16", text: "Turn to me and be gracious, for I am lonely and afflicted." },
    ],
  },
  {
    word: "Grateful",
    label: "For a grateful heart",
    passages: [
      { reference: "Psalm 107:1", text: "Give thanks to the LORD, for He is good; His loving devotion endures forever." },
      { reference: "Psalm 118:24", text: "This is the day that the LORD has made; we will rejoice and be glad in it." },
      { reference: "1 Thessalonians 5:18", text: "Give thanks in every circumstance, for this is God’s will for you in Christ Jesus." },
    ],
  },
  {
    word: "Afraid",
    label: "For when you’re afraid",
    passages: [
      { reference: "Isaiah 41:10", text: "Do not fear, for I am with you; do not be afraid, for I am your God. I will strengthen you; I will surely help you; I will uphold you with My right hand of righteousness." },
      { reference: "Psalm 56:3", text: "When I am afraid, I put my trust in You." },
      { reference: "Psalm 27:1", text: "The LORD is my light and my salvation— whom shall I fear? The LORD is the stronghold of my life— whom shall I dread?" },
    ],
  },
  {
    word: "Grieving",
    label: "For the grieving",
    passages: [
      { reference: "Psalm 34:18", text: "The LORD is near to the brokenhearted; He saves the contrite in spirit." },
      { reference: "Matthew 5:4", text: "Blessed are those who mourn, for they will be comforted." },
      { reference: "Psalm 147:3", text: "He heals the brokenhearted and binds up their wounds." },
    ],
  },
  {
    word: "Restless",
    label: "For a restless mind",
    passages: [
      { reference: "Psalm 62:1–2", text: "In God alone my soul finds rest; my salvation comes from Him. He alone is my rock and my salvation. He is my fortress; I will never be shaken." },
      { reference: "Isaiah 26:3", text: "You will keep in perfect peace the steadfast of mind, because he trusts in You." },
      { reference: "Psalm 131:2", text: "Surely I have stilled and quieted my soul; like a weaned child with his mother, like a weaned child is my soul within me." },
    ],
  },
  {
    word: "Hopeful",
    label: "For the hopeful",
    passages: [
      { reference: "Romans 15:13", text: "Now may the God of hope fill you with all joy and peace as you believe in Him, so that you may overflow with hope by the power of the Holy Spirit." },
      { reference: "Romans 12:12", text: "Be joyful in hope, patient in affliction, persistent in prayer." },
      { reference: "Lamentations 3:22–23", text: "Because of the loving devotion of the LORD we are not consumed, for His mercies never fail. They are new every morning; great is Your faithfulness!" },
    ],
  },
  {
    word: "Angry",
    label: "For when you’re angry",
    passages: [
      { reference: "James 1:19–20", text: "My beloved brothers, understand this: Everyone should be quick to listen, slow to speak, and slow to anger, for man’s anger does not bring about the righteousness that God desires." },
      { reference: "Proverbs 15:1", text: "A gentle answer turns away wrath, but a harsh word stirs up anger." },
    ],
  },
  {
    word: "Uncertain",
    label: "For when you can’t see the way",
    passages: [
      { reference: "Proverbs 3:5–6", text: "Trust in the LORD with all your heart, and lean not on your own understanding; in all your ways acknowledge Him, and He will make your paths straight." },
      { reference: "Psalm 32:8", text: "I will instruct you and teach you the way you should go; I will give you counsel and watch over you." },
    ],
  },
  {
    word: "Ashamed",
    label: "For when you feel ashamed",
    passages: [
      { reference: "Romans 8:1", text: "Therefore, there is now no condemnation for those who are in Christ Jesus." },
      { reference: "Psalm 103:12", text: "As far as the east is from the west, so far has He removed our transgressions from us." },
    ],
  },
  {
    word: "Joyful",
    label: "For a joyful heart",
    passages: [
      { reference: "Psalm 16:11", text: "You have made known to me the path of life; You will fill me with joy in Your presence, with eternal pleasures at Your right hand." },
      { reference: "Zephaniah 3:17", text: "The LORD your God is among you; He is mighty to save. He will rejoice over you with gladness; He will quiet you with His love; He will rejoice over you with singing." },
    ],
  },
];
