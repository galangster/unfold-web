import { readFile } from "node:fs/promises";

export const dynamic = "force-static";
export const alt = "Unfold: Scripture for the day you’re actually having.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new Response(new Uint8Array(await readFile("components/share.png")), { headers: { "Content-Type": contentType } });
}
