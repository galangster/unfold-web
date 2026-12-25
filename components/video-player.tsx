"use client";

import { useEffect, useRef, useState, type Dispatch } from "react";
import "./video-player.css";

type Props = {
  id: string;
  /** What the player is called for someone who can't see it. */
  title: string;
  /** What stands on the cover beside the play button. */
  cover: string;
  length: string;
  portrait?: boolean;
  /** Also plays from a chapter: any link on the page with `data-start`, in seconds. */
  chapters?: boolean;
};

type Play = { from: number; count: number };

// The player that is on, so that two never talk at once.
let playing: Dispatch<Play | undefined> | undefined;

/** A YouTube video that asks YouTube for nothing until someone presses play. */
export function VideoPlayer({ id, title, cover, length, portrait, chapters }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  // The count makes the same chapter start again when it is chosen twice.
  const [play, setPlay] = useState<Play>();
  const start = (from: number) => {
    if (playing !== setPlay) playing?.(undefined);
    playing = setPlay;
    setPlay((last) => ({ from, count: (last?.count ?? 0) + 1 }));
  };

  useEffect(() => {
    if (!chapters) return;
    const choose = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLElement>("a[data-start]");
      if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      start(Number(link.dataset.start));
      box.current!.scrollIntoView({ block: "center" });
    };
    document.addEventListener("click", choose);
    return () => document.removeEventListener("click", choose);
  }, [chapters]);

  // The button that was pressed is gone, so the keyboard goes on from the player.
  useEffect(() => { if (play) frame.current!.focus({ preventScroll: true }); }, [play]);

  return (
    <div ref={box} className={portrait ? "video is-portrait" : "video"}>
      {play
        ? <iframe
            key={play.count}
            ref={frame}
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0${play.from ? `&start=${play.from}` : ""}`}
            title={title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        : <button type="button" onClick={() => start(0)} aria-label={`Play video: ${title}, ${length}`}>
            <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" /><path d="M26 21.5v21L43 32z" /></svg>
            <span className="video-cover">{cover}</span>
            <span>{length}</span>
          </button>}
    </div>
  );
}
