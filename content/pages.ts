// Placeholder pages for the full site (brief pp.8–10). Wording follows the brief; the rest comes from Mouza later.
import type { Locale } from "@/lib/i18n";
import type { TopicKey } from "@/content/copy";

export const pageKeys = [
  "courses",
  "membership-lab",
  "shop",
  "community",
  "services",
  "calendar",
  "about",
  "contact",
  "account",
  "gift-cards",
  "private-sessions",
  "field-experiences",
  "book",
  "checkout",
] as const;
export type PageKey = (typeof pageKeys)[number];

export const legalKeys = ["terms", "cancellations", "shipping"] as const;
export type LegalKey = (typeof legalKeys)[number];

type Item = { name: string; text: string; topic?: TopicKey };
type Page = { title: string; lead: string; items?: Item[] };

const en: Record<PageKey, Page> = {
  courses: {
    title: "Courses",
    lead: "Small classes, up to 20 people.",
  },
  "membership-lab": {
    title: "Membership Lab",
    lead: "A studio with professional equipment and about four stations.",
  },
  shop: {
    title: "Shop",
    lead: "Natural and synthetic raw materials, ingredients, tools, bottles and accessories.",
  },
  community: {
    title: "Community",
    lead: "Three programmes around scent.",
    items: [
      { name: "Nose to Nose Club", text: "Intimate and approachable." },
      { name: "Between Notes", text: "Cross-disciplinary conversations." },
      { name: "Beyond the Notes", text: "Expert-led exchange with industry specialists." },
    ],
  },
  services: {
    title: "Services",
    lead: "By enquiry. No public fragrance releases.",
    items: [
      { name: "Compounding", text: "For independent perfumers.", topic: "compounding" },
      { name: "Bespoke creation", text: "Fragrances composed from scratch, never from a fragrance library.", topic: "bespoke" },
    ],
  },
  calendar: {
    title: "Calendar",
    lead: "The main fragrance exhibitions, events and competitions, alongside Lab courses and community sessions.",
  },
  about: {
    title: "About",
    lead: "An independent perfumery, education and experimentation space in Al Seef, Dubai.",
  },
  contact: {
    title: "Contact and visit",
    lead: "Al Seef, Dubai.",
  },
  account: {
    title: "Account",
    lead: "Members and customers will sign in here to see their bookings and orders.",
  },
  "gift-cards": {
    title: "Gift cards",
    lead: "Gift cards for courses and lab time.",
  },
  "private-sessions": {
    title: "Private sessions and space hire",
    lead: "Private sessions, and the teaching room for hire.",
  },
  "field-experiences": {
    title: "Field experiences",
    lead: "Distilleries, farms and fragrance regions.",
  },
  book: {
    title: "Book",
    lead: "Choose a course or book time at the lab.",
  },
  checkout: {
    title: "Checkout",
    lead: "Payment in AED, with delivery across the UAE or pickup at the Lab in Al Seef.",
  },
};

const ar: Record<PageKey, Page> = {
  courses: {
    title: "الدورات",
    lead: "مجموعات صغيرة، حتى ٢٠ شخصًا.",
  },
  "membership-lab": {
    title: "مختبر العضوية",
    lead: "استوديو مجهّز بمعدات احترافية وحوالي أربع محطات.",
  },
  shop: {
    title: "المتجر",
    lead: "مواد خام طبيعية وصناعية، ومكوّنات، وأدوات، وزجاجات، وإكسسوارات.",
  },
  community: {
    title: "المجتمع",
    lead: "ثلاثة برامج حول العطر.",
    items: [
      { name: "Nose to Nose Club", text: "لقاءات حميمة وقريبة من الجميع." },
      { name: "Between Notes", text: "حوارات تجمع بين تخصصات مختلفة." },
      { name: "Beyond the Notes", text: "تبادل معرفي يقوده متخصصون في هذا المجال." },
    ],
  },
  services: {
    title: "الخدمات",
    lead: "عبر الاستفسار. لا نطرح عطورًا للجمهور.",
    items: [
      { name: "تركيب العطور", text: "لصانعي العطور المستقلين.", topic: "compounding" },
      { name: "ابتكار عطر خاص", text: "عطور تُؤلَّف من الصفر، لا من مكتبة عطور جاهزة.", topic: "bespoke" },
    ],
  },
  calendar: {
    title: "التقويم",
    lead: "أبرز معارض العطور وفعالياتها ومسابقاتها، إلى جانب دورات المختبر وجلسات المجتمع.",
  },
  about: {
    title: "عن المختبر",
    lead: "مساحة مستقلة للعطور والتعليم والتجريب في السيف بدبي.",
  },
  contact: {
    title: "التواصل والزيارة",
    lead: "السيف، دبي.",
  },
  account: {
    title: "الحساب",
    lead: "سيسجّل الأعضاء والعملاء الدخول هنا لمتابعة حجوزاتهم وطلباتهم.",
  },
  "gift-cards": {
    title: "بطاقات الهدايا",
    lead: "بطاقات هدايا للدورات ووقت المختبر.",
  },
  "private-sessions": {
    title: "الجلسات الخاصة واستئجار المكان",
    lead: "جلسات خاصة، وقاعة التعليم متاحة للاستئجار.",
  },
  "field-experiences": {
    title: "التجارب الميدانية",
    lead: "معامل التقطير والمزارع ومناطق العطور.",
  },
  book: {
    title: "احجز",
    lead: "اختر دورة أو احجز وقتًا في المختبر.",
  },
  checkout: {
    title: "الدفع",
    lead: "الدفع بالدرهم الإماراتي، مع التوصيل داخل الإمارات أو الاستلام من المختبر في السيف.",
  },
};

