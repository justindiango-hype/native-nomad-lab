// The pre-opening landing page, English and Arabic side by side.
// SOURCE: the wording and photos of the landing page Justin supplied (nnl-landing, December 2026).
import type { InterestKey } from "./copy";

const en = {
  meta: {
    title: "Native Nomad Lab | Create. Collect. Connect. Opening March 2027",
    description:
      "An independent perfumery, education and experimentation space in Al Seef, Dubai. Opening mid-to-late March 2027. Join the waitlist.",
  },
  waitlistCta: "Waitlist",
  hero: {
    title: "Create. Collect. Connect.",
    second: "أبدِع. اقتنِ. تواصَل.", // the English page also carries the line in Arabic
    sub: "An independent perfumery, education and experimentation space in Al Seef, Dubai.",
    opening: "Opening mid-to-late March 2027",
    primary: "Join the waitlist",
    follow: "Follow on Instagram",
  },
  offer: {
    title: "A lab, an archive, a community",
    items: [
      { img: "door", title: "Perfumery Education", text: "Short, hands-on courses in small groups, in English and in Arabic. From a first introduction to technical perfumery.", alt: "A carved wooden door with an iron bolt and padlock" },
      { img: "weave2", title: "Membership Lab", text: "A studio with professional equipment for independent perfumers. Packages from a few hours to unlimited.", alt: "Palm shadows across a woven palm-leaf mat" },
      { img: "pots", title: "Raw Material Archive", text: "A growing archive of natural and synthetic raw materials, to smell, study and compare.", alt: "Two clay jars under a tree in an Al Seef courtyard" },
      { img: "rope", title: "Community Programs", text: "Nose to Nose Club, Between Notes and Beyond the Notes: conversations around scent, from intimate to expert-led.", alt: "Rope netting tied to a wooden post beside the water" },
      { img: "steps", title: "Field Experiences", text: "Visits to distilleries, farms and fragrance-producing regions, where scent begins.", alt: "A wire fish trap on stone steps beside the water" },
    ],
  },
  about: {
    title: "Scent through memory, material, place and identity",
    body: "Native Nomad Lab is a cultural and educational platform for exploring scent, not a conventional perfume school. We are inspired by the aromatic traditions of the Arabian Peninsula, and open to perspectives from everywhere.",
    photos: [
      { img: "weave2", alt: "Palm shadows across a woven palm-leaf mat" },
      { img: "sea", alt: "Evening light on the water" },
      { img: "palm", alt: "Palm shadows on an earthen wall" },
    ],
  },
  opening: {
    title: "Opening",
    date: "03 / 2027",
    body: "We are still setting up the Lab in Al Seef.\nCourses, the membership lab and the shop will open step by step.\nThe official opening is mid-to-late March 2027.",
  },
  waitlist: {
    title: "Hear first",
    body: "Leave your name and email and tell us what you are curious about. We will write when doors and bookings open.",
    visit: { label: "Visit", main: "Al Seef, Dubai", note: "Opening times to be announced." },
    write: { label: "Write to us", note: "We reply within a few days." },
    follow: { label: "Follow", note: "News, courses and behind the scenes." },
    name: "Name",
    email: "Email",
    curious: "I am curious about",
    // Keys match the ones functions/api/join.ts accepts
    options: [
      ["courses", "Courses"],
      ["lab", "Membership lab"],
      ["shop", "Raw materials and shop"],
      ["community", "Community programs"],
      ["field", "Field experiences"],
      ["services", "Bespoke and compounding services"],
    ] as [InterestKey, string][],
    submit: "Join the waitlist",
    ok: "Thank you. You are on the list. We will be in touch.",
  },
  footer: "Native Nomad Lab Trading · Al Seef, Dubai · 2027",
};

