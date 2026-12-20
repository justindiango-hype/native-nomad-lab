"use client";

import { useEffect, useState } from "react";
import { Words } from "./words";
import { HeroBackdrop } from "./hero-backdrop";

export type ExploreItem = {
  key: string;
  title: string;
  text: string;
  src: string;
  alt: string;
  cta: string;
  href: string;
  anchor?: boolean;
};

// Six choices beside one framed photograph, on the charcoal pearl ground. Choosing one swaps the photograph and the words.
export function Explore({ title, items }: { title: string; items: ExploreItem[] }) {
  const [on, setOn] = useState(0);

  // The nav links to #courses, #shop and #calendar: select that choice when the hash lands on it.
  useEffect(() => {
    const pick = () => {
      const i = items.findIndex((it) => it.anchor && `#${it.key}` === window.location.hash);
      if (i >= 0) setOn(i);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [items]);


  return (
    <section className="explore" id="explore" aria-labelledby="ways-title">
      {items.map((it) => (
        <span key={it.key} id={it.anchor ? it.key : undefined} className="explore-anchor" />
      ))}
      <HeroBackdrop tone="charcoal" />
      <div className="wrap explore-grid">
        <h2 id="ways-title" data-blur>
          <Words text={title} />
        </h2>
        {/* Phones and tablets: the six choices in one dropdown */}
        <label className="pick explore-pick">
          <span className="sr-only">{title}</span>
          <select className="pick-select" value={on} onChange={(e) => setOn(Number(e.target.value))}>
            {items.map((it, i) => (
              <option key={it.key} value={i}>
                {it.title}
              </option>
            ))}
          </select>
        </label>
        <ul className="explore-list">
          {items.map((it, i) => (
            <li key={it.key}>
              <button
                type="button"
                data-on={i === on}
                aria-pressed={i === on}
                onClick={() => setOn(i)}
                onFocus={() => setOn(i)}
                onMouseEnter={(e) => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setOn(i);
                  else e.preventDefault();
                }}
              >
                <span className="explore-dot" aria-hidden="true" />
                {it.title}
              </button>
            </li>
          ))}
        </ul>
        {/* Every choice's words share one cell, so the column is always as tall as the longest one and nothing shifts */}
        <div className="explore-details" aria-live="polite">
          {items.map((it, i) => (
            <div key={it.key} className="explore-detail" data-on={i === on} aria-hidden={i !== on}>
              <p className="explore-name">{it.title}</p>
              <p className="explore-text">{it.text}</p>
              <a className="explore-cta" href={it.href} tabIndex={i === on ? undefined : -1}>
                {it.cta}
              </a>
            </div>
          ))}
        </div>
        <figure className="frame dots explore-frame">
          {items.map((it, i) => (
            <img
              key={it.key}
              src={it.src}
              alt={i === on ? it.alt : ""}
              data-on={i === on}
              width={1600}
              height={1067}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          ))}
        </figure>
      </div>
    </section>
  );
}
