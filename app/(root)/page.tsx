import type { Metadata } from "next";
import { INDEXABLE, SITE_URL } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Native Nomad Lab",
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  alternates: {
    canonical: `${SITE_URL}/en/`,
    languages: { en: `${SITE_URL}/en/`, ar: `${SITE_URL}/ar/`, "x-default": `${SITE_URL}/en/` },
  },
};

// Static hosting cannot read the browser language on the server, so we pick it here.
const script = `(function(){try{var l=(navigator.language||'en').toLowerCase();location.replace(l.indexOf('ar')===0?'/ar/':'/en/')}catch(e){location.replace('/en/')}})();`;

export default function RootRedirect() {
  return (
    <>
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/en/" />
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <p style={{ fontFamily: "sans-serif", padding: 24 }}>
        <a href="/en/">English</a> · <a href="/ar/">العربية</a>
      </p>
    </>
  );
}
