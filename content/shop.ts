// Sample shop products (brief p.9: raw materials, ingredients, tools, bottles and accessories).
// Placeholder names, sizes, prices and stock for the demo: replace with Mouza's real products.
// Each size is its own cart line, so the cart and checkout need nothing else to know about sizes.
import type { Locale } from "@/lib/i18n";

export type Category = "raw" | "tools" | "bottles" | "accessories";
export type Variant = { id: string; price: number; size: string };
export type ShopItem = {
  key: string;
  category: Category;
  name: string;
  kind: string;
  odour?: string;
  origin?: string;
  img: string; // sample photo in public/img/shop/, made for the demo: replace with her product shots
  alt: string;
  variants: Variant[];
};
// A cart line: one size of one product
export type Product = { id: string; price: number; name: string; detail: string };

type Base = { key: string; category: Category; variants: { id: string; price: number }[] };
const base: Base[] = [
  { key: "bergamot", category: "raw", variants: [{ id: "bergamot", price: 95 }, { id: "bergamot-30", price: 240 }] },
  { key: "iso-e-super", category: "raw", variants: [{ id: "iso-e-super", price: 60 }, { id: "iso-e-super-100", price: 190 }] },
  { key: "blotters", category: "tools", variants: [{ id: "blotters", price: 30 }] },
  { key: "pipettes", category: "tools", variants: [{ id: "pipettes", price: 25 }] },
  { key: "amber", category: "bottles", variants: [{ id: "amber-30", price: 18 }, { id: "amber-50", price: 24 }] },
  { key: "tote", category: "accessories", variants: [{ id: "tote", price: 75 }] },
];

type Words = { name: string; kind: string; sizes: string[]; alt: string; odour?: string; origin?: string };
const words: Record<Locale, Record<string, Words>> = {
  en: {
    bergamot: { name: "Bergamot oil", alt: "A small amber bottle with an aluminium cap on a limewashed ledge", kind: "Natural", sizes: ["10 ml", "30 ml"], odour: "Fresh, bright citrus", origin: "Italy" },
    "iso-e-super": { name: "Iso E Super", alt: "A small clear glass jar with an aluminium cap on a limewashed ledge", kind: "Synthetic", sizes: ["25 g", "100 g"], odour: "Soft, woody, velvety" },
    blotters: { name: "Blotter strips", alt: "White perfume blotter strips on a limewashed ledge", kind: "Tool", sizes: ["Pack of 100"] },
    pipettes: { name: "Glass pipettes", alt: "Three glass pipettes lying side by side on a stone surface", kind: "Tool", sizes: ["Pack of 10"] },
    amber: { name: "Amber bottle", alt: "Two amber glass bottles on a stone surface", kind: "Bottle", sizes: ["30 ml", "50 ml"] },
    tote: { name: "Lab tote", alt: "A natural cotton tote hanging on a limewashed wall", kind: "Accessory", sizes: ["Natural cotton"] },
  },
  ar: {
    bergamot: { name: "زيت البرغموت", alt: "زجاجة كهرمانية صغيرة بغطاء من الألمنيوم على حافة مطلية بالجير", kind: "طبيعية", sizes: ["١٠ مل", "٣٠ مل"], odour: "حمضي منعش ومشرق", origin: "إيطاليا" },
    "iso-e-super": { name: "Iso E Super", alt: "برطمان زجاجي شفاف صغير بغطاء من الألمنيوم على حافة مطلية بالجير", kind: "صناعية", sizes: ["٢٥ غ", "١٠٠ غ"], odour: "خشبي ناعم ومخملي" },
    blotters: { name: "شرائط اختبار العطر", alt: "شرائط بيضاء لاختبار العطر على حافة مطلية بالجير", kind: "أداة", sizes: ["عبوة من ١٠٠"] },
    pipettes: { name: "ماصّات زجاجية", alt: "ثلاث ماصّات زجاجية متجاورة على سطح حجري", kind: "أداة", sizes: ["عبوة من ١٠"] },
    amber: { name: "زجاجة كهرمانية", alt: "زجاجتان كهرمانيتان على سطح حجري", kind: "زجاجة", sizes: ["٣٠ مل", "٥٠ مل"] },
    tote: { name: "حقيبة المختبر", alt: "حقيبة من القطن الطبيعي معلّقة على جدار مطلي بالجير", kind: "إكسسوار", sizes: ["قطن طبيعي"] },
  },
};

export const categories: Record<Locale, Record<"all" | Category, string>> = {
  en: { all: "All", raw: "Raw materials", tools: "Tools", bottles: "Bottles", accessories: "Accessories" },
  ar: { all: "الكل", raw: "المواد الخام", tools: "الأدوات", bottles: "الزجاجات", accessories: "الإكسسوارات" },
};

export const shopUi = {
  en: { search: "Search the shop", odour: "Odour", origin: "Origin", size: "Size", inStock: "In stock", none: "Nothing matches your search." },
  ar: { search: "ابحث في المتجر", odour: "الرائحة", origin: "المنشأ", size: "الحجم", inStock: "متوفر", none: "لا توجد نتائج لبحثك." },
} as const;

export const shopItems = (lang: Locale): ShopItem[] =>
  base.map((b) => {
    const w = words[lang][b.key];
    return {
      key: b.key,
      category: b.category,
      name: w.name,
      kind: w.kind,
      odour: w.odour,
      origin: w.origin,
      img: `/img/shop/${b.key}.jpg`,
      alt: w.alt,
      variants: b.variants.map((v, i) => ({ ...v, size: w.sizes[i] })),
    };
  });

export const products = (lang: Locale): Product[] =>
  shopItems(lang).flatMap((it) => it.variants.map((v) => ({ id: v.id, price: v.price, name: it.name, detail: v.size })));

export const findProduct = (lang: Locale, id: string) => products(lang).find((p) => p.id === id);

export const numLocale = (lang: Locale) => (lang === "ar" ? "ar-AE-u-nu-arab" : "en-AE");

export const formatAED = (lang: Locale, n: number) => {
  const v = n.toLocaleString(numLocale(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return lang === "ar" ? `${v} درهم` : `AED ${v}`;
};
