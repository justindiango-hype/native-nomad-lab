"use client";

import { useEffect, useRef, useState } from "react";
import Iridescence from "./iridescence";

// Pearl-like iridescent glow (reactbits.dev Iridescence), tuned to the gold-on-pearl wordmark
// in the brand file. Rests when the visitor asks for reduced motion.
const TONES = {
  pearl: [1, 1, 1],
  roasted: [0.357, 0.286, 0.231],
  charcoal: [0.2, 0.188, 0.122],
} as const;

// lead: the hero, drawn at once and at full frame rate. Every other section starts its
// shader only when it comes within a screen of view, and drifts at 30 frames a second.
// calm: shallower folds and a slower drift, for a section that should sit quietly behind a form.
export function HeroBackdrop({
  tone = "pearl",
  calm = false,
  lead = false,
}: {
  tone?: keyof typeof TONES;
  calm?: boolean;
  lead?: boolean;
}) {
  const [still, setStill] = useState(false);
  const [near, setNear] = useState(lead);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(q.matches);
    const on = () => setStill(q.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (near || !ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near]);

  return (
    <div ref={ref} className="hero-bg" data-tone={tone} aria-hidden="true">
      {near && (
        <Iridescence
          color={[...TONES[tone]] as [number, number, number]}
          speed={calm ? 0.22 : 0.4}
          depth={calm ? 0.5 : 2.2}
          amplitude={0.03}
          scale={1}
          detail={5}
          warp={1}
          saturation={1}
          brightness={1}
          contrast={1}
          stir={0.25}
          sheen={0.15}
          clickSwirl={false}
          grain={0}
          opacity={1}
          resolution={lead ? 0.8 : 0.5}
          fps={lead ? 60 : 30}
          paused={still}
        />
      )}
    </div>
  );
}