const ar: typeof en = {
  meta: {
    title: "نيتيف نوماد لاب | أبدِع. اقتنِ. تواصَل. الافتتاح مارس ٢٠٢٧",
    description: "مختبر مستقل للعطور والتعليم والتجريب في السيف، دبي. الافتتاح منتصف إلى أواخر مارس ٢٠٢٧. انضم إلى قائمة الانتظار.",
  },
  waitlistCta: "القائمة",
  hero: {
    title: "أبدِع. اقتنِ. تواصَل.",
    second: "",
    sub: "مختبر مستقل للعطور والتعليم والتجريب في السيف، دبي.",
    opening: "الافتتاح منتصف إلى أواخر مارس ٢٠٢٧",
    primary: "انضم إلى قائمة الانتظار",
    follow: "تابعنا على إنستغرام",
  },
  offer: {
    title: "مختبر وأرشيف ومجتمع",
    items: [
      { img: "door", title: "تعليم العطور", text: "دورات قصيرة وعملية لمجموعات صغيرة، بالعربية وبالإنجليزية. من مدخل أول إلى صناعة العطور التقنية.", alt: "باب خشبي منحوت بمزلاج وقفل من الحديد" },
      { img: "weave2", title: "مختبر العضوية", text: "استوديو مجهّز بمعدات احترافية لصنّاع العطور المستقلين. باقات من بضع ساعات إلى غير محدودة.", alt: "ظلال نخيل على حصير من الخوص" },
      { img: "pots", title: "أرشيف المواد الخام", text: "أرشيف متنامٍ للمواد الخام الطبيعية والصناعية، لتشمّها وتدرسها وتقارنها.", alt: "جرّتان من الفخار تحت شجرة في ساحة بالسيف" },
      { img: "rope", title: "برامج المجتمع", text: "«من أنف إلى أنف» و«بين النوتات» و«ما وراء النوتات»: حوارات حول العطر، من الحميم إلى ما يقوده الخبراء.", alt: "شبكة من الحبال مربوطة بعمود خشبي بجانب الماء" },
      { img: "steps", title: "تجارب ميدانية", text: "زيارات إلى معامل التقطير والمزارع ومناطق إنتاج العطور، حيث يبدأ العطر.", alt: "قفص صيد من السلك على درج حجري بجانب الماء" },
    ],
  },
  about: {
    title: "العطر عبر الذاكرة والمادة والمكان والهوية",
    body: "نيتيف نوماد لاب منصة ثقافية وتعليمية لاستكشاف العطر، وليست مدرسة عطور تقليدية. نستلهم تقاليد العطور في شبه الجزيرة العربية، ونفتح الباب لرؤى من كل مكان.",
    photos: [
      { img: "weave2", alt: "ظلال نخيل على حصير من الخوص" },
      { img: "sea", alt: "ضوء المساء على الماء" },
      { img: "palm", alt: "ظلال نخيل على جدار طيني" },
    ],
  },
  opening: {
    title: "الافتتاح",
    date: "٠٣ / ٢٠٢٧",
    body: "ما زلنا نجهّز المختبر في السيف.\nستُفتح الدورات ومختبر العضوية والمتجر تدريجياً.\nالافتتاح الرسمي في منتصف إلى أواخر مارس ٢٠٢٧.",
  },
  waitlist: {
    title: "كن أول من يعلم",
    body: "اترك اسمك وبريدك وأخبرنا بما يثير فضولك. سنراسلك عند فتح الأبواب والحجوزات.",
    visit: { label: "زيارتنا", main: "السيف، دبي", note: "أوقات العمل ستُعلن قريباً." },
    write: { label: "راسلنا", note: "نردّ خلال أيام قليلة." },
    follow: { label: "تابعنا", note: "أخبار ودورات وكواليس." },
    name: "الاسم",
    email: "البريد الإلكتروني",
    curious: "يثير فضولي",
    options: [
      ["courses", "الدورات"],
      ["lab", "مختبر العضوية"],
      ["shop", "المواد الخام والمتجر"],
      ["community", "برامج المجتمع"],
      ["field", "التجارب الميدانية"],
      ["services", "خدمات التركيب والتصميم المخصّص"],
    ],
    submit: "انضم إلى قائمة الانتظار",
    ok: "شكراً لك. أنت الآن في القائمة. سنتواصل معك.",
  },
  footer: "نيتيف نوماد لاب للتجارة · السيف، دبي · ٢٠٢٧",
};

export const landing = { en, ar };
