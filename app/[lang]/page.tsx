import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { Loader } from "@/components/loader";
import { Hero, InstagramFeed, JoinSection, Statement, Upcoming, Visit, Ways } from "@/components/sections";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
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
