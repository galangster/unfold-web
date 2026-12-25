import { existsSync, readFileSync } from "node:fs";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import WatchPage, { metadata } from "@/app/watch/should-christians-use-ai/page";
import { articleByPath } from "@/content";
import { CHAPTERS, CLIPS, EPISODE, RELATED, seconds } from "@/content/watch";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const html = renderToStaticMarkup(<WatchPage />);

describe("watch page", () => {
  it("is complete and reachable", () => {
    expect(EPISODE.title.length).toBeLessThanOrEqual(70);
    expect(EPISODE.description.length).toBeLessThanOrEqual(170);
    expect(metadata.alternates?.canonical).toBe(EPISODE.path);
    expect(sitemap().map(({ url }) => url)).toContain(`https://unfoldapp.co${EPISODE.path}`);
    expect(readFileSync("public/llms.txt", "utf8")).toContain(`https://unfoldapp.co${EPISODE.path})`);
    expect(html.match(/<h1/g)).toHaveLength(1);
    for (const { href } of RELATED) expect(articleByPath(href) ?? existsSync(`app${href}/page.tsx`), href).toBeTruthy();
  });

  it("links to every video on YouTube, but loads nothing from there by itself", () => {
    for (const { id } of [EPISODE, ...CLIPS]) expect(html).toContain(`https://www.youtube.com/watch?v=${id}"`);
    expect(html).not.toContain("<iframe");
    expect(html).not.toMatch(/(src|srcSet|poster)="[^"]*(youtube|ytimg)/);
  });

  it("has chapters in order, inside the video", () => {
    const times = CHAPTERS.map(({ at }) => seconds(at));
    expect(times).toEqual([...times].sort((a, b) => a - b));
    expect(times.at(-1)).toBeLessThan(seconds("1:06:11"));
  });
});

describe("player", () => {
  const roots: Array<() => void> = [];
  afterEach(() => { act(() => roots.splice(0).forEach((end) => end())); });

  async function open() {
    const { VideoPlayer } = await import("@/components/video-player");
    Element.prototype.scrollIntoView = vi.fn();
    const host = document.body.appendChild(document.createElement("div"));
    const root = createRoot(host);
    roots.push(() => { root.unmount(); host.remove(); });
    act(() => root.render(<>
      <VideoPlayer id="abc" title="A talk" cover="A talk" length="1 minute" chapters />
      <VideoPlayer id="xyz" title="A clip" cover="A clip" length="1 minute" portrait />
      <a href="#later" data-start="90"><span>1:30</span></a>
    </>));
    return host;
  }

  it("loads the private player when play is pressed, and moves the focus to it", async () => {
    const host = await open();
    act(() => host.querySelector("button")!.click());
    const frame = host.querySelector("iframe")!;
    expect(new URL(frame.src).origin).toBe("https://www.youtube-nocookie.com");
    expect(frame.title).toBe("A talk");
    expect(document.activeElement).toBe(frame);
    expect(host.querySelectorAll("iframe")).toHaveLength(1);

    const policy = JSON.parse(readFileSync("vercel.json", "utf8")).headers.find(({ source }: { source: string }) => source === "/watch/(.*)");
    expect(policy.headers[0].value.split(" ")).toContain(new URL(frame.src).origin);
  });

  it("stops one video when another starts", async () => {
    const host = await open();
    act(() => host.querySelector("button")!.click());
    act(() => host.querySelector("button")!.click());
    expect([...host.querySelectorAll("iframe")].map(({ title }) => title)).toEqual(["A clip"]);
  });

  it("plays from a chapter in the main player only, and leaves new-tab clicks alone", async () => {
    const host = await open();
    const chapter = host.querySelector("a span")!;
    const press = (keys: MouseEventInit = {}) => {
      const event = new MouseEvent("click", { bubbles: true, cancelable: true, ...keys });
      act(() => { chapter.dispatchEvent(event); });
      return event.defaultPrevented;
    };
    expect(press({ metaKey: true })).toBe(false);
    expect(host.querySelector("iframe")).toBeNull();
    expect(press()).toBe(true);
    expect([...host.querySelectorAll("iframe")].map(({ src }) => src)).toEqual([expect.stringContaining("/abc?")]);
    const frame = host.querySelector("iframe")!;
    expect(frame.src).toContain("start=90");
    press();
    expect(host.querySelector("iframe")).not.toBe(frame);
    expect(host.querySelectorAll("iframe")).toHaveLength(1);
  });
});
