import { Words } from "./words";
import type { CSSProperties } from "react";
import { copy, type InterestKey } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { NotifyButton } from "./notify-button";
import { Explore, type ExploreItem } from "./explore";
import { JoinForm } from "./join-form";
import { HeroBackdrop } from "./hero-backdrop";
import { SeefMap } from "./seef-map";
import { LabAccordion } from "./lab-accordion";

const alt = {
  en: {
    door: "A carved wooden door under a scalloped arch in Al Seef",
    weave: "A palm leaf shadow across woven palm",
    courses: "A stone doorway leading into a shaded passage",
    lab: "A carved lattice screen with a courtyard behind it",
    shop: "A lantern-lit alley ending at a shopfront of paintings and objects",
    gather: "A lane in Al Seef with string lights overhead",
    services: "Carved wooden doors with an iron latch",
    calendar: "A wind tower against the sky",
    net: "Rope netting over still water",
    arcade: "A colonnade with a carved wooden door at its end",
  },
  ar: {
    door: "باب خشبي منحوت تحت قوس مزخرف في السيف",
    weave: "ظل سعفة نخيل على سعف منسوج",
    courses: "مدخل حجري يؤدي إلى ممر ظليل",
    lab: "شاشة خشبية منحوتة تظهر خلفها ساحة",
    shop: "زقاق تضيئه الفوانيس ينتهي بواجهة متجر فيها لوحات وقطع",
    gather: "زقاق في السيف تتدلى فوقه أضواء",
    services: "أبواب خشبية منحوتة بمزلاج حديدي",
    calendar: "برجيل أمام السماء",
    net: "شبكة حبال فوق ماء هادئ",
    arcade: "رواق أعمدة ينتهي بباب خشبي منحوت",
  },
} as const;
type Pic = keyof (typeof alt)["en"];
const file: Record<Pic, [string, number, number]> = {
  door: ["hero-door", 900, 1600],
  weave: ["weave", 900, 1600],
  courses: ["courses", 1066, 1600],
  lab: ["lab", 1066, 1600],
  shop: ["shop", 1066, 1600],
  gather: ["gather", 900, 1600],
  services: ["services", 1066, 1600],
  calendar: ["calendar", 900, 1600],
  net: ["net", 1066, 1600],
  arcade: ["arcade", 900, 1600],
};
const Pic = ({ lang, name, eager }: { lang: Locale; name: Pic; eager?: boolean }) => (
  <img
    src={`/img/${file[name][0]}.jpg`}
    width={file[name][1]}
    height={file[name][2]}
    alt={alt[lang][name]}
    loading={eager ? "eager" : "lazy"}
    decoding="async"
  />
);
const tileFor: Record<string, Pic> = {
  courses: "courses",
  lab: "lab",
  shop: "shop",
  community: "gather",
  services: "services",
  calendar: "calendar",
};
const iv = (n: number) => ({ "--i": n }) as CSSProperties;

export function Hero({ lang }: { lang: Locale }) {
  const t = copy[lang].hero;
  return (
    <section className="hero" aria-label={copy[lang].brand}>
      <HeroBackdrop lead />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>
            <span className="logo logo--hero" role="img" aria-label={copy[lang].brand} />
          </h1>
          <p className="tagline" data-blur-load>
            <Words text={t.words.join(" ")} />
          </p>
          <p className="hero-sub" data-blur-load style={{ ["--d" as string]: "0.35s" }}>
            <Words text={t.sub} />
          </p>
          <div className="hero-actions">
            <a className="btn" href="#join">
              {t.primary}
            </a>
          </div>
        </div>
        <figure className="frame dots hero-photo">
          <Pic lang={lang} name="door" eager />
        </figure>
      </div>
    </section>
  );
}

export function Statement({ lang }: { lang: Locale }) {
  const t = copy[lang].statement;
  return (
    <section className="section page-dots pearl statement" id="about" aria-labelledby="statement-title">
      <HeroBackdrop />
      <div className="wrap statement-grid">
        <figure className="frame dots">
          <Pic lang={lang} name="weave" />
          <figcaption className="series">{t.series}</figcaption>
        </figure>
        <div>
          <h2 id="statement-title" data-blur>
          <Words text={t.title} />
        </h2>
          <p className="lead">{t.body}</p>
          <p className="founder">{t.founder}</p>
        </div>
      </div>
    </section>
  );
}

