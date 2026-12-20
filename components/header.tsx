"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CartButton, CartDrawer } from "./cart";
import { copy } from "@/content/copy";
import { otherLocale, type Locale } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { withBase } from "@/lib/base";

export function Header({ lang }: { lang: Locale }) {
  const t = copy[lang];
  const other = otherLocale(lang);
  const pathname = usePathname() ?? `/${lang}/`;
  const switchHref = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`) || `/${other}/`;
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [past, setPast] = useState(false);
  const [open, setOpen] = useState(false);
  const [island, setIsland] = useState(false);
  const islandRef = useRef<HTMLDivElement>(null);
  const islandBtn = useRef<HTMLButtonElement>(null);
  const islandInner = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  // The island morphs by animating its panel to the measured size of the menu inside it
  useLayoutEffect(() => {
    const measure = () => {
      const el = islandInner.current;
      setSize(island && el ? { w: el.scrollWidth, h: el.scrollHeight } : { w: 0, h: 0 });
    };
    measure();
    if (!island) return;
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [island]);
  const base = withBase(`/${lang}/`);
  // The island fades away while reading down, so it never sits over a heading, and comes back on the first scroll up
  const islandShown = past && !open && (!hidden || island);

  useEffect(() => {
    let raf = 0;
    let last = window.scrollY;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        // Past the hero, the bar becomes a small glass pill
        const hero = document.querySelector<HTMLElement>(".hero");
        setPast(y > (hero ? hero.offsetHeight - 80 : 24));
        // Slides away while reading down, returns on the first scroll up
        if (Math.abs(y - last) > 6) setHidden(y > last && y > 240);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!past) setIsland(false);
  }, [past]);

  useEffect(() => {
    if (!island) return;
    const from = window.scrollY;
    const onScroll = () => Math.abs(window.scrollY - from) > 80 && setIsland(false);
    const onDown = (e: PointerEvent) => {
      if (!islandRef.current?.contains(e.target as Node)) setIsland(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsland(false);
      islandBtn.current?.focus();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [island]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const links = [
    ["courses/", t.nav.courses],
    ["membership-lab/", t.nav.lab],
    ["shop/", t.nav.shop],
    ["community/", t.nav.community],
    ["services/", t.nav.services],
    ["calendar/", t.nav.calendar],
    ["about/", t.nav.about],
  ] as const;

  const langSwitch = (
    <a
      className="lang-switch"
      href={withBase(switchHref)}
      hrefLang={other}
      lang={other}
      aria-label={t.lang.switchAria}
      onClick={() => track("language_switch", { to: other })}
    >
      <span aria-hidden="true">
        <span data-on={lang === "en"}>EN</span> | <span data-on={lang === "ar"}>AR</span>
      </span>
    </a>
  );

  return (
    <>
    <header className="site-header" data-scrolled={scrolled || open} data-hidden={hidden && !open} data-open={open} data-away={past && !open} inert={past && !open}>
      <div className="wrap bar">
        <a className="brand" href={base} aria-label={t.brand} onClick={() => setOpen(false)}>
          <span className="brand-mark" role="img" aria-label={t.brand} />
        </a>
        <nav className="nav" aria-label={t.nav.aria}>
          {links.map(([h, l]) => (
            <a key={h} href={`${base}${h}`}>
              {l}
            </a>
          ))}
        </nav>
        <div className="bar-actions">
          {langSwitch}
          <CartButton lang={lang} />
          <a className="btn btn--sm header-cta" href={`${base}book/`} onClick={() => track("cta_click", { where: "header" })}>
            {t.cta.early}
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.cta.close : t.cta.menu}
          </button>
        </div>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <nav className="wrap menu-nav" aria-label={t.nav.aria}>
          {links.map(([h, l]) => (
            <a key={h} href={`${base}${h}`} onClick={() => setOpen(false)}>
              {l}
            </a>
          ))}
          <a className="btn" href={`${base}book/`} onClick={() => setOpen(false)}>
            {t.cta.early}
          </a>
        </nav>
      </div>
    </header>

    {/* Past the hero only the wordmark stays, in a small glass island at the top.
        Clicking it morphs the island open to show the navigation. */}
    <div className="island" ref={islandRef} data-show={islandShown} data-open={island} inert={!islandShown}>
      <button
        ref={islandBtn}
        type="button"
        className="island-logo"
        aria-expanded={island}
        aria-controls="island-panel"
        aria-label={`${t.brand}, ${island ? t.cta.close : t.cta.menu}`}
        onClick={() => setIsland((v) => !v)}
      >
        <span className="logo" aria-hidden="true" />
      </button>
      <div className="island-panel" id="island-panel" inert={!island} style={{ width: size.w, height: size.h }}>
        <div className="island-inner" ref={islandInner}>
          <nav className="island-nav" aria-label={t.nav.aria}>
            {links.map(([h, l]) => (
              <a key={h} href={`${base}${h}`} onClick={() => setIsland(false)}>
                {l}
              </a>
            ))}
          </nav>
          <div className="island-actions">
            {langSwitch}
            <CartButton lang={lang} onOpen={() => setIsland(false)} />
            <a
              className="btn btn--sm island-cta"
              href={`${base}book/`}
              onClick={() => {
                setIsland(false);
                track("cta_click", { where: "island" });
              }}
            >
              {t.cta.early}
            </a>
          </div>
        </div>
      </div>
    </div>
    <CartDrawer lang={lang} />
    </>
  );
}
