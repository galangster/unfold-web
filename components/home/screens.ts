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

const load = async ({ src }: { src: string }) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

/** A lock screen at eight tomorrow morning, before and after the app's own reminder arrives. */
function lockScreen(draw: CanvasRenderingContext2D, family: string, icon?: HTMLImageElement) {
  const sky = draw.createLinearGradient(0, 0, 0, 1704);
  for (const [at, color] of [[0, "#1b1a26"], [0.2, "#4a3226"], [0.42, "#a8682f"], [0.6, "#f0b765"], [0.7, "#ffe6b0"]] as const) sky.addColorStop(at, color);
  draw.fillStyle = sky;
  draw.fillRect(0, 0, 786, 1704);
  draw.fillStyle = "#17100a";
  draw.beginPath(); draw.ellipse(393, 2060, 1100, 860, 0, 0, Math.PI * 2); draw.fill();
  draw.textAlign = "center";
  draw.fillStyle = LIGHT;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  draw.font = `600 40px ${family}`;
  draw.fillText(tomorrow.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }), 393, 172);
  draw.font = `600 196px ${family}`;
  draw.fillText("8:00", 393, 344);
  if (!icon) return;
  draw.fillStyle = "rgb(250 247 242 / .94)";
  draw.beginPath(); draw.roundRect(28, 398, 730, 152, 46); draw.fill();
  draw.save();
  draw.beginPath(); draw.roundRect(54, 430, 88, 88, 21); draw.clip();
  draw.drawImage(icon, 54, 430, 88, 88);
  draw.restore();
  draw.textAlign = "left";
  draw.fillStyle = INK;
  draw.font = `600 34px ${family}`;
  draw.fillText("Mercy keeps its hours", 168, 464);
  draw.font = `400 31px ${family}`;
  draw.fillText("Today’s reading: Lamentations 3:22–23", 168, 510);
  draw.textAlign = "right";
  draw.fillStyle = "rgb(28 23 16 / .55)";
  draw.font = `400 27px ${family}`;
  draw.fillText("now", 730, 461);
}

/** The app's screens as an iPhone shows them, with the clock and the island on top. */
export async function loadScreens() {
  const [icon, page, bar, tabs, ...whole] = await Promise.all([{ src: "/app-icon-small.png" }, readingPage, readingBar, readingTabs, today, psalm, companion, journal].map(load));
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-sans") || "sans-serif";
  await document.fonts.load(`600 34px ${family}`).catch(() => {});

  const paint = (paper: boolean, content: (draw: CanvasRenderingContext2D) => void, clock = true) => {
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
    if (clock) draw.fillText("9:41", 138, 71);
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
      paint(false, (draw) => lockScreen(draw, family), false),
      paint(false, (draw) => lockScreen(draw, family, icon), false),
    ],
  };
}
