import type { StaticImageData } from "next/image";
import companion from "./shots/companion.webp";
import journal from "./shots/journal.webp";
import psalm from "./shots/psalm.webp";
import readingBar from "./shots/reading-bar.webp";
import readingPage from "./shots/reading-page.webp";
import readingTabs from "./shots/reading-tabs.webp";
import today from "./shots/today.webp";

const INK = "#1c1710", LIGHT = "#f5f0eb", NIGHT = "#0a0a0a", PAPER = "#faf7f2";
/** Index of the screen that scrolls: the reading. */
export const LONG = 1;

const load = async ({ src }: StaticImageData) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

/** The app's screens as an iPhone shows them, with the clock and the island on top. */
export async function loadScreens() {
  const [page, bar, tabs, ...whole] = await Promise.all([readingPage, readingBar, readingTabs, today, psalm, companion, journal].map(load));
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-sans") || "sans-serif";
  await document.fonts.load(`600 34px ${family}`).catch(() => {});

  const paint = (paper: boolean, content: (draw: CanvasRenderingContext2D) => void) => {
    const canvas = document.createElement("canvas");
    canvas.width = 786;
    canvas.height = 1704;
    const draw = canvas.getContext("2d")!;
    draw.fillStyle = paper ? PAPER : NIGHT;
    draw.fillRect(0, 0, 786, 1704);
    content(draw);
    draw.fillStyle = draw.strokeStyle = paper ? INK : LIGHT;
    draw.font = `600 34px ${family}`;
    draw.textAlign = "center";
    draw.fillText("9:41", 138, 71);
    for (let i = 0; i < 4; i++) { draw.beginPath(); draw.roundRect(592 + i * 10, 64 - i * 5, 7, 8 + i * 5, 2); draw.fill(); }
    draw.beginPath(); draw.roundRect(653, 50, 44, 21, 7); draw.fill();
    draw.beginPath(); draw.roundRect(700, 56.5, 3, 8, 1.5); draw.fill();
    draw.fillStyle = "#000";
    draw.beginPath(); draw.roundRect(268, 24, 250, 72, 36); draw.fill();
    return canvas;
  };
  const [todayImage, psalmImage, companionImage, journalImage] = whole;
  const plain = (image: HTMLImageElement, paper = false) => paint(paper, (draw) => draw.drawImage(image, 0, 108));

  return {
    page,
    screens: [
      plain(todayImage),
      paint(true, (draw) => { draw.drawImage(bar, 0, 108); draw.drawImage(tabs, 0, 1704 - tabs.naturalHeight); }),
      plain(psalmImage, true),
      plain(companionImage),
      plain(journalImage),
    ],
  };
}