export function Ways({ lang }: { lang: Locale }) {
  const t = copy[lang].ways;
  const items: ExploreItem[] = t.items.map((it) => ({
    key: it.key,
    title: it.title,
    text: it.text,
    src: `/img/bg-${tileFor[it.key]}.jpg`,
    alt: alt[lang][tileFor[it.key]],
    cta: it.key === "services" ? t.enquire : t.notify,
    prefill: it.key === "services" ? { mode: "enquiry", interest: "services" } : { mode: "join", interest: it.key as InterestKey },
    anchor: ["courses", "shop", "calendar"].includes(it.key),
  }));
  return <Explore title={t.title} items={items} />;
}

export function Lab({ lang }: { lang: Locale }) {
  const t = copy[lang].lab;
  return (
    <section className="section section--roasted pearl pearl--dark page-dots lab" id="lab" aria-labelledby="lab-title">
      <HeroBackdrop tone="roasted" />
      <div className="wrap lab-head">
        <h2 id="lab-title" data-blur>
          <Words text={copy[lang].nav.lab} />
        </h2>
        <p className="lead">{t.body}</p>
      </div>
      <LabAccordion items={t.packages} cta={t.cardCta} />
    </section>
  );
}

export function Community({ lang }: { lang: Locale }) {
  const t = copy[lang].community;
  const pics: Pic[] = ["gather", "net", "arcade"];
  return (
    <section className="section page-dots pearl community" id="community" aria-labelledby="community-title">
      <HeroBackdrop />
      <div className="wrap">
        <h2 id="community-title" data-blur>
          <Words text={t.title} />
        </h2>
        <ul className="strips">
          {t.items.map((p, i) => (
            <li key={p.name}>
              <span className="strip-img">
                <Pic lang={lang} name={pics[i]} />
              </span>
              <h3 dir="auto">{p.name}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <NotifyButton where="community_cta" label={t.cta} prefill={{ mode: "join", interest: "community" }} />
      </div>
    </section>
  );
}

export function Services({ lang }: { lang: Locale }) {
  const t = copy[lang].services;
  return (
    <section className="section section--dark pearl pearl--dark page-dots services" id="services" aria-labelledby="services-title">
      <HeroBackdrop tone="charcoal" />
      <div className="wrap split split--flip">
        <div>
          <h2 id="services-title" data-blur>
          <Words text={t.title} />
        </h2>
          <ul className="service-list">
            {t.items.map((s) => (
              <li key={s.key}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="note">{t.note}</p>
          <NotifyButton
            where="services_cta"
            label={t.cta}
            prefill={{ mode: "enquiry", interest: "services", topic: "bespoke" }}
          />
        </div>
        <figure className="frame dots">
          <Pic lang={lang} name="services" />
        </figure>
      </div>
    </section>
  );
}

export function JoinSection({ lang }: { lang: Locale }) {
  const t = copy[lang].join;
  return (
    <section className="section section--dark pearl pearl--dark page-dots join" id="join" aria-labelledby="join-title">
      <HeroBackdrop tone="charcoal" calm />
      <div className="wrap join-flow">
        <h2 id="join-title" data-blur>
          <Words text={t.title} />
        </h2>
        <p className="lead">{t.sub}</p>
        <JoinForm lang={lang} />
      </div>
    </section>
  );
}

export function Visit({ lang }: { lang: Locale }) {
  const t = copy[lang].visit;
  return (
    <section className="section page-dots pearl visit" id="visit" aria-labelledby="visit-title">
      <HeroBackdrop />
      <div className="wrap split">
        <div>
          <h2 id="visit-title" data-blur>
          <Words text={t.title} />
        </h2>
          <p className="lead">{t.body}</p>
          <dl className="contacts">
            <div>
              <dt>{t.emailLabel}</dt>
              <dd>
                <a href="mailto:connect@nativenomadlab.com" dir="ltr">
                  connect@nativenomadlab.com
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.instagramLabel}</dt>
              <dd>
                <a href="https://www.instagram.com/nativenomad.lab/" target="_blank" rel="noopener" dir="ltr">
                  @nativenomad.lab
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <SeefMap lang={lang} />
      </div>
    </section>
  );
}

export function Footer({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <span className="logo logo--foot" role="img" aria-label={t.brand} />
        <p>
          {t.footer.location}
          <br />
          <a href="mailto:connect@nativenomadlab.com" dir="ltr">
            connect@nativenomadlab.com
          </a>
        </p>
        <nav aria-label="Footer">
          <a href={`/${lang}/privacy/`}>{t.footer.privacy}</a>
          <a href="https://www.instagram.com/nativenomad.lab/" target="_blank" rel="noopener">
            Instagram
          </a>
        </nav>
        <small>© 2026 {t.footer.rights}</small>
      </div>
    </footer>
  );
}
