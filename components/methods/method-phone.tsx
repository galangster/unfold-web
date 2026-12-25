"use client";

import "./method-phone.css";
import { Component, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";

/** If a screen breaks, its picture stays and the page goes on. */
class Safe extends Component<{ children: ReactNode }> {
  state = { broken: false };
  static getDerivedStateFromError = () => ({ broken: true });
  render() { return this.state.broken ? null : this.props.children; }
}

/** The working screen of one method. Its code loads once someone has stopped at it. */
export function MethodScreen({ id }: { id: string }) {
  const [Screen, setScreen] = useState<ComponentType | null>(null);

  useEffect(() => {
    let wanted = true;
    const wait = setTimeout(() => {
      import(`./screens/${id}.jsx`).then(
        (screen: { default: ComponentType }) => { if (wanted) setScreen(() => screen.default); },
        () => { /* The picture stays. */ },
      );
    }, 220);
    return () => { wanted = false; clearTimeout(wait); };
  }, [id]);

  return Screen && <Safe><div className="method-screen"><Screen /></div></Safe>;
}

/** A picture of the screen, which also stands in while the working one loads. */
export const MethodPicture = ({ id, alt = "" }: { id: string; alt?: string }) => (
  // The pictures are already small, and a static site has no image server.
  // eslint-disable-next-line @next/next/no-img-element
  <img className="method-picture" src={`/methods/${id}.webp`} alt={alt} width={585} height={1266} loading="lazy" decoding="async" />
);

/** The iPhone around a screen. What it holds is drawn at 390 by 844 and scaled to fit. */
export function MethodFrame({ className = "", children }: { className?: string; children: ReactNode }) {
  const glass = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = glass.current!;
    const fit = new ResizeObserver(() => { element.style.setProperty("--fit", String(element.clientWidth / 390)); });
    fit.observe(element);
    return () => fit.disconnect();
  }, []);

  return (
    <div className={`method-phone ${className}`}>
      <div ref={glass} className="method-glass">{children}</div>
    </div>
  );
}

/** One phone that becomes whichever method it is given. The one before it fades beneath. */
export function MethodStage({ id, live }: { id: string; live: boolean }) {
  const [shown, setShown] = useState([id]);
  if (shown.at(-1) !== id) setShown([shown.at(-1)!, id]);

  useEffect(() => {
    if (shown.length < 2) return;
    const faded = setTimeout(() => setShown((now) => now.slice(-1)), 900);
    return () => clearTimeout(faded);
  }, [shown]);

  return (
    <MethodFrame>
      {shown.map((each) => (
        <div key={each} className="method-layer" inert={each !== id}>
          <MethodPicture id={each} />
          {live && <MethodScreen id={each} />}
        </div>
      ))}
    </MethodFrame>
  );
}

/** Whether the window matches, or null until that is known. */
export function useWindowMatch(query: string) {
  const [matches, setMatches] = useState<boolean | null>(null);
  useEffect(() => {
    const list = window.matchMedia(query);
    const measure = () => setMatches(list.matches);
    measure();
    list.addEventListener("change", measure);
    return () => list.removeEventListener("change", measure);
  }, [query]);
  return matches;
}
