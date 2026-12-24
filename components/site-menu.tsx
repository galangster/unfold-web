"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The phone menu. It opens without scripts; this only closes it. */
export function SiteMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = () => ref.current!.removeAttribute("open");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !ref.current!.open) return;
      close();
      ref.current!.querySelector("summary")!.focus();
    };
    const onPress = (event: PointerEvent) => { if (!ref.current!.contains(event.target as Node)) close(); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, []);

  return (
    <details ref={ref} className="site-menu">
      <summary aria-label="Menu"><i /><i /></summary>
      <nav aria-label="Menu" onClick={() => ref.current!.removeAttribute("open")}>{children}</nav>
    </details>
  );
}
