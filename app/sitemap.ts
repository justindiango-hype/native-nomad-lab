import type { MetadataRoute } from "next";
import { SITE_URL, locales } from "@/lib/i18n";
import { legalKeys, pageKeys } from "@/content/pages";

export const dynamic = "force-static";

const pages = ["", "privacy/", ...[...pageKeys, ...legalKeys].map((k) => `${k}/`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) =>
    locales.map((lang) => ({
      url: `${SITE_URL}/${lang}/${page}`,
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : 0.3,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}/${page}`])),
      },
    })),
  );
}
