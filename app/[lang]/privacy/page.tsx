import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { copy } from "@/content/copy";
import { isLocale, locales } from "@/lib/i18n";
import { withBase } from "@/lib/base";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: `${copy[lang].privacyPage.title} | ${copy[lang].brand}`,
    alternates: {
      canonical: `/${lang}/privacy/`,
      languages: { en: "/en/privacy/", ar: "/ar/privacy/", "x-default": "/en/privacy/" },
    },
  };
}

export default async function Privacy({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = copy[lang].privacyPage;
  return (
    <div className="wrap doc">
      <a className="link back back--top" href={withBase(`/${lang}/`)}>
        {t.back}
      </a>
      <h1>{t.title}</h1>
      <p className="updated label">{t.updated}</p>
      {t.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          <p>{s.p}</p>
        </section>
      ))}
      <section>
        <h2>{t.analytics.h}</h2>
        <p>{process.env.NEXT_PUBLIC_GA_ID ? t.analytics.google : t.analytics.cookieless}</p>
      </section>
    </div>
  );
}
