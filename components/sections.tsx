import { Words } from "./words";
import type { CSSProperties } from "react";
import { copy } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { Explore, type ExploreItem } from "./explore";
import { JoinForm, type FormSetup } from "./join-form";
import { NotifyButton } from "./notify-button";
import { HeroBackdrop } from "./hero-backdrop";
import { InstagramGrid, type Post } from "./instagram-grid";
import { about, community, courses, legal, pageUi, pages } from "@/content/pages";
import { BackHome } from "./back-home";
import { SeefMap } from "./seef-map";
import { withBase } from "@/lib/base";

const alt = {
  en: {
    door: "A carved wooden door under a scalloped arch in Al Seef",
    weave: "Bowls of resin, citrus peel and wood chips beside a vial",
    courses: "A teaching table set with vials, blotter strips and notebooks",
    lab: "A perfumery studio with four workstations along a wooden bench",
    full: "A bench of vials, used blotter strips and a finished bottle",
    shop: "A small amber bottle on a stone ledge",
    gather: "A perfume bottle, an open sketchbook, a clay pot and a roll of fabric on a table",
    services: "Glass beakers and vials of perfume concentrate on a ledge",
    calendar: "Perfume bottles and blotter strips spaced along a stone plinth",
    net: "Four small bottles in a row, each a shade deeper",
    arcade: "A workbench with a scale, beakers and a pipette on linen",
  },
  ar: {
    door: "باب خشبي منحوت تحت قوس مزخرف في السيف",
    weave: "أوعية فيها راتنج وقشر حمضيات ورقائق خشب بجانب قارورة",
    courses: "طاولة تعليم عليها قوارير وشرائط اختبار ودفاتر",
    lab: "استوديو عطور فيه أربع محطات عمل على طاولة خشبية",
    full: "طاولة عليها قوارير وشرائط اختبار مستعملة وزجاجة مكتملة",
    shop: "زجاجة كهرمانية صغيرة على حافة حجرية",
    gather: "زجاجة عطر ودفتر رسم مفتوح وإناء فخاري ولفة قماش على طاولة",
    services: "أكواب وقوارير زجاجية فيها مركّزات عطرية على حافة",
    calendar: "زجاجات عطر وشرائط اختبار على قاعدة حجرية طويلة",
    net: "أربع زجاجات صغيرة في صف، كل واحدة أغمق قليلًا من التي قبلها",
    arcade: "طاولة عمل عليها ميزان وأكواب وماصة على قماش كتان",
  },
} as const;
type Pic = keyof (typeof alt)["en"];
const file: Record<Pic, [string, number, number]> = {
  door: ["hero-door", 900, 1600],
  weave: ["lab-materials", 1080, 1350],
  courses: ["course-intro", 1080, 1350],
  lab: ["lab-studio", 1080, 1350],
  shop: ["shop/amber", 1080, 1350],
  gather: ["community-between-notes", 1080, 1350],
  services: ["service-compounding", 1080, 1350],
  calendar: ["event-exhibition", 1080, 1350],
  net: ["course-series", 1080, 1350],
  full: ["course-full", 1080, 1350],
  arcade: ["course-half", 1080, 1350],
};
const Pic = ({ lang, name, eager }: { lang: Locale; name: Pic; eager?: boolean }) => (
  <img
    src={withBase(`/img/${file[name][0]}.jpg`)}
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
            <a className="btn" href={withBase(`/${lang}/book/`)}>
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
    <section className="section section--roasted pearl pearl--dark statement" id="about" aria-labelledby="statement-title">
      <HeroBackdrop tone="roasted" />
      <div className="wrap statement-grid">
        <figure className="frame dots">
          <Pic lang={lang} name="weave" />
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
    src: withBase(`/img/${file[tileFor[it.key]][0]}.jpg`),
    alt: alt[lang][tileFor[it.key]],
    cta: it.go,
    href: withBase(`/${lang}/${it.href}/`),
    anchor: it.key !== "lab",
  }));
  return <Explore title={t.title} items={items} />;
}

// Brief p.7: clean three-column cards with a clear Book button, as in the Rouge reference
export function PackageCards({ lang }: { lang: Locale }) {
  const t = copy[lang].lab;
  return (
    <ul className="lab-cards">
      {t.packages.map((p, i) => (
        <li key={p.name} className="lab-card">
          <figure className="lab-card-pic">
            <img
              src={withBase(`/img/${["lab-studio", "pkg-nomad", "pkg-daypass"][i]}.jpg`)}
              alt={p.alt}
              width={900}
              height={1350}
              loading="lazy"
              decoding="async"
              style={i === 1 ? { objectPosition: "50% 80%" } : undefined}
            />
          </figure>
          <h3>
            {p.name}
            {"length" in p && p.length ? <span className="lab-card-length"> {p.length}</span> : null}
          </h3>
          {p.text ? <p>{p.text}</p> : null}
          {/* Before opening, booking lab time starts with the sign-up form further down this page */}
          <NotifyButton className="btn lab-card-btn" where={`lab_${i}`} label={t.cardCta} prefill={{ mode: "join", interest: "lab" }} />
        </li>
      ))}
    </ul>
  );
}

