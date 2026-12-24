// @vitest-environment jsdom
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it } from "vitest";
import { Feelings } from "@/components/home/feelings";
import { Psalm } from "@/components/home/psalm";
import { SiteMenu } from "@/components/site-menu";
import { FEELINGS } from "@/content/feelings";

let box: HTMLDivElement;
let root: Root;
beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  box = document.body.appendChild(document.createElement("div"));
  root = createRoot(box);
});
afterEach(() => { act(() => root.unmount()); box.remove(); });

const show = (node: ReactNode) => act(() => root.render(node));
const tap = (element: HTMLElement) => act(() => element.click());
const button = (name: string) => [...box.querySelectorAll("button")].find((b) => b.textContent === name || b.ariaLabel === name || b.getAttribute("aria-label") === name)!;

it("answers a feeling, then offers its next passage", () => {
  show(<Feelings />);
  const { passages } = FEELINGS.find(({ word }) => word === "Grieving")!;
  tap(button("Grieving"));
  expect(box.querySelector("cite")!.textContent).toBe(passages[0].reference);
  tap(button("Another passage"));
  expect(box.querySelector("cite")!.textContent).toBe(passages[1].reference);
});

it("highlights a verse, clears it, and keeps it across translations", () => {
  show(<Psalm>Mark a line</Psalm>);
  const verse = () => box.querySelectorAll<HTMLElement>("ol button")[3];
  tap(verse());
  tap(button("King James Version"));
  expect(verse().getAttribute("aria-pressed")).toBe("true");
  expect(verse().textContent).toContain("Yea, though I walk");
  tap(verse());
  expect(verse().getAttribute("aria-pressed")).toBe("false");
});

it("closes the phone menu once a link is chosen", () => {
  show(<SiteMenu><a href="#pricing">Pricing</a></SiteMenu>);
  const menu = box.querySelector("details")!;
  menu.open = true;
  tap(box.querySelector("a")!);
  expect(menu.open).toBe(false);
});

it("closes the phone menu on Escape and on a press outside it", () => {
  show(<SiteMenu><a href="#pricing">Pricing</a></SiteMenu>);
  const menu = box.querySelector("details")!;
  menu.open = true;
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
  expect(menu.open).toBe(false);
  menu.open = true;
  document.body.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
  expect(menu.open).toBe(false);
});
