// Both translations are in the public domain (the King James Version outside
// the United Kingdom). Lines follow the poetry breaks of the published text.
export const PSALM_23 = {
  BSB: {
    name: "Berean Standard Bible",
    verses: [
      ["The Lord is my shepherd;", "I shall not want."],
      ["He makes me lie down in green pastures;", "He leads me beside quiet waters."],
      ["He restores my soul;", "He guides me in the paths of righteousness", "for the sake of His name."],
      ["Even though I walk through the valley of the shadow of death,", "I will fear no evil,", "for You are with me;", "Your rod and Your staff, they comfort me."],
      ["You prepare a table before me", "in the presence of my enemies.", "You anoint my head with oil;", "my cup overflows."],
      ["Surely goodness and mercy will follow me", "all the days of my life,", "and I will dwell in the house of the Lord", "forever."],
    ],
  },
  KJV: {
    name: "King James Version",
    verses: [
      ["The Lord is my shepherd;", "I shall not want."],
      ["He maketh me to lie down in green pastures:", "he leadeth me beside the still waters."],
      ["He restoreth my soul:", "he leadeth me in the paths of righteousness", "for his name’s sake."],
      ["Yea, though I walk through the valley of the shadow of death,", "I will fear no evil:", "for thou art with me;", "thy rod and thy staff they comfort me."],
      ["Thou preparest a table before me", "in the presence of mine enemies:", "thou anointest my head with oil;", "my cup runneth over."],
      ["Surely goodness and mercy shall follow me", "all the days of my life:", "and I will dwell in the house of the Lord", "for ever."],
    ],
  },
} as const;

export type Translation = keyof typeof PSALM_23;