// About (brief p.2 and p.8): what the Lab is, then the founder on Roasted, then the visit details.
// Light and dark sections alternate, and each one fills the screen.
export function AboutPage({ lang }: { lang: Locale }) {
  const p = pages[lang].about;
  const t = about[lang];
  return (
    <>
      <section className="section pearl placeholder about-intro" aria-labelledby="page-title">
        <HeroBackdrop lead />
        <div className="wrap placeholder-body">
          <BackHome lang={lang} />
          <div className="about-intro-grid">
            <div>
              <h1 id="page-title" data-blur-load>
                <Words text={p.title} />
              </h1>
              <p className="lead">{p.lead}</p>
              <p className="about-body">{t.body}</p>
            </div>
            <figure className="frame dots about-frame">
              <Pic lang={lang} name="lab" eager />
            </figure>
          </div>
        </div>
      </section>
      {/* The founder. The photo is a stand-in from her Al Seef set: replace public/img/founder.jpg with her portrait,
          and its alt text in content/pages.ts */}
      <section className="section section--roasted pearl pearl--dark about-founder" aria-labelledby="about-founder-title">
        <HeroBackdrop tone="roasted" />
        <div className="wrap about-founder-grid">
          <figure className="frame dots about-frame">
            <img src={withBase("/img/founder.jpg")} alt={t.founderAlt} width={900} height={1600} loading="lazy" decoding="async" />
          </figure>
          <div>
            <p className="about-role">{t.founderRole}</p>
            <h2 id="about-founder-title" data-blur>
              <Words text={t.founderName} />
            </h2>
            <p className="lead about-themes">{t.themes}</p>
          </div>
        </div>
      </section>
      <Visit lang={lang} />
    </>
  );
}

// Brief p.9, Community: the three programmes, each with its next session and a Book button.
// Before opening, Book leads to the sign-up further down the page with Community chosen.
export function ProgrammeCards({ lang }: { lang: Locale }) {
  const t = community[lang];
  return (
    <ul className="lab-cards programme-cards">
      {t.programmes.map((p, i) => (
        <li key={p.key} className="lab-card">
          <figure className="lab-card-pic">
            <img src={withBase(`/img/${p.img}.jpg`)} alt={p.alt} width={900} height={1600} loading="lazy" decoding="async" />
          </figure>
          <h3 dir="auto">{p.name}</h3>
          <p>{p.text}</p>
          {p.next ? (
            <dl className="programme-next">
              <dt>{t.nextLabel}</dt>
              <dd>{p.next}</dd>
            </dl>
          ) : null}
          <NotifyButton className="btn lab-card-btn" where={`programme_${i}`} label={copy[lang].lab.cardCta} prefill={{ mode: "join", interest: "community" }} />
        </li>
      ))}
    </ul>
  );
}

// Brief p.9, Courses: one card per course format, each with a Book button, and private sessions by enquiry.
// Before opening, Book leads to the sign-up further down the page with Courses chosen.
export function CourseCards({ lang }: { lang: Locale }) {
  const t = courses[lang];
  const u = pageUi[lang];
  return (
    <>
      <ul className="lab-cards course-cards">
        {t.formats.map((f, i) => (
          <li key={f.key} className="lab-card course-card">
            <figure className="lab-card-pic">
              <img src={withBase(`/img/${f.img}.jpg`)} alt={alt[lang][f.pic]} width={900} height={1350} loading="lazy" decoding="async" />
            </figure>
            <h3>{f.name}</h3>
            {f.note ? <p>{f.note}</p> : null}
            {f.length ? <p className="course-length">{f.length}</p> : null}
            <NotifyButton className="btn lab-card-btn" where={`course_${i}`} label={copy[lang].lab.cardCta} prefill={{ mode: "join", interest: "courses" }} />
          </li>
        ))}
      </ul>
      <div className="course-private">
        <h2>{t.privateTitle}</h2>
        <p>{t.privateText}</p>
        <a className="btn btn--quiet btn--sm" href={withBase(`/${lang}/private-sessions/`)}>
          {u.enquire}
        </a>
      </div>
    </>
  );
}

