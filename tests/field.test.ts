// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createField, type Field } from "@/components/light/field";

let frames: FrameRequestCallback[] = [];
let time = 0;
let draws = 0;
let told: Record<string, number[]> = {};
let less = { matches: false, addEventListener: (_: string, changed: () => void) => { onLess = changed; }, removeEventListener: () => {} };
let onLess = () => {};
let field: Field;

const gl = new Proxy({}, { get: (_target, name: string) => {
  if (name === "isContextLost") return () => false;
  if (name === "getUniformLocation") return (_program: unknown, uniform: string) => uniform;
  if (name === "drawArrays") return () => { draws += 1; };
  if (name.startsWith("uniform")) return (uniform: string, ...values: number[]) => { told[uniform] = values; };
  return () => ({});
} });

/** Runs the page's clock, and says how many pictures were drawn each second. */
const pass = (seconds: number, rate = 60) => {
  const before = draws;
  for (let i = 0; i < seconds * rate; i += 1) {
    time += 1000 / rate;
    frames.splice(0).forEach((frame) => frame(time));
  }
  return (draws - before) / seconds;
};
const start = (opened: number | null = null) => {
  const canvas = document.createElement("canvas");
  Object.defineProperties(canvas, { clientWidth: { value: 402 }, clientHeight: { value: 874 } });
  canvas.getContext = (() => gl) as never;
  field = createField(canvas, { light: () => null, words: () => null, foot: () => null }, opened)!;
};

/** Which light stands in the middle: they lie on a spiral, as far out as the root of their number. */
const seat = () => Math.round(told.u_seat[0] ** 2 + told.u_seat[1] ** 2);

beforeEach(() => {
  [frames, time, draws, told] = [[], 1000, 0, {}];
  less = { ...less, matches: false };
  vi.stubGlobal("matchMedia", () => less);
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.stubGlobal("requestAnimationFrame", (frame: FrameRequestCallback) => frames.push(frame));
  vi.stubGlobal("cancelAnimationFrame", () => { frames = []; });
});
afterEach(() => { field.stop(); vi.unstubAllGlobals(); });

it.each([60, 90, 120])("moves smoothly while the verse opens, and draws less before and after, on a screen of %i a second", (rate) => {
  start();
  pass(4, rate);
  expect(pass(4, rate)).toBeLessThanOrEqual(24);
  field.open(14_400);
  expect(pass(6, rate)).toBeGreaterThan(55);
  pass(4, rate);
  expect(pass(4, rate)).toBeLessThanOrEqual(24);
  field.rest(true);
  pass(4, rate);
  expect(pass(4, rate)).toBeLessThanOrEqual(10);
});

it("opens at the light of the verse, and the day it opens with fades", () => {
  start();
  pass(4);
  expect(seat()).toBe(0);
  field.open(14_400);
  pass(2.4);
  expect(seat()).toBe(14_400);
  expect(told.u_mood[1]).toBeCloseTo(0.8);
  pass(6);
  expect(told.u_mood[1]).toBeCloseTo(0.12);
});

it("dims behind the chapter, and is bright again after", () => {
  start(14_400);
  pass(8);
  expect(told.u_mood[2]).toBeCloseTo(1);
  field.rest(true);
  pass(8);
  expect(told.u_mood[2]).toBeCloseTo(0.35, 1);
});

it("begins with the verse open when it already was", () => {
  start(14_400);
  pass(3);
  expect(seat()).toBe(14_400);
  expect(told.u_mood[0]).toBe(0);
});

it("stands still once someone asks for less motion, also halfway", () => {
  start();
  field.open(14_400);
  pass(10);
  less.matches = true;
  onLess();
  pass(2);
  expect(pass(4)).toBe(0);
  field.rest(true);
  expect(pass(4)).toBeGreaterThan(0);
});
