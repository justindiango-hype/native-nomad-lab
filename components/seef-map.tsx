import type { Locale } from "@/lib/i18n";

// A placeholder for the artist's hand-painted map of Al Seef, drawn in the language of Al Sadu,
// the Emirati Bedouin weave: a woven border of triangles and stripes, the creek as a band of
// water with a woven wave, flat geometric barjeel wind towers, date palms, abras and a khatim
// star for north. It weaves itself in when the Visit section arrives, then lands on her circle
// and triangle at Al Seef, which opens Google Maps. Swap MAP_URL for the exact pin when it exists.
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Al+Seef+Dubai";

const L = {
  en: {
    creek: "DUBAI CREEK",
    deira: "DEIRA",
    fahidi: "AL FAHIDI",
    seef: "AL SEEF",
    place: "Al Seef, Dubai",
    open: "Open in Google Maps",
    aria: "Map of Al Seef on the Bur Dubai side of Dubai Creek, opposite Deira, drawn in the style of Al Sadu weaving",
  },
  ar: {
    creek: "خور دبي",
    deira: "ديرة",
    fahidi: "الفهيدي",
    seef: "السيف",
    place: "السيف، دبي",
    open: "افتح في خرائط Google",
    aria: "خريطة للسيف على ضفة بر دبي من خور دبي، مقابل ديرة، مرسومة بأسلوب نسيج السدو",
  },
};

const ROASTED = "#5b493b";
const CARAMEL = "#bb9e6c";
const ORANGE = "#b65a2e";
const SAND = "#e9ddcd";
const DUNE = "#ccc0a6";
const IVORY = "#f4eee3";
const BLUE = "#7c93a4";
const CHARCOAL = "#222014";

const CREEK = "M -20 92 C 140 140, 250 186, 360 262 S 560 404, 820 470";
const BANK_S = "M -10 140 C 130 186, 236 232, 334 308 S 548 452, 810 518";
const BANK_N = "M -10 44 C 160 92, 280 140, 390 218 S 586 360, 810 424";

// Barjeel wind towers: x, base y, height
const TOWERS: [number, number, number][] = [
  [132, 430, 58], [196, 418, 72], [262, 444, 50], [318, 404, 64], [214, 498, 44],
];
// Low courtyard houses
const HOUSES: [number, number, number, number][] = [
  [100, 444, 44, 30], [150, 470, 54, 26], [236, 458, 40, 28], [280, 486, 48, 24], [116, 500, 40, 24],
  [470, 110, 56, 30], [536, 96, 44, 34], [592, 120, 60, 28], [492, 160, 50, 26], [560, 166, 42, 30],
  [618, 168, 52, 26], [664, 118, 46, 30],
];
// Date palms: x, base y, scale
const PALMS: [number, number, number][] = [
  [80, 410, 1], [356, 476, 0.9], [446, 212, 0.85], [706, 184, 1],
];

const Tower = ({ x, y, h, i }: { x: number; y: number; h: number; i: number }) => (
  <g className="m-rise" style={{ animationDelay: `${2.1 + i * 0.09}s` }}>
    <rect x={x} y={y - h} width="26" height={h} fill={i % 2 ? CARAMEL : DUNE} />
    <rect x={x + 4} y={y - h - 14} width="18" height="16" fill={ROASTED} />
    <rect x={x + 7} y={y - h - 11} width="3" height="10" fill={IVORY} />
    <rect x={x + 12} y={y - h - 11} width="3" height="10" fill={IVORY} />
    <rect x={x + 17} y={y - h - 11} width="2" height="10" fill={IVORY} />
    <rect x={x + 9} y={y - 18} width="8" height="18" fill={ROASTED} />
  </g>
);

