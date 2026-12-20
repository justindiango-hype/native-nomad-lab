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

type Item = { name: string; text: string; topic?: TopicKey; img?: string; alt?: string };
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
      { name: "Compounding", text: "For independent perfumers.", topic: "compounding", img: "service-compounding", alt: "Small glass beakers and vials of perfume concentrate on a limewashed ledge" },
      { name: "Bespoke Creation", text: "Fragrances composed from scratch, never from a fragrance library.", topic: "bespoke", img: "service-bespoke", alt: "A clear glass perfume bottle and a blotter strip on a limewashed ledge" },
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
    lead: "The teaching room can be hired.",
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
      { name: "تركيب العطور", text: "لصانعي العطور المستقلين.", topic: "compounding", img: "service-compounding", alt: "أكواب وقوارير زجاجية صغيرة فيها مركّزات عطرية على حافة مطلية بالجير" },
      { name: "ابتكار عطر خاص", text: "عطور تُؤلَّف من الصفر، لا من مكتبة عطور جاهزة.", topic: "bespoke", img: "service-bespoke", alt: "زجاجة عطر شفافة وشريط اختبار على حافة مطلية بالجير" },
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
    lead: "يمكن استئجار قاعة التعليم.",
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

// About (brief p.2 and p.8): what the Lab is, and the founder.
// Her founder's story comes from Mouza; until then the page carries the themes she named for it.
export const about: Record<Locale, { body: string; founderName: string; founderRole: string; founderAlt: string; themes: string }> = {
  en: {
    body: "A cultural and educational platform for exploring scent, inspired by Arabian Peninsula aromatic traditions with international perspectives.",
    founderName: "Mouza Al Mehairi",
    founderRole: "Founder",
    founderAlt: "A wrought-iron door set in a limewashed wall in Al Seef",
    themes: "Scent, memory, material, place and identity.",
  },
  ar: {
    body: "منصة ثقافية وتعليمية لاستكشاف العطر، تستلهم تقاليد العطور في شبه الجزيرة العربية وتنفتح على المنظورات العالمية.",
    founderName: "موزة المهيري",
    founderRole: "المؤسِّسة",
    founderAlt: "باب من الحديد المشغول في جدار مطلي بالجير في السيف",
    themes: "العطر، والذاكرة، والمادة، والمكان، والهوية.",
  },
};

// Community (brief p.9): the three programmes, each a card with its next session and a Book button.
// Only Nose to Nose Club has a sample date so far; the others show theirs once Mouza sets them.
type Programme = { key: string; img: string; alt: string; name: string; text: string; next?: string };
export const community: Record<Locale, { programmes: Programme[]; nextLabel: string }> = {
  en: {
    nextLabel: "Next session",
    programmes: [
      { key: "nose", img: "community-nose", alt: "A small round table set with blotter strips and vials for an evening", name: "Nose to Nose Club", text: "Intimate and approachable.", next: "3 April 2027, 7 PM" },
      { key: "between", img: "community-between-notes", alt: "A perfume bottle, an open sketchbook, a clay pot and a roll of fabric on a table", name: "Between Notes", text: "Cross-disciplinary conversations." },
      { key: "beyond", img: "community-beyond-notes", alt: "Rows of wooden chairs facing a table set with vials", name: "Beyond the Notes", text: "Expert-led exchange with industry specialists." },
    ],
  },
  ar: {
    nextLabel: "الجلسة القادمة",
    programmes: [
      { key: "nose", img: "community-nose", alt: "طاولة صغيرة مستديرة عليها شرائط اختبار وقوارير لأمسية", name: "Nose to Nose Club", text: "لقاءات حميمة وقريبة من الجميع.", next: "٣ أبريل ٢٠٢٧، ٧ مساءً" },
      { key: "between", img: "community-between-notes", alt: "زجاجة عطر ودفتر رسم مفتوح وإناء فخاري ولفة قماش على طاولة", name: "Between Notes", text: "حوارات تجمع بين تخصصات مختلفة." },
      { key: "beyond", img: "community-beyond-notes", alt: "صفوف كراسٍ خشبية أمام طاولة عليها قوارير", name: "Beyond the Notes", text: "تبادل معرفي يقوده متخصصون في هذا المجال." },
    ],
  },
};

// Courses (brief p.9): the course formats, each one a card with a Book button. Private sessions are by enquiry.
type CourseFormat = { key: string; img: string; pic: "courses" | "arcade" | "full" | "net"; name: string; length?: string; note?: string };
export const courses: Record<Locale, { formats: CourseFormat[]; privateTitle: string; privateText: string }> = {
  en: {
    formats: [
      { key: "intro", img: "course-intro", pic: "courses", name: "Introduction", length: "60 to 120 minutes", note: "Introduction to Technical Perfumery, in English or in Arabic" },
      { key: "half", img: "course-half", pic: "arcade", name: "Half-Day Course", length: "About four hours", note: "Build a first accord from raw materials" },
      { key: "full", img: "course-full", pic: "full", name: "Full-Day Course", length: "About seven hours", note: "Compose a finished fragrance to take home" },
      { key: "series", img: "course-series", pic: "net", name: "Course Series", length: "Two to four sessions" },
    ],
    privateTitle: "Private Sessions",
    privateText: "By enquiry.",
  },
  ar: {
    formats: [
      { key: "intro", img: "course-intro", pic: "courses", name: "مقدمة", length: "من ٦٠ إلى ١٢٠ دقيقة", note: "مقدمة في صناعة العطور التقنية، بالإنجليزية أو بالعربية" },
      { key: "half", img: "course-half", pic: "arcade", name: "دورة نصف يوم", length: "نحو أربع ساعات", note: "ابنِ أول تركيبة عطرية من المواد الخام" },
      { key: "full", img: "course-full", pic: "full", name: "دورة يوم كامل", length: "نحو سبع ساعات", note: "ركّب عطرًا مكتملًا تأخذه معك" },
      { key: "series", img: "course-series", pic: "net", name: "سلسلة جلسات", length: "من جلستين إلى أربع جلسات" },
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
