// The full site's homepage, kept for Phase 2 (folders starting with _ are not published).
// To bring the full site back: move [slug] up one level, use this as app/[lang]/page.tsx, and in
// layout.tsx use <Header lang={lang} /> without `landing` and Footer from components/sections.
import type { Locale } from "@/lib/i18n";
import { Loader } from "@/components/loader";
import { Hero, InstagramFeed, JoinSection, Statement, Upcoming, Visit, Ways } from "@/components/sections";

export function FullHome({ lang }: { lang: Locale }) {
  return (
    <>
      <Loader />
      <Hero lang={lang} />
      <Ways lang={lang} />
      <Upcoming lang={lang} />
      <Statement lang={lang} />
      <InstagramFeed lang={lang} />
      <JoinSection lang={lang} />
      <Visit lang={lang} />
    </>
  );
}
