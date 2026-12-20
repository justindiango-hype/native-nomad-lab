// Calendar (brief p.10): the key fragrance dates and the Lab's own events, in a list and a month view,
// filtered by type. Sample entries until Mouza adds the real ones: the same three as on the homepage.
import type { Locale } from "@/lib/i18n";

export type EntryType = "exhibition" | "event" | "competition" | "lab";
export type Entry = {
  id: string;
  type: EntryType;
  start: string; // ISO, Dubai time
  end?: string; // last day, for entries that run over several days
  allDay?: boolean;
  book?: string; // Lab entries link straight to booking: the page that takes the booking
  title: string;
  note: string;
  when: string;
  place: string;
};

type Base = Omit<Entry, "title" | "note" | "when" | "place">;
const base: Base[] = [
  { id: "intro-tech-en", type: "lab", start: "2027-03-28T18:00", book: "courses" },
  { id: "nose-to-nose", type: "lab", start: "2027-04-03T19:00", book: "community" },
  { id: "fragrance-exhibition", type: "exhibition", start: "2027-04-15", end: "2027-04-17", allDay: true },
];

const words: Record<Locale, Record<string, Pick<Entry, "title" | "note" | "when" | "place">>> = {
  en: {
    "intro-tech-en": { title: "Introduction to technical perfumery", note: "In English", when: "28 March 2027, 6 PM", place: "The Lab, Al Seef" },
    "nose-to-nose": { title: "Nose to Nose Club", note: "Intimate and approachable", when: "3 April 2027, 7 PM", place: "The Lab, Al Seef" },
    "fragrance-exhibition": { title: "Fragrance exhibition", note: "Regional", when: "15 to 17 April 2027", place: "Dubai" },
  },
  ar: {
    "intro-tech-en": { title: "مقدمة في صناعة العطور التقنية", note: "بالإنجليزية", when: "٢٨ مارس ٢٠٢٧، ٦ مساءً", place: "المختبر، السيف" },
    "nose-to-nose": { title: "Nose to Nose Club", note: "لقاء حميم وقريب من الجميع", when: "٣ أبريل ٢٠٢٧، ٧ مساءً", place: "المختبر، السيف" },
    "fragrance-exhibition": { title: "معرض عطور", note: "إقليمي", when: "١٥ إلى ١٧ أبريل ٢٠٢٧", place: "دبي" },
  },
};

export const entries = (lang: Locale): Entry[] => base.map((b) => ({ ...b, ...words[lang][b.id] }));

export const calendarUi = {
  en: {
    types: { all: "All", exhibition: "Exhibition", event: "Event", competition: "Competition", lab: "Lab" },
    list: "List",
    month: "Month",
    prev: "Previous month",
    next: "Next month",
    book: "Book",
    add: "Add to calendar",
    none: "Nothing listed under this type.",
  },
  ar: {
    types: { all: "الكل", exhibition: "معرض", event: "فعالية", competition: "مسابقة", lab: "المختبر" },
    list: "قائمة",
    month: "شهر",
    prev: "الشهر السابق",
    next: "الشهر التالي",
    book: "احجز",
    add: "أضف إلى التقويم",
    none: "لا يوجد شيء مُدرج تحت هذا النوع.",
  },
} as const;
