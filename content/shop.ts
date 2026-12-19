// Sample shop products (brief p.9: raw materials, ingredients, tools, bottles and accessories).
// Placeholder names and prices for the demo: replace with Mouza's real products and prices.
import type { Locale } from "@/lib/i18n";

export type Product = { id: string; price: number; name: string; detail: string; kind: string };

const base = [
  { id: "bergamot", price: 95 },
  { id: "iso-e-super", price: 60 },
  { id: "blotters", price: 30 },
  { id: "pipettes", price: 25 },
  { id: "amber-30", price: 18 },
  { id: "tote", price: 75 },
] as const;

const words: Record<Locale, Record<(typeof base)[number]["id"], [string, string, string]>> = {
  en: {
    bergamot: ["Bergamot oil", "10 ml", "Natural raw material"],
    "iso-e-super": ["Iso E Super", "25 g", "Synthetic raw material"],
    blotters: ["Blotter strips", "Pack of 100", "Tool"],
    pipettes: ["Glass pipettes", "Pack of 10", "Tool"],
    "amber-30": ["Amber bottle", "30 ml", "Bottle"],
    tote: ["Lab tote", "Natural cotton", "Accessory"],
  },
  ar: {
    bergamot: ["زيت البرغموت", "١٠ مل", "مادة خام طبيعية"],
    "iso-e-super": ["Iso E Super", "٢٥ غ", "مادة خام صناعية"],
    blotters: ["شرائط اختبار العطر", "عبوة من ١٠٠", "أداة"],
    pipettes: ["ماصّات زجاجية", "عبوة من ١٠", "أداة"],
    "amber-30": ["زجاجة كهرمانية", "٣٠ مل", "زجاجة"],
    tote: ["حقيبة المختبر", "قطن طبيعي", "إكسسوار"],
  },
};

export const products = (lang: Locale): Product[] =>
  base.map((p) => {
    const [name, detail, kind] = words[lang][p.id];
    return { ...p, name, detail, kind };
  });

export const findProduct = (lang: Locale, id: string) => products(lang).find((p) => p.id === id);

export const numLocale = (lang: Locale) => (lang === "ar" ? "ar-AE-u-nu-arab" : "en-AE");

export const formatAED = (lang: Locale, n: number) => {
  const v = n.toLocaleString(numLocale(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return lang === "ar" ? `${v} درهم` : `AED ${v}`;
};