type Legal = { title: string; sections: [string, string][] };

// Placeholder policies for the demo, to be replaced with Mouza's own terms
const legalEn: Record<LegalKey, Legal> = {
  terms: {
    title: "Terms",
    sections: [
      ["Bookings", "A booking is confirmed once payment is received and a confirmation email is sent. Places are limited and held in the order bookings are made."],
      ["Payments", "Prices are in UAE dirhams and include VAT. Payment is taken online when you book or order."],
      ["Using the Lab", "Members follow the lab rules at the studio and leave each station as they found it. The Lab may stop the use of equipment for safety reasons."],
      ["Changes to these terms", "We may update these terms. The date at the top of this page shows when they last changed."],
    ],
  },
  cancellations: {
    title: "Cancellations and refunds",
    sections: [
      ["Courses", "Cancel at least 48 hours before a course for a full refund or a free change of date. Later cancellations are not refunded."],
      ["Lab time", "Lab bookings can be moved or cancelled up to 24 hours before the start time."],
      ["Shop orders", "Unopened items can be returned within 14 days of delivery. Opened raw materials cannot be returned."],
    ],
  },
  shipping: {
    title: "Shipping",
    sections: [
      ["Delivery in the UAE", "Orders are delivered across the UAE by courier."],
      ["In-store pickup", "Collect your order from the Lab in Al Seef during opening times."],
      ["Delivery times", "Orders leave the Lab within two working days and arrive within one to three working days."],
    ],
  },
};
const legalAr: Record<LegalKey, Legal> = {
  terms: {
    title: "الشروط",
    sections: [
      ["الحجوزات", "يُؤكَّد الحجز عند استلام الدفع وإرسال رسالة التأكيد بالبريد الإلكتروني. الأماكن محدودة وتُحجز حسب ترتيب الطلبات."],
      ["الدفع", "الأسعار بالدرهم الإماراتي وتشمل ضريبة القيمة المضافة. يتم الدفع عبر الإنترنت عند الحجز أو الطلب."],
      ["استخدام المختبر", "يلتزم الأعضاء بقواعد المختبر ويتركون كل محطة كما وجدوها. يحق للمختبر إيقاف استخدام المعدات لأسباب تتعلق بالسلامة."],
      ["تعديل هذه الشروط", "قد نحدّث هذه الشروط. يوضح التاريخ في أعلى الصفحة آخر تعديل."],
    ],
  },
  cancellations: {
    title: "الإلغاء والاسترداد",
    sections: [
      ["الدورات", "ألغِ قبل موعد الدورة بـ٤٨ ساعة على الأقل لاسترداد المبلغ كاملًا أو تغيير الموعد مجانًا. لا يُسترد المبلغ عند الإلغاء بعد ذلك."],
      ["وقت المختبر", "يمكن تغيير حجوزات المختبر أو إلغاؤها حتى ٢٤ ساعة قبل موعد البدء."],
      ["طلبات المتجر", "يمكن إرجاع المنتجات غير المفتوحة خلال ١٤ يومًا من التسليم. لا تُرجع المواد الخام المفتوحة."],
    ],
  },
  shipping: {
    title: "الشحن",
    sections: [
      ["التوصيل داخل الإمارات", "نوصل الطلبات إلى جميع أنحاء الإمارات عبر شركة شحن."],
      ["الاستلام من المتجر", "استلم طلبك من المختبر في السيف خلال مواعيد العمل."],
      ["مدة التوصيل", "تُشحن الطلبات خلال يومَي عمل وتصل خلال يوم إلى ثلاثة أيام عمل."],
    ],
  },
};