const Palm = ({ x, y, s, i }: { x: number; y: number; s: number; i: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="m-rise" style={{ animationDelay: `${2.5 + i * 0.1}s` }}>
      <rect x="-2.5" y="-44" width="5" height="44" fill={ROASTED} />
      {[-70, -40, -12, 12, 40, 70].map((a, k) => (
        <path key={a} d="M 0 -44 L -4 -72 L 4 -72 Z" fill={k % 2 ? CARAMEL : ROASTED} transform={`rotate(${a} 0 -44)`} />
      ))}
    </g>
  </g>
);

const Abra = ({ x, y, r, cls }: { x: number; y: number; r: number; cls: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <g className={cls}>
      <path d="M 0 0 L 40 0 L 34 8 L 6 8 Z" fill={ROASTED} />
      <rect x="10" y="-9" width="20" height="3" fill={CARAMEL} />
      <rect x="12" y="-6" width="2" height="6" fill={ROASTED} />
      <rect x="26" y="-6" width="2" height="6" fill={ROASTED} />
    </g>
  </g>
);

// Eight-point khatim star for north
const Khatim = () => (
  <g transform="translate(728 82)">
    <g className="m-label">
      <rect x="-12" y="-12" width="24" height="24" fill={CARAMEL} />
      <rect x="-12" y="-12" width="24" height="24" fill={CARAMEL} transform="rotate(45)" />
      <circle r="5.5" fill={IVORY} />
      <path d="M 0 -29 L 4 -21 L -4 -21 Z" fill={ROASTED} />
    </g>
  </g>
);

const band = (id: string) => (
  <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse" patternTransform={id.endsWith("v") ? "rotate(90)" : undefined}>
    <rect width="24" height="24" fill={IVORY} />
    <rect width="24" height="3" fill={ROASTED} />
    <rect y="21" width="24" height="3" fill={ROASTED} />
    <path d="M 0 21 L 6 9 L 12 21 Z" fill={ORANGE} />
    <path d="M 12 21 L 18 9 L 24 21 Z" fill={CARAMEL} />
    <path d="M 6 3 L 12 12 L 18 3 Z" fill={ROASTED} />
  </pattern>
);

export function SeefMap({ lang }: { lang: Locale }) {
  const t = L[lang];
  const caps = lang === "ar" ? 0 : 3;
  return (
    <figure className="frame dots seef-map">
      <div className="seef-canvas">
        <svg viewBox="0 0 800 560" role="img" aria-label={t.aria} direction="ltr">
          <defs>
            {band("sadu-band")}
            {band("sadu-band-v")}
            <pattern id="sadu-wave" width="28" height="14" patternUnits="userSpaceOnUse">
              <path d="M 0 10 L 7 4 L 14 10 L 21 4 L 28 10" fill="none" stroke="#a9bcc8" strokeWidth="2" />
            </pattern>
            <pattern id="sadu-diamond" width="30" height="30" patternUnits="userSpaceOnUse">
              <rect width="30" height="30" fill={SAND} />
              <path d="M 15 9 L 21 15 L 15 21 L 9 15 Z" fill={DUNE} opacity="0.55" />
            </pattern>
          </defs>

          <rect width="800" height="560" fill={IVORY} />

          {/* land: Bur Dubai below the creek, Deira above */}
          <g className="m-wash">
            <path d="M 24 140 C 150 182, 250 228, 340 300 S 560 450, 776 512 L 776 536 L 24 536 Z" fill="url(#sadu-diamond)" />
            <path d="M 24 24 L 776 24 L 776 410 C 590 350, 470 250, 380 196 S 160 84, 24 40 Z" fill="url(#sadu-diamond)" />
          </g>

          {/* the creek: a band of water with a woven wave */}
          <path className="m-creek" pathLength={1} d={CREEK} fill="none" stroke={BLUE} strokeWidth="92" />
          <path className="m-creek m-creek--light" pathLength={1} d={CREEK} fill="none" stroke="url(#sadu-wave)" strokeWidth="80" />

          {/* stitched banks */}
          <g fill="none" stroke={ROASTED} strokeWidth="3">
            <path className="m-line" pathLength={1} d={BANK_S} />
            <path className="m-line" pathLength={1} d={BANK_N} />
          </g>
          <g className="m-label" fill="none" stroke={IVORY} strokeWidth="1.5" strokeDasharray="5 7">
            <path d={BANK_S} />
            <path d={BANK_N} />
          </g>

          {/* Al Seef promenade along the water */}
          <path className="m-walk" pathLength={1} d="M 150 176 C 228 214, 298 266, 356 316 S 466 406, 560 438" fill="none" stroke={CARAMEL} strokeWidth="5" />

          {/* houses, wind towers and palms */}
          {HOUSES.map(([x, y, w, h], i) => (
            <g key={i} className="m-block" style={{ animationDelay: `${1.6 + i * 0.05}s` }}>
              <rect x={x} y={y} width={w} height={h} fill={i % 3 === 0 ? DUNE : IVORY} />
              <rect x={x + w / 2 - 4} y={y + h - 11} width="8" height="11" fill={ROASTED} />
            </g>
          ))}
          {TOWERS.map(([x, y, h], i) => (
            <Tower key={i} x={x} y={y} h={h} i={i} />
          ))}
          {PALMS.map(([x, y, s], i) => (
            <Palm key={i} x={x} y={y} s={s} i={i} />
          ))}

          {/* abras crossing */}
          <Abra x={420} y={292} r={26} cls="m-abra" />
          <Abra x={226} y={170} r={22} cls="m-abra m-abra--2" />

          {/* labels */}
          <g className="m-label" fill={ROASTED} fontSize="13" fontWeight="500" letterSpacing={caps}>
            <text x="618" y="424" transform="rotate(17 618 424)" fill={IVORY}>
              {t.creek}
            </text>
            <text x="520" y="236">{t.deira}</text>
            <text x="92" y="384">{t.fahidi}</text>
          </g>

          <Khatim />

          {/* her circle and triangle mark Al Seef */}
          <g className="m-pin">
            <circle className="m-ring" cx="356" cy="318" r="17" fill="none" stroke={ORANGE} strokeWidth="2" />
            <circle cx="356" cy="318" r="8" fill={ORANGE} />
            <path d="M 356 286 L 364 300 L 348 300 Z" fill={CHARCOAL} />
            <text x="378" y="350" fill={ROASTED} fontSize="15" fontWeight="600" letterSpacing={caps}>
              {t.seef}
            </text>
          </g>

          {/* the woven Sadu border, last so it frames everything */}
          <g className="m-weave">
            <rect x="0" y="0" width="800" height="24" fill="url(#sadu-band)" />
            <rect x="0" y="536" width="800" height="24" fill="url(#sadu-band)" transform="rotate(180 400 548)" />
            <rect x="0" y="0" width="24" height="560" fill="url(#sadu-band-v)" />
            <rect x="776" y="0" width="24" height="560" fill="url(#sadu-band-v)" transform="rotate(180 788 280)" />
          </g>
        </svg>

        <a className="seef-card" href={MAP_URL} target="_blank" rel="noopener">
          <span className="seef-place">{t.place}</span>
          <span className="seef-open">{t.open}</span>
        </a>
      </div>
    </figure>
  );
}
