import type { Metadata, Viewport } from "next";
import { Arrival } from "@/components/light/arrival";
import "./light.css";

const title = "A verse for you";
const description = "Touch the light to open it.";
const image = { url: "/light/card.jpg", width: 1200, height: 630, alt: "One gold light in the dark" };

// The verse is in the part of the link that no server sees, so this has to be true for every verse.
export const metadata: Metadata = {
  title,
  description,
  robots: { index: false },
  alternates: { canonical: "/v" },
  // Unlike a picture's, the address of a film has to be written out.
  openGraph: {
    title,
    description,
    siteName: "Unfold",
    type: "website",
    url: "/v",
    images: [image],
    videos: [{ url: "https://unfoldapp.co/light/card.mp4", width: 1200, height: 630, type: "video/mp4" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", viewportFit: "cover" };

export default function VersePage() {
  return <Arrival />;
}
