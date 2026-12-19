"use client";

import { useEffect, useRef, useState } from "react";
import { NotifyButton } from "./notify-button";

type Pkg = { name: string; text: string; note: string; alt: string };

// The three membership packages as framed panels side by side (an adaptation of the
// reactbits.dev Accordion Gallery). The panel under the pointer, or the one tapped or
// focused, opens wide; its photo settles and its details blur in. On a phone the panels
// stack and the open one grows taller.
const PICS = ["pkg-jar", "pkg-bike", "pkg-palm"] as const;

export function LabAccordion({ items, cta }: { items: readonly Pkg[]; cta: string }) {
  const [open, setOpen] = useState(0);
  const intent = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(intent.current), []);

  return (
    <ul className="wrap acc">
      {items.map((p, i) => {
        const on = open === i;
        const id = `pkg-${i}`;
        return (
          <li
            key={p.name}
            className="acc-panel"
            data-on={on}
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              window.clearTimeout(intent.current);
              intent.current = window.setTimeout(() => setOpen(i), 70);
            }}
            onPointerLeave={() => window.clearTimeout(intent.current)}
            onClick={() => setOpen(i)}
          >
            <figure className="acc-pic">
              <img
                src={`/img/${PICS[i]}.jpg`}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                width={900}
                height={1350}
                style={i === 1 ? { objectPosition: "50% 88%" } : undefined}
              />
            </figure>
            <div className="acc-card">
              <h3>
                <button
                  type="button"
                  className="acc-trigger"
                  aria-expanded={on}
                  aria-controls={id}
                  onClick={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                >
                  {p.name}
                </button>
              </h3>
              <div className="acc-body" id={id} inert={!on}>
                <div className="acc-inner">
                <p className="acc-for">{p.text}</p>
                <p className="acc-note">{p.note}</p>
                <NotifyButton
                  className="acc-cta"
                  where={`lab_${p.name}`}
                  label={cta}
                  prefill={{ mode: "join", interest: "lab" }}
                />
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
