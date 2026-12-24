"use client";

export function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* private window: the choice lasts for this page */ }
  };
  return <button type="button" className="theme-toggle" onClick={toggle}><i aria-hidden="true" />Switch light or dark</button>;
}
