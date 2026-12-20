import { pageUi } from "@/content/pages";
import type { Locale } from "@/lib/i18n";
import { withBase } from "@/lib/base";

// The way back at the top of every inner page: an arrow and "Home", at reading size.
export function BackHome({ lang }: { lang: Locale }) {
  return (
    <a className="back--top" href={withBase(`/${lang}/`)}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
      {pageUi[lang].home}
    </a>
  );
}
