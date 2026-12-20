import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { copy } from "@/content/copy";
import { pageUi } from "@/content/pages";
import { isLocale } from "@/lib/i18n";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { Words } from "@/components/words";
import { withBase } from "@/lib/base";

// Page not found, in each language. The build copies it to out/en/404.html, out/ar/404.html and
// out/404.html: Cloudflare Pages serves the nearest 404.html above a missing address.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: `${pageUi[lang].notFound} | ${copy[lang].brand}`, robots: { index: false, follow: false } };
}

export default async function NotFoundPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const u = pageUi[lang];
  return (
    <section className="section page-dots pearl placeholder not-found" aria-labelledby="page-title">
      <HeroBackdrop lead />
      <div className="wrap placeholder-body">
        <h1 id="page-title" data-blur-load>
          <Words text={u.notFound} />
        </h1>
        <p className="lead">{u.notFoundLead}</p>
        <div className="placeholder-actions">
          <a className="btn btn--quiet" href={withBase(`/${lang}/`)}>
            {u.back}
          </a>
        </div>
      </div>
    </section>
  );
}
