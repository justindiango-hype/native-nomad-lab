import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { Loader } from "@/components/loader";
import { LandingAbout, LandingHero, LandingOffer, LandingOpening, LandingWaitlist } from "@/components/landing";

// Phase 1: the pre-opening landing page. The full homepage is in _phase2/home.tsx.
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <>
      <Loader />
      <LandingHero lang={lang} />
      <LandingOffer lang={lang} />
      <LandingAbout lang={lang} />
      <LandingOpening lang={lang} />
      <LandingWaitlist lang={lang} />
    </>
  );
}
