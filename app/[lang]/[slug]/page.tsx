import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { copy } from "@/content/copy";
import { legal, legalKeys, pageKeys, pageUi, pages, type LegalKey, type PageKey } from "@/content/pages";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { Words } from "@/components/words";
import { AboutPage, CourseCards, JoinSection, PackageCards, ProgrammeCards } from "@/components/sections";
import { CalendarView } from "@/components/calendar-view";
import { NotifyButton } from "@/components/notify-button";
import type { FormSetup } from "@/components/join-form";
import { CheckoutSample, ProductGrid } from "@/components/cart";
import { withBase } from "@/lib/base";
import { BackHome } from "@/components/back-home";

// Placeholder pages for the full site, and placeholder legal pages. One route serves them all.
const slugs = [...pageKeys, ...legalKeys] as const;
type Slug = (typeof slugs)[number];
const isSlug = (v: string): v is Slug => (slugs as readonly string[]).includes(v);
const isLegal = (v: Slug): v is LegalKey => (legalKeys as readonly string[]).includes(v);

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isSlug(slug)) return {};
  const title = isLegal(slug) ? legal[lang][slug].title : pages[lang][slug].title;
  return {
    title: `${title} | ${copy[lang].brand}`,
    alternates: {
      canonical: `/${lang}/${slug}/`,
      languages: { en: `/en/${slug}/`, ar: `/ar/${slug}/`, "x-default": `/en/${slug}/` },
    },
  };
}

function LegalPage({ lang, slug }: { lang: Locale; slug: LegalKey }) {
  const t = legal[lang][slug];
  const u = pageUi[lang];
  return (
    <div className="wrap doc">
      <BackHome lang={lang} />
      <h1>{t.title}</h1>
      <p className="updated label">{u.updated}</p>
      {t.sections.map(([h, text]) => (
        <section key={h}>
          <h2>{h}</h2>
          <p>{text}</p>
        </section>
      ))}
    </div>
  );
}

function Extra({ lang, slug }: { lang: Locale; slug: PageKey }) {
  const p = pages[lang][slug];
  const u = pageUi[lang];
  const v = copy[lang].visit;
  if (slug === "courses") return <CourseCards lang={lang} />;
  if (slug === "membership-lab") return <PackageCards lang={lang} />;
  if (slug === "calendar") return <CalendarView lang={lang} />;
  if (slug === "community") return <ProgrammeCards lang={lang} />;
  if (slug === "shop") return <ProductGrid lang={lang} />;
  // Services: one photo card per service, each with an orange Enquire that opens the form below with that service chosen
  if (slug === "services")
    return (
      <ul className="lab-cards service-cards">
        {(p.items ?? []).map((it) => (
          <li key={it.name} className="lab-card">
            {it.img ? (
              <figure className="lab-card-pic">
                <img src={withBase(`/img/${it.img}.jpg`)} alt={it.alt ?? ""} width={1080} height={1350} loading="lazy" decoding="async" />
              </figure>
            ) : null}
            <h3>{it.name}</h3>
            <p>{it.text}</p>
            {it.topic ? (
              <NotifyButton className="btn lab-card-btn item-enquire" where={`service_${it.topic}`} label={u.enquire} prefill={{ mode: "enquiry", topic: it.topic }} />
            ) : null}
          </li>
        ))}
      </ul>
    );
  if (p.items)
    return (
      <ul className="placeholder-items">
        {p.items.map((it) => (
          <li key={it.name}>
            <h2 dir="auto">{it.name}</h2>
            <p>{it.text}</p>
            {/* Services: each block opens the one enquiry form below with its service chosen */}
            {it.topic ? (
              <NotifyButton className="btn btn--sm item-enquire" where={`service_${it.topic}`} label={u.enquire} prefill={{ mode: "enquiry", topic: it.topic }} />
            ) : null}
          </li>
        ))}
      </ul>
    );
  if (slug === "contact")
    return (
      <dl className="contacts">
        <div>
          <dt>{v.emailLabel}</dt>
          <dd>
            <a href="mailto:connect@nativenomadlab.com" dir="ltr">
              connect@nativenomadlab.com
            </a>
          </dd>
        </div>
        <div>
          <dt>{v.hoursLabel}</dt>
          <dd>{v.hours}</dd>
        </div>
        <div>
          <dt>{v.whatsappLabel}</dt>
          <dd>
            <a href={v.whatsappHref} target="_blank" rel="noopener" dir="ltr">
              {v.whatsapp}
            </a>
          </dd>
        </div>
      </dl>
    );
  if (slug === "book")
    return (
      <div className="placeholder-actions">
        <a className="btn" href={withBase(`/${lang}/courses/`)}>
          {u.bookCourse}
        </a>
        <a className="btn btn--quiet" href={withBase(`/${lang}/membership-lab/`)}>
          {u.bookLab}
        </a>
      </div>
    );
  if (slug === "checkout") return <CheckoutSample lang={lang} />;
  return null;
}

// The next step under each page (brief p.8 and p.11): before opening, the mailing list with the
// page's interest chosen, or the enquiry forms for services, private sessions and contact.
const forms: Partial<Record<PageKey, FormSetup>> = {
  courses: { interests: ["courses"] },
  "membership-lab": { interests: ["lab"] },
  community: { interests: ["community"] },
  calendar: { interests: ["calendar"] },
  "field-experiences": { interests: ["field"] },
  "gift-cards": { interests: ["courses", "lab"] },
  "private-sessions": { mode: "enquiry", topic: "private", only: true },
  contact: { mode: "enquiry", only: true },
};

function NextStep({ lang, slug }: { lang: Locale; slug: PageKey }) {
  if (slug === "services") {
    const items = (pages[lang].services.items ?? []).flatMap((it) => (it.topic ? [{ topic: it.topic, name: it.name }] : []));
    const topics = items.map((it) => it.topic);
    const topicNames = Object.fromEntries(items.map((it) => [it.topic, it.name]));
    return <JoinSection lang={lang} setup={{ mode: "enquiry", only: true, topics, topicSwitch: true, topicNames }} />;
  }
  const setup = forms[slug];
  return setup ? <JoinSection lang={lang} setup={setup} /> : null;
}

export default async function Placeholder({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isSlug(slug)) notFound();
  if (isLegal(slug)) return <LegalPage lang={lang} slug={slug} />;
  if (slug === "about") return <AboutPage lang={lang} />;
  const p = pages[lang][slug];
  const u = pageUi[lang];
  return (
    <>
    <section className="section pearl placeholder" aria-labelledby="page-title">
      <HeroBackdrop lead />
      <div className="wrap placeholder-body">
        <BackHome lang={lang} />
        <h1 id="page-title" data-blur-load>
          <Words text={p.title} />
        </h1>
        <p className="lead">{p.lead}</p>
        <Extra lang={lang} slug={slug} />
      </div>
    </section>
    <NextStep lang={lang} slug={slug} />
    </>
  );
}
