import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Lexend_Exa, Noto_Naskh_Arabic, Readex_Pro } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { copy } from "@/content/copy";
import { INDEXABLE, SITE_URL, dirOf, isLocale, locales, type Locale } from "@/lib/i18n";
import { Header } from "@/components/header";
import { RevealController } from "@/components/reveal";
import { LandingFooter } from "@/components/landing";
import { landing } from "@/content/landing";
import { BackToTop } from "@/components/back-to-top";
import { pageUi } from "@/content/pages";
import { BASE_PATH, withBase } from "@/lib/base";

// Website text font (brief p.3: the designer proposes a clean, modern sans with Arabic coverage).
// Readex Pro: SIL Open Font License, Latin and Arabic in one family, self-hosted at build time.
// Its HEXP axis widens the letters, which echoes the brand font Grange Light Extended.
const readex = Readex_Pro({ subsets: ["latin", "arabic"], axes: ["HEXP"], variable: "--readex", display: "swap" });
// Headings: the closest free fonts to her brand fonts (brief p.3), until her Adobe Fonts kit is connected.
// Lexend Exa is wide, light and geometric like Grange Light Extended; Noto Naskh Arabic has the naskh
// letter shapes of Courier New's Arabic. Both SIL Open Font License, self-hosted at build time.
const lexendExa = Lexend_Exa({ subsets: ["latin"], variable: "--lexend-exa", display: "swap" });
const naskh = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--naskh", display: "swap" });

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = copy[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: landing[lang].meta.title,
    description: landing[lang].meta.description,
    robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
    alternates: {
      canonical: `/${lang}/`,
      languages: { en: "/en/", ar: "/ar/", "x-default": "/en/" },
    },
    openGraph: {
      type: "website",
      siteName: "Native Nomad Lab",
      locale: lang === "ar" ? "ar_AE" : "en_AE",
      url: `/${lang}/`,
      title: landing[lang].meta.title,
      description: landing[lang].meta.description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title: landing[lang].meta.title, description: landing[lang].meta.description, images: ["/og.jpg"] },
  };
}

export const viewport: Viewport = { themeColor: "#E9DDCD", viewportFit: "cover" };

export default async function LangLayout({ children, params }: Props) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const t = copy[lang];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: "Native Nomad Lab",
        url: SITE_URL,
        email: "connect@nativenomadlab.com",
        description: landing[lang].meta.description,
        address: { "@type": "PostalAddress", addressLocality: "Al Seef, Dubai", addressCountry: "AE" },
        sameAs: ["https://www.instagram.com/nativenomad.lab/"],
        slogan: "Create. Collect. Connect.",
      },
    ],
  };

  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const cfToken = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      className={`${readex.variable} ${lexendExa.variable} ${naskh.variable}`}
      // The logo masks in globals.css read these, so they follow the base path too
      style={{ ["--logotype" as string]: `url(${withBase("/brand/logotype.png")})`, ["--mark" as string]: `url(${withBase("/brand/mark.png")})` }}
      suppressHydrationWarning
    >
      <head>
        {process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT ? (
          <link rel="stylesheet" href={`https://use.typekit.net/${process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT}.css`} />
        ) : null}
        <script
          dangerouslySetInnerHTML={{
            __html:
              // The loader plays on the language home pages, wherever the site's folder is: on every arrival
              // and every reload, and not when the visitor comes back to the homepage from another page of the site
              "var d=document.documentElement;d.classList.add('js');try{var b=" + JSON.stringify(BASE_PATH) + ",n=performance.getEntriesByType('navigation')[0],inside=false;try{var r=new URL(document.referrer);inside=r.origin===location.origin&&/^\\/(en|ar)\\//.test(r.pathname.slice(b.length))}catch(e){}if(location.pathname.slice(b.length).match(/^\\/(en|ar)\\/?$/)&&(!inside||(n&&n.type==='reload'))&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro');history.scrollRestoration='manual';scrollTo(0,0)}}catch(e){}",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip" href="#main">
          {t.skip}
        </a>
        <Header lang={lang} landing />
        <main id="main" tabIndex={-1}>{children}</main>
        <LandingFooter lang={lang} />
        <BackToTop label={pageUi[lang].top} />
        <RevealController />
        {cfToken ? (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfToken })}
            strategy="afterInteractive"
          />
        ) : null}
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
