import type { Locale } from "@/lib/i18n";
import { copy } from "@/content/copy";
import { landing } from "@/content/landing";
import { withBase } from "@/lib/base";
import { HeroBackdrop } from "./hero-backdrop";
import { WaitlistForm } from "./waitlist-form";
import { Words } from "./words";

// Phase 1: the pre-opening landing page. Pearl and Roasted grounds alternate down the page.
const INSTAGRAM = "https://www.instagram.com/nativenomad.lab/";
const wide = new Set(["door", "steps"]); // 533px wide; the others are 450px

function Photo({ img, alt }: { img: string; alt: string }) {
  return (
    <img
      src={withBase(`/img/landing/${img}.jpg`)}
      alt={alt}
      width={wide.has(img) ? 533 : 450}
      height={800}
      data-photo={img}
      loading="lazy"
      decoding="async"
    />
  );
}

// The four marks from the wall at Al Seef, the loader's exact shapes (components/loader.tsx), small, in the three spots the supplied page has them
function Marks() {
  return (
    <svg className="small-marks" viewBox="6 6 488 84" width="93" height="16" aria-hidden="true">
      <path d="M50 6 L94 90 H6 Z" fill="currentColor" />
      <path d="M146 6 H234 L190 90 Z" fill="currentColor" />
      <path d="M330 8 L372 88 H288 Z" fill="none" stroke="currentColor" strokeWidth="7" />
      <circle cx="470" cy="62" r="24" fill="currentColor" />
    </svg>
  );
}

export function LandingHero({ lang }: { lang: Locale }) {
  const t = landing[lang].hero;
  return (
    <section className="hero landing-hero" aria-labelledby="hero-title">
      <HeroBackdrop lead />
      <div className="wrap">
        <span className="logo hero-wordmark" role="img" aria-label={copy[lang].brand} />
        <div className="hero-copy">
          <h1 id="hero-title" data-blur-load>
            <Words text={t.title} />
          </h1>
          {t.second ? (
            <p className="landing-second" lang="ar" dir="rtl" data-blur-load style={{ ["--d" as string]: "0.3s" }}>
              <Words text={t.second} />
            </p>
          ) : null}
          <p className="hero-sub" data-blur-load style={{ ["--d" as string]: "0.35s" }}>
            <Words text={t.sub} />
          </p>
          <p className="landing-when" data-blur-load style={{ ["--d" as string]: "0.6s" }}>
            <Words text={t.opening} />
          </p>
          <div className="hero-actions">
            <a className="btn" href="#waitlist">
              {t.primary}
            </a>
            <a className="link" href={INSTAGRAM} target="_blank" rel="noopener">
              {t.follow}
            </a>
          </div>
          <Marks />
        </div>
      </div>
    </section>
  );
}

export function LandingOffer({ lang }: { lang: Locale }) {
  const t = landing[lang].offer;
  return (
    <section className="section section--roasted pearl pearl--dark" aria-labelledby="offer-title">
      <HeroBackdrop tone="roasted" />
      <div className="wrap">
        <h2 id="offer-title" data-blur>
          <Words text={t.title} />
        </h2>
        <ul className="offer-cards">
          {t.items.map((it) => (
            <li key={it.img} className="frame offer-card">
              <Photo img={it.img} alt={it.alt} />
              <div className="offer-words">
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LandingAbout({ lang }: { lang: Locale }) {
  const t = landing[lang].about;
  return (
    <section className="section pearl" aria-labelledby="about-title">
      <HeroBackdrop />
      <div className="wrap split">
        <div>
          <h2 id="about-title" data-blur>
            <Words text={t.title} />
          </h2>
          <hr className="about-line" />
          <p className="lead">{t.body}</p>
        </div>
        <div className="tall-photos">
          {t.photos.map((p) => (
            <figure key={p.img} className="frame">
              <Photo img={p.img} alt={p.alt} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingOpening({ lang }: { lang: Locale }) {
  const t = landing[lang].opening;
  return (
    <section className="section section--roasted pearl pearl--dark landing-opening" aria-labelledby="opening-title">
      <HeroBackdrop tone="roasted" />
      <div className="wrap">
        <h2 id="opening-title" data-blur>
          <Words text={t.title} />
        </h2>
        <p className="opening-date" data-blur>
          <Words text={t.date} />
        </p>
        <Marks />
        <div className="lead opening-lines">
          {t.body.split("\n").map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingWaitlist({ lang }: { lang: Locale }) {
  const t = landing[lang].waitlist;
  return (
    <section className="section pearl landing-waitlist" id="waitlist" aria-labelledby="waitlist-title">
      <HeroBackdrop />
      <div className="wrap split">
        <div>
          <h2 id="waitlist-title" data-blur>
            <Words text={t.title} />
          </h2>
          <p className="lead">{t.body}</p>
          <WaitlistForm lang={lang} />
        </div>
        <dl className="contacts">
          <div>
            <dt>{t.visit.label}</dt>
            <dd>{t.visit.main}</dd>
            <dd className="contact-note">{t.visit.note}</dd>
          </div>
          <div>
            <dt>{t.write.label}</dt>
            <dd>
              <a href="mailto:connect@nativenomadlab.com" dir="ltr">
                connect@nativenomadlab.com
              </a>
            </dd>
            <dd className="contact-note">{t.write.note}</dd>
          </div>
          <div>
            <dt>{t.follow.label}</dt>
            <dd>
              <a href={INSTAGRAM} target="_blank" rel="noopener" dir="ltr">
                @nativenomad.lab
              </a>
            </dd>
            <dd className="contact-note">{t.follow.note}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function LandingFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="site-footer landing-footer">
      <div className="wrap">
        <span className="logo logo--foot" role="img" aria-label={copy[lang].brand} />
        <Marks />
        <p>{landing[lang].footer}</p>
      </div>
    </footer>
  );
}
