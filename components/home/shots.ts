import bibleDark from "./shots/bible-dark.webp";
import bibleLight from "./shots/bible-light.webp";
import chatDark from "./shots/chat-dark.webp";
import chatLight from "./shots/chat-light.webp";
import duoBible from "./shots/duo-bible.webp";
import duoChat from "./shots/duo-chat.webp";
import duoJournal from "./shots/duo-journal.webp";
import duoOut from "./shots/duo-out-read.webp";
import duoRead from "./shots/duo-read.webp";
import duoSeries from "./shots/duo-series.webp";
import duoToday from "./shots/duo-today.webp";
import helloDark from "./shots/hello-dark.webp";
import helloLight from "./shots/hello-light.webp";
import journalDark from "./shots/journal-dark.webp";
import journalLight from "./shots/journal-light.webp";
import pageDark from "./shots/page-dark.webp";
import pageLight from "./shots/page-light.webp";
import prayDark from "./shots/pray-dark.webp";
import prayLight from "./shots/pray-light.webp";
import readDark from "./shots/read-dark.webp";
import readLight from "./shots/read-light.webp";
import seriesDark from "./shots/series-dark.webp";
import seriesLight from "./shots/series-light.webp";
import todayDark from "./shots/today-dark.webp";
import todayLight from "./shots/today-light.webp";
import writeDark from "./shots/write-dark.webp";
import writeLight from "./shots/write-light.webp";

/** Pictures of Unfold itself, at an iPhone 18 Pro's size and an iPhone Duo's. */
export const SHOTS: Record<string, { src: string }> = {
  "today-dark": todayDark, "today-light": todayLight,
  "series-dark": seriesDark, "series-light": seriesLight,
  "read-dark": readDark, "read-light": readLight, "page-dark": pageDark, "page-light": pageLight,
  "bible-dark": bibleDark, "bible-light": bibleLight,
  "hello-dark": helloDark, "hello-light": helloLight,
  "chat-dark": chatDark, "chat-light": chatLight,
  "pray-dark": prayDark, "pray-light": prayLight,
  "write-dark": writeDark, "write-light": writeLight,
  "journal-dark": journalDark, "journal-light": journalLight,
  "duo-read": duoRead, "duo-today": duoToday, "duo-series": duoSeries, "duo-bible": duoBible, "duo-chat": duoChat, "duo-journal": duoJournal,
  "duo-out": duoOut,
};
