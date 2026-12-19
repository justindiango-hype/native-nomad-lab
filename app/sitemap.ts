import type { MetadataRoute } from "next";
import { SITE_URL, locales } from "@/lib/i18n";

export const dynamic = "force-static";

const pages = ["", "privacy/"];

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
