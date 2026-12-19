"use client";

import { useEffect, useRef, useState } from "react";
import { NotifyButton, type Prefill } from "./notify-button";
import { Words } from "./words";

export type ExploreItem = {
  key: string;
  title: string;
  text: string;
  src: string;
  alt: string;
  cta: string;
  prefill: Prefill;
  anchor?: boolean;
};

// Six choices over a full-bleed photograph. Choosing one swaps the photograph and the words.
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

  // Depth: the photograph leans toward the pointer, or toward a tap on touch screens, then settles.
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;
    let release = 0;

    const draw = () => {
      // Ease toward the target each frame, so the photo follows with weight instead of snapping
      now.x += (target.x - now.x) * 0.07;
      now.y += (target.y - now.y) * 0.07;
      bg.style.transform =
        `perspective(1400px) rotateY(${(now.x * 2.4).toFixed(3)}deg) rotateX(${(-now.y * 1.8).toFixed(3)}deg) ` +
        `translate3d(${(-now.x * 22).toFixed(2)}px, ${(-now.y * 16).toFixed(2)}px, 0) scale(1.1)`;
      if (Math.abs(target.x - now.x) > 0.001 || Math.abs(target.y - now.y) > 0.001) {
        frame = requestAnimationFrame(draw);
      } else {
        frame = 0;
      }
    };
    const aim = (clientX: number, clientY: number) => {
      const r = section.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1));
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const settle = () => {
      target.x = 0;
      target.y = 0;
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") aim(e.clientX, e.clientY);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      aim(e.clientX, e.clientY);
      window.clearTimeout(release);
      release = window.setTimeout(settle, 1100);
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", settle);
    section.addEventListener("pointerdown", onDown);
    draw();
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", settle);
      section.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(frame);
      window.clearTimeout(release);
    };
  }, []);

  const item = items[on];

  return (
    <section ref={sectionRef} className="explore page-dots" id="explore" aria-labelledby="ways-title">
      {items.map((it) => (
        <span key={it.key} id={it.anchor ? it.key : undefined} className="explore-anchor" />
      ))}
      <div ref={bgRef} className="explore-bg" aria-hidden="false">
        {items.map((it, i) => (
          <img
            key={it.key}
            src={it.src}
            alt={i === on ? it.alt : ""}
            data-on={i === on}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        ))}
      </div>
      <div className="explore-shade" aria-hidden="true" />
      <div className="wrap explore-grid">
        <h2 id="ways-title" data-blur>
          <Words text={title} />
        </h2>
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
        <div className="explore-detail" key={item.key} aria-live="polite">
          <p className="explore-name">{item.title}</p>
          <p className="explore-text">{item.text}</p>
          <NotifyButton className="explore-cta" where={`explore_${item.key}`} label={item.cta} prefill={item.prefill} />
        </div>
      </div>
    </section>
  );
}
