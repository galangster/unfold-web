// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { metadata } from "@/app/v/page";
import sitemap from "@/app/sitemap";
import { Arrival } from "@/components/light/arrival";
import { APP_STORE_URL } from "@/lib/site";

const field = vi.hoisted(() => ({ made: [] as (number | null)[], open: vi.fn(), rest: vi.fn(), stop: vi.fn() }));
vi.mock("@/components/light/field", () => ({ createField: (_canvas: unknown, _places: unknown, opened: number | null) => { field.made.push(opened); return field; } }));

let box: HTMLDivElement;
let root: Root;
let reachable = true;
beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  reachable = true;
  field.made.length = 0;
  vi.clearAllMocks();
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  vi.stubGlobal("Audio", class { play = () => Promise.reject(new Error("quiet")); });
  vi.stubGlobal("fetch", async (path: string) => (reachable ? new Response(readFileSync(`public${path}`)) : new Response("", { status: 503 })));
  Element.prototype.scrollIntoView = vi.fn();
  box = document.body.appendChild(document.createElement("div"));
  root = createRoot(box);
});
afterEach(() => { act(() => root.unmount()); box.remove(); vi.unstubAllGlobals(); });

const settle = () => act(async () => { await new Promise((done) => setTimeout(done, 30)); });
const show = async (hash: string) => { window.location.hash = hash; act(() => root.render(<Arrival />)); await settle(); };
const press = async (name: string) => {
  act(() => [...box.querySelectorAll("button")].find((b) => b.textContent === name || b.ariaLabel === name || b.getAttribute("aria-label") === name)!.click());
  await settle();
};

it("keeps the verse closed until the light is touched, then opens it", async () => {
  await show("#psalms-34.18&from=Sam");
  expect(box.querySelector("h1")!.textContent).toContain("Sam sent you a light.");
  expect(box.querySelector("blockquote")).toBeNull();
  await press("Open the light");
  expect(box.querySelector("blockquote .sr-only")!.textContent).toBe("The LORD is near to the brokenhearted; He saves the contrite in spirit.");
  expect(box.querySelector("figcaption")!.textContent).toBe("Psalm 34:18From Sam");
  expect(box.querySelector<HTMLAnchorElement>("a.light-gold")!.href).toBe(APP_STORE_URL);
  await press("Read the psalm here");
  expect(box.querySelector("article mark")!.textContent).toContain("The LORD is near");
  expect(box.querySelectorAll("article sup")).toHaveLength(22);
});

it("opens the light of that very verse, and dims the lights behind the chapter", async () => {
  await show("#genesis-1.3");
  await press("Open the light");
  expect(field.open.mock.calls).toEqual([[2]]);
  await press("Read the chapter here");
  expect(field.rest).toHaveBeenLastCalledWith(true);
});

it("draws the open verse again when a phone gives the graphics back", async () => {
  await show("#genesis-1.3");
  await press("Open the light");
  await press("Read the chapter here");
  field.rest.mockClear();
  const canvas = box.querySelector("canvas")!;
  act(() => { canvas.dispatchEvent(new Event("webglcontextlost", { cancelable: true })); });
  expect(canvas.dataset.drawn).toBe("false");
  act(() => { canvas.dispatchEvent(new Event("webglcontextrestored")); });
  expect(canvas.dataset.drawn).toBe("true");
  expect(field.made).toEqual([null, 2]);
  expect(field.rest).toHaveBeenLastCalledWith(true);
});

it("never makes anything but text of a name", async () => {
  await show("#john-1.5&from=%3Cb%3EAna%3C%2Fb%3E");
  expect(box.querySelector("h1 b")).toBeNull();
  expect(box.querySelector("h1")!.textContent).toContain("bAnab sent you a light.");
});

it("has a verse for someone who comes without a link", async () => {
  await show("");
  expect(box.querySelector("h1")!.textContent).toContain("Here is a light for you.");
  await press("Open the light");
  expect(box.querySelector("figcaption")!.textContent).toBe("John 1:5");
});

it("goes to the verse each time the chapter is asked for", async () => {
  await show("#john-3.16");
  await press("Open the light");
  await press("Read the chapter here");
  await press("Read the chapter here");
  expect(Element.prototype.scrollIntoView).toHaveBeenCalledTimes(2);
});

it("doesn't offer another try for a verse this Bible leaves out", async () => {
  await show("#matthew-17.21");
  await press("Open the light");
  expect(box.querySelector("[role=alert]")!.textContent).toBe("This verse isn’t in the Bible we open here.");
});

it("says when the verse didn't open, and opens it on another try", async () => {
  reachable = false;
  await show("#john-3.16");
  await press("Open the light");
  expect(box.querySelector("[role=alert]")!.textContent).toContain("The verse didn’t open.");
  reachable = true;
  await press("Try again");
  expect(box.querySelector("figcaption")!.textContent).toBe("John 3:16");
});

it("tells search engines and servers nothing about who sent what", () => {
  expect(metadata.robots).toEqual({ index: false });
  expect(metadata.openGraph?.videos).toEqual([expect.objectContaining({ url: "https://unfoldapp.co/light/card.mp4" })]);
  expect(metadata.alternates?.canonical).toBe("/v");
  expect(sitemap().some(({ url }) => url.endsWith("/v"))).toBe(false);
  expect(renderToStaticMarkup(<Arrival />)).not.toContain("sent you");
});