export const pages: Record<Locale, Record<PageKey, Page>> = { en, ar };

// About (brief p.2 and p.8): what the Lab is, the four things it does, and the founder.
// Her founder's story comes from Mouza; until then the page carries the themes she named for it.
type AboutWay = { key: "courses" | "lab" | "community" | "services"; text: string };
export const about: Record<Locale, { body: string; doesTitle: string; does: AboutWay[]; founderName: string; founderRole: string; themes: string }> = {
  en: {
    body: "A cultural and educational platform for exploring scent, inspired by Arabian Peninsula aromatic traditions with international perspectives.",
    doesTitle: "Not a conventional perfume school",
    does: [
      { key: "courses", text: "It teaches" },
      { key: "lab", text: "It hosts a membership lab for independent perfumers" },
      { key: "community", text: "It builds a community around scent" },
      { key: "services", text: "It creates fragrances" },
    ],
    founderName: "Mouza Al Mehairi",
    founderRole: "Founder",
    themes: "Scent, memory, material, place and identity.",
  },
  ar: {
    body: "منصة ثقافية وتعليمية لاستكشاف العطر، تستلهم تقاليد العطور في شبه الجزيرة العربية وتنفتح على المنظورات العالمية.",
    doesTitle: "ليست مدرسة عطور تقليدية",
    does: [
      { key: "courses", text: "يعلّم" },
      { key: "lab", text: "يستضيف مختبر عضوية لصانعي العطور المستقلين" },
      { key: "community", text: "يبني مجتمعًا حول العطر" },
      { key: "services", text: "يبتكر العطور" },
    ],
    founderName: "موزة المهيري",
    founderRole: "المؤسِّسة",
    themes: "العطر، والذاكرة، والمادة، والمكان، والهوية.",
  },
};

// Courses (brief p.9): the course formats, each one a card with a Book button. Private sessions are by enquiry.
type CourseFormat = { key: string; img: string; pic: "courses" | "arcade" | "lab" | "net"; name: string; length: string; note?: string };
export const courses: Record<Locale, { formats: CourseFormat[]; privateTitle: string; privateText: string }> = {
  en: {
    formats: [
      { key: "intro", img: "bg-courses", pic: "courses", name: "Introduction", length: "60 to 120 minutes", note: "Introduction to technical perfumery, in English or in Arabic" },
      { key: "half", img: "arcade", pic: "arcade", name: "Half-day course", length: "Half a day" },
      { key: "full", img: "bg-lab", pic: "lab", name: "Full-day course", length: "A full day" },
      { key: "series", img: "net", pic: "net", name: "Course series", length: "Two to four sessions" },
    ],
    privateTitle: "Private sessions",
    privateText: "By enquiry.",
  },
  ar: {
    formats: [
      { key: "intro", img: "bg-courses", pic: "courses", name: "مقدمة", length: "من ٦٠ إلى ١٢٠ دقيقة", note: "مقدمة في صناعة العطور التقنية، بالإنجليزية أو بالعربية" },
      { key: "half", img: "arcade", pic: "arcade", name: "دورة نصف يوم", length: "نصف يوم" },
      { key: "full", img: "bg-lab", pic: "lab", name: "دورة يوم كامل", length: "يوم كامل" },
      { key: "series", img: "net", pic: "net", name: "سلسلة جلسات", length: "من جلستين إلى أربع جلسات" },
    ],
    privateTitle: "الجلسات الخاصة",
    privateText: "عبر الاستفسار.",
  },
};
export const legal: Record<Locale, Record<LegalKey, Legal>> = { en: legalEn, ar: legalAr };

export const pageUi = {
  en: {
    updated: "Last updated: December 2026",
    back: "Back to the homepage",
    home: "Home",
    enquire: "Enquire",
    top: "Back to top",
    footerVisit: "Contact and visit",
    footerMore: "More",
    footerLegal: "Legal",
    bookCourse: "Book a course",
    bookLab: "Book lab time",
    notFound: "Page not found",
    notFoundLead: "This page does not exist or has moved.",
  },
  ar: {
    updated: "آخر تحديث: ديسمبر ٢٠٢٦",
    back: "العودة إلى الصفحة الرئيسية",
    home: "الرئيسية",
    enquire: "استفسر",
    top: "العودة إلى الأعلى",
    footerVisit: "التواصل والزيارة",
    footerMore: "المزيد",
    footerLegal: "قانوني",
    bookCourse: "احجز دورة",
    bookLab: "احجز وقتًا في المختبر",
    notFound: "لم نجد هذه الصفحة",
    notFoundLead: "هذه الصفحة غير موجودة أو نُقلت.",
  },
} as const;
