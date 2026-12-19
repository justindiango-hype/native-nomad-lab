"use client";

import { useEffect, useRef } from "react";

// First-visit intro: the four marks carved into the wall at Al Seef light up one by one, then the
// panel lifts away. Shown once per browser session, only on the home page, skipped for reduced
// motion. The page underneath is already rendered, so nothing waits on it.
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro")) return;
    window.scrollTo(0, 0);
    try {
      sessionStorage.setItem("nnl-intro", "1");
    } catch {}

    let t1 = 0;
    let t2 = 0;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(t1);
      clearTimeout(t2);
      root.classList.remove("intro");
      root.classList.add("intro-out", "had-intro");
      ref.current?.setAttribute("data-out", "true");
      setTimeout(() => root.classList.remove("intro-out"), 900);
    };
    t1 = window.setTimeout(finish, 2100);
    const skip = () => finish();
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  const skip = () => {
    const root = document.documentElement;
    if (!root.classList.contains("intro")) return;
    root.classList.remove("intro");
    root.classList.add("intro-out", "had-intro");
    ref.current?.setAttribute("data-out", "true");
    setTimeout(() => root.classList.remove("intro-out"), 900);
  };

  return (
    <div className="loader" ref={ref} aria-hidden="true" onClick={skip}>
      <svg className="marks" viewBox="0 0 520 100" width="520" height="100">
        <path className="mark" style={{ ["--i" as string]: 0 }} d="M50 6 L94 90 H6 Z" fill="currentColor" />
        <path className="mark" style={{ ["--i" as string]: 1 }} d="M146 6 H234 L190 90 Z" fill="currentColor" />
        <path
          className="mark mark--line"
          style={{ ["--i" as string]: 2 }}
          d="M50 8 L92 88 H8 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinejoin="miter"
          transform="translate(280 0)"
        />
        <circle className="mark" style={{ ["--i" as string]: 3 }} cx="470" cy="62" r="24" fill="currentColor" />
      </svg>
    </div>
  );
}