// Brief p.8: the next three upcoming courses and events. Sample entries until the first dates are set.
export function UpcomingCards({ lang }: { lang: Locale }) {
  const t = copy[lang].upcoming;
  return (
    <ul className="upcoming-cards">
      {t.items.map((it) => (
        <li key={it.title} className="upcoming-card">
          <figure className="upcoming-pic">
            <img src={withBase(`/img/${it.img}.jpg`)} alt={it.alt} width={1600} height={1067} loading="lazy" decoding="async" />
          </figure>
          <p className="upcoming-type">
            <span className="upcoming-dot" aria-hidden="true" />
            {it.type}
          </p>
          <h3>{it.href ? <a className="card-link" href={withBase(`/${lang}/${it.href}/`)}>{it.title}</a> : it.title}</h3>
          <p className="upcoming-note">{it.note}</p>
          <dl className="upcoming-meta">
            <dd>{it.date}</dd>
            <dd>{it.place}</dd>
          </dl>
        </li>
      ))}
    </ul>
  );
}

export function Upcoming({ lang }: { lang: Locale }) {
  const t = copy[lang].upcoming;
  return (
    <section className="section pearl upcoming" id="upcoming" aria-labelledby="upcoming-title">
      <HeroBackdrop />
      <div className="wrap">
        <h2 id="upcoming-title" data-blur>
          <Words text={t.title} />
        </h2>
        <UpcomingCards lang={lang} />
        <a className="link upcoming-link" href={withBase(`/${lang}/calendar/`)}>
          {t.cta}
        </a>
      </div>
    </section>
  );
}

// Brief p.8: an Instagram feed block. Her saved posts show first; the live feed replaces them once connected.
export function InstagramFeed({ lang }: { lang: Locale }) {
  const t = copy[lang].instagram;
  const saved: Post[] = t.posts.map((p, i) => ({ id: p.id, src: withBase(`/img/ig/post-${i + 1}.jpg`), href: `https://www.instagram.com/p/${p.id}/`, alt: p.alt }));
  return (
    <section className="section pearl instagram" id="instagram" aria-labelledby="instagram-title">
      <HeroBackdrop />
      <div className="wrap">
        <h2 id="instagram-title" data-blur>
          <bdi dir="ltr">
            <Words text={t.title} />
          </bdi>
        </h2>
        <InstagramGrid saved={saved} />
        <a className="link ig-link" href="https://www.instagram.com/nativenomad.lab/" target="_blank" rel="noopener">
          {t.cta}
        </a>
      </div>
    </section>
  );
}

// The sign-up section. On other pages it opens set up for that page: the mailing list with the
// page's interest chosen, or an enquiry. The id stays "join" so links and Book buttons land on it.
export function JoinSection({ lang, setup }: { lang: Locale; setup?: FormSetup }) {
  const t = copy[lang].join;
  const title = setup?.mode === "enquiry" ? t.enquiryTitle : t.title;
  return (
    <section className="section section--dark pearl pearl--dark join" id="join" aria-labelledby="join-title">
      <HeroBackdrop tone="charcoal" calm />
      <div className="wrap join-flow">
        <h2 id="join-title" data-blur>
          <Words text={title} />
        </h2>
        <JoinForm lang={lang} setup={setup} />
      </div>
    </section>
  );
}

export function Visit({ lang }: { lang: Locale }) {
  const t = copy[lang].visit;
  return (
    <section className="section pearl visit" id="visit" aria-labelledby="visit-title">
      <HeroBackdrop />
      <div className="wrap split">
        <div>
          <h2 id="visit-title" data-blur>
          <Words text={t.title} />
        </h2>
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
              <dt>{t.hoursLabel}</dt>
              <dd>{t.hours}</dd>
            </div>
            <div>
              <dt>{t.whatsappLabel}</dt>
              <dd>
                <a href={t.whatsappHref} target="_blank" rel="noopener" dir="ltr">
                  {t.whatsapp}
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
  const p = pages[lang];
  const l = legal[lang];
  const u = pageUi[lang];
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
        <nav aria-label={u.footerMore} className="footer-links">
          <a href={withBase(`/${lang}/contact/`)}>{p.contact.title}</a>
          <a href={withBase(`/${lang}/private-sessions/`)}>{p["private-sessions"].title}</a>
          <a href={withBase(`/${lang}/gift-cards/`)}>{p["gift-cards"].title}</a>
          <a href={withBase(`/${lang}/field-experiences/`)}>{p["field-experiences"].title}</a>
          <a href={withBase(`/${lang}/account/`)}>{p.account.title}</a>
          <a href="https://www.instagram.com/nativenomad.lab/" target="_blank" rel="noopener">
            Instagram
          </a>
        </nav>
        <nav aria-label={u.footerLegal} className="footer-links">
          <a href={withBase(`/${lang}/privacy/`)}>{t.footer.privacy}</a>
          <a href={withBase(`/${lang}/terms/`)}>{l.terms.title}</a>
          <a href={withBase(`/${lang}/cancellations/`)}>{l.cancellations.title}</a>
          <a href={withBase(`/${lang}/shipping/`)}>{l.shipping.title}</a>
        </nav>
        <small>© 2026 {t.footer.rights}</small>
      </div>
    </footer>
  );
}
