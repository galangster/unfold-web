"use client";

import { useEffect, useRef, useState } from "react";
import { PageRail } from "@/components/page-rail";
import { skyAt } from "@/components/home/sky-at";
import { METHOD_GROUPS, METHODS, methodAnchor, type Method } from "@/content/methods";
import { MethodFrame, MethodPicture, MethodScreen, MethodStage, useWindowMatch } from "./method-phone";

/** Room for the phone to stand beside the words. The same line is in methods.css. */
const WIDE = "(min-width: 861px) and (min-height: 520px)";

/** From deep night to the last minutes before the sun comes up at the end of the page. */
const HOURS = [
  { horizon: 1.12, sun: -0.3, glow: 0.35, stars: 1 },
  { horizon: 1.08, sun: -0.24, glow: 0.5, stars: 0.85 },
  { horizon: 1.05, sun: -0.18, glow: 0.7, stars: 0.65 },
  { horizon: 1.02, sun: -0.12, glow: 0.9, stars: 0.5 },
  { horizon: 0.98, sun: -0.07, glow: 1.1, stars: 0.35 },
];

/** All 32 methods, one after another. The one you are reading about is alive in the phone. */
export function MethodsWalk() {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useWindowMatch(WIDE);
  /** The method in the middle of the window. */
  const [here, setHere] = useState(METHODS[0].id);

  useEffect(() => {
    const middle = new IntersectionObserver((entries) => {
      const id = entries.findLast(({ isIntersecting }) => isIntersecting)?.target.getAttribute("data-method");
      if (id) setHere(id);
    }, { rootMargin: "-50% 0px -50% 0px" });
    ref.current!.querySelectorAll("[data-method]").forEach((element) => middle.observe(element));
    return () => middle.disconnect();
  }, []);

  const at = METHODS.findIndex(({ id }) => id === here);
  return (
    <div ref={ref} className="walk night">
      <PageRail />
      <div className="walk-words">
        {METHOD_GROUPS.map((group, i) => (
          <section key={group.id} {...skyAt(HOURS[i])}>
            <header className="walk-group" data-method={group.methods[0].id}>
              <h2 id={group.id}>{group.title}</h2>
              <p>{group.intro}</p>
            </header>
            {group.methods.map((method) => (
              <article key={method.id} id={methodAnchor(method.id)} data-method={method.id} className={method.id === here ? "is-here" : undefined}>
                <h3>{method.name}</h3>
                <p>{method.description}</p>
                <p className="walk-doing">{method.doing}</p>
                {wide !== true && <Pocket method={method} live={wide === false && method.id === here} />}
              </article>
            ))}
          </section>
        ))}
      </div>
      <div className="walk-stage">
        <MethodStage id={here} live={wide === true} />
        <nav className="walk-steps" aria-label="Methods">
          <Step to={METHODS[at - 1]} says="Previous method" />
          <p><b>{at + 1}</b> of {METHODS.length}.<span> Touch the screen to try it.</span></p>
          <Step to={METHODS[at + 1]} says="Next method" />
        </nav>
      </div>
    </div>
  );
}

function Step({ to, says }: { to?: Method; says: string }) {
  const arrow = <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>;
  return to ? <a href={`#${methodAnchor(to.id)}`} aria-label={`${says}: ${to.name}`}>{arrow}</a> : <span aria-hidden="true">{arrow}</span>;
}

/** The phone among the words, in a narrow window. It takes no touches until it is asked to, so the page still scrolls. */
function Pocket({ method, live }: { method: Method; live: boolean }) {
  const [asked, setAsked] = useState(false);
  const trying = live && asked;
  if (asked && !live) setAsked(false);
  return (
    <div className="walk-pocket">
      <MethodFrame className={trying ? "is-trying" : ""}>
        <div className="method-layer" inert={!trying}>
          <MethodPicture id={method.id} alt={`${method.name} on an iPhone in Unfold`} />
          {live && <MethodScreen id={method.id} />}
        </div>
        {!trying && <button type="button" className="method-ask" aria-label={`Try ${method.name}`} onClick={() => setAsked(true)} disabled={!live} />}
      </MethodFrame>
      <button type="button" className="walk-try" onClick={() => setAsked(!trying)} disabled={!live}>{trying ? "Done" : "Tap the screen to try it"}</button>
    </div>
  );
}
