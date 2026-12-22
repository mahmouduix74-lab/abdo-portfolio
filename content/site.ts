/**
 * كل محتوى الموقع هنا. All site content lives in this file.
 *
 * 1. Replace the stand-in projects, testimonials and contact details below.
 * 2. Set `placeholder` to false: that removes the "stand-in" notice and lets
 *    search engines index the site.
 */
import type { L10n } from "@/lib/i18n";

export type Category = "ads" | "reels" | "youtube" | "films";
export type SceneName = "coffee" | "court" | "road" | "wedding" | "scooter" | "felucca";

export type Project = {
  slug: string;
  title: L10n;
  category: Category;
  /** Shape of the finished video. */
  aspect: "16:9" | "9:16" | "1:1";
  /** Length in seconds. */
  duration: number;
  client: L10n;
  role: L10n;
  software: string[];
  summary: L10n;
  brief: L10n;
  edit: L10n;
  result: L10n;
  /** Drawn stand-in, used wherever `poster` or `video` is missing. */
  scene: SceneName;
  /** Image in /public, e.g. "/work/coffee.jpg". */
  poster?: string;
  /** YouTube, Vimeo or Google Drive link, or an .mp4 URL. */
  video?: string;
  /** Matching stills from before and after the grade, in /public. */
  grade?: { before: string; after: string };
};

export const site = {
  placeholder: true,
  name: { ar: "عبده", en: "Abdo" } satisfies L10n,
  role: { ar: "مونتير فيديو", en: "Video editor" } satisfies L10n,
  headline: {
    ar: "بياخد ساعات التصوير ويطلّع منها الدقيقة اللي تتشاف للآخر.",
    en: "Takes hours of footage and finds the minute people watch to the end.",
  } satisfies L10n,
  about: {
    ar: "عبده مونتير بيشتغل على الإعلانات والريلز وحلقات اليوتيوب والأفلام القصيرة. بيبدأ من الحكاية: إيه اللي لازم يتحس، وفين. وبعدها ييجي القطع والصوت واللون.",
    en: "Abdo edits ads, reels, YouTube episodes and short films. He starts with the story: what has to be felt, and where. The cut, the sound and the colour follow from that.",
  } satisfies L10n,
  /** YouTube, Vimeo, Drive or .mp4. The button appears once this is filled in. */
  showreel: "",
  contact: {
    email: "",
    /** International format, digits only, e.g. "201000000000". */
    whatsapp: "",
    links: [
      { label: "Instagram", href: "" },
      { label: "YouTube", href: "" },
      { label: "Behance", href: "" },
    ],
  },
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Audition"],
};

export const categories: Record<Category, L10n> = {
  ads: { ar: "إعلانات", en: "Ads" },
  reels: { ar: "ريلز", en: "Reels" },
  youtube: { ar: "يوتيوب", en: "YouTube" },
  films: { ar: "أفلام", en: "Films" },
};

export const services: { title: L10n; body: L10n }[] = [
  {
    title: { ar: "مونتاج إعلانات", en: "Ad editing" },
    body: {
      ar: "نسخة رئيسية، ونسخ أقصر بمقاسات كل منصة.",
      en: "One master cut, plus shorter versions sized for each platform.",
    },
  },
  {
    title: { ar: "ريلز وفيديوهات قصيرة", en: "Reels and short video" },
    body: {
      ar: "بداية تمسك المشاهد، إيقاع سريع، وكابشن مقروء من غير صوت.",
      en: "An opening that holds, a quick rhythm, and captions that read on mute.",
    },
  },
  {
    title: { ar: "حلقات يوتيوب", en: "YouTube episodes" },
    body: {
      ar: "ترتيب الحكاية، تنضيف الصوت، وجرافيكس بسيط يوضّح الكلام.",
      en: "Story structure, clean audio, and simple graphics that explain the point.",
    },
  },
  {
    title: { ar: "تلوين وصوت", en: "Colour and sound" },
    body: {
      ar: "توحيد لون اللقطات، ومكساج موسيقى ومؤثرات وحوار.",
      en: "Matched shots, and a mix of music, effects and dialogue.",
    },
  },
];

export const process: { title: L10n; body: L10n }[] = [
  {
    title: { ar: "استلام المادة", en: "Footage in" },
    body: {
      ar: "بيشوف كل اللقطات ويرتبها قبل أول قطعة.",
      en: "Every shot is watched and sorted before the first cut.",
    },
  },
  {
    title: { ar: "نسخة أولى", en: "Rough cut" },
    body: {
      ar: "الحكاية كاملة من غير تشطيب، عشان تتفقوا على الترتيب.",
      en: "The whole story, unpolished, so you can agree on the order.",
    },
  },
  {
    title: { ar: "ضبط الإيقاع", en: "Fine cut" },
    body: {
      ar: "ملاحظاتك تتنفّذ، وكل لقطة تاخد وقتها بالظبط.",
      en: "Your notes go in and every shot gets its exact length.",
    },
  },
  {
    title: { ar: "لون وصوت", en: "Colour and sound" },
    body: {
      ar: "التلوين والمكساج بعد ما القطع يتثبّت.",
      en: "Grade and mix, once the cut is locked.",
    },
  },
  {
    title: { ar: "التسليم", en: "Delivery" },
    body: {
      ar: "ملفات نهائية بكل المقاسات المتفق عليها.",
      en: "Final files in every size you agreed on.",
    },
  },
];

/** Add real quotes only. Empty = the section shows a stand-in, or nothing once `placeholder` is false. */
export const testimonials: { quote: L10n; name: string; title: L10n }[] = [];

const demoClient: L10n = { ar: "عميل تجريبي", en: "Sample client" };
const demoResult: L10n = {
  ar: "اكتب هنا النتيجة الحقيقية: أرقام المشاهدة، رد فعل العميل، أو مكان العرض.",
  en: "Write the real outcome here: view counts, the client's reaction, or where it ran.",
};

export const projects: Project[] = [
  {
    slug: "coffee-ad",
    title: { ar: "أول رشفة", en: "First sip" },
    category: "ads",
    aspect: "16:9",
    duration: 30,
    client: demoClient,
    role: { ar: "مونتاج وتلوين", en: "Edit and grade" },
    software: ["Premiere Pro", "DaVinci Resolve"],
    summary: { ar: "إعلان ٣٠ ثانية لمحل قهوة.", en: "A 30-second spot for a coffee shop." },
    brief: {
      ar: "إعلان قصير يخلّي المشاهد يحس بالقهوة قبل ما يشوف اسم المحل.",
      en: "A short ad that makes you feel the coffee before you see the shop's name.",
    },
    edit: {
      ar: "بداية بلقطات قريبة وصوت طبيعي من غير موسيقى، والإيقاع يسرع مع أول رشفة.",
      en: "Opens on close-ups with natural sound and no music, then picks up at the first sip.",
    },
    result: demoResult,
    scene: "coffee",
  },
  {
    slug: "court-reel",
    title: { ar: "آخر رمية", en: "Last shot" },
    category: "reels",
    aspect: "9:16",
    duration: 15,
    client: demoClient,
    role: { ar: "مونتاج وتصميم صوت", en: "Edit and sound design" },
    software: ["Premiere Pro", "Audition"],
    summary: { ar: "ريل ١٥ ثانية لبراند رياضي.", en: "A 15-second reel for a sports brand." },
    brief: {
      ar: "لحظة واحدة من ماتش، تتفهم وتشد من غير كلام.",
      en: "One moment from a game that lands without a word of dialogue.",
    },
    edit: {
      ar: "كل القطعات على ضربة الكورة، وبعدها صمت كامل لحد ما تدخل الشبكة.",
      en: "Every cut lands on a bounce, then full silence until the ball drops through.",
    },
    result: demoResult,
    scene: "court",
  },
  {
    slug: "delivery-ad",
    title: { ar: "وصل قبل ما يبرد", en: "Still hot" },
    category: "ads",
    aspect: "1:1",
    duration: 20,
    client: demoClient,
    role: { ar: "مونتاج وموشن", en: "Edit and motion" },
    software: ["Premiere Pro", "After Effects"],
    summary: { ar: "إعلان سوشيال لتطبيق توصيل.", en: "A social ad for a delivery app." },
    brief: {
      ar: "توصيل فكرة السرعة في ٢٠ ثانية، ومن غير صوت.",
      en: "Get speed across in 20 seconds, with the sound off.",
    },
    edit: {
      ar: "المدينة كلها حركة واحدة متصلة، والقطعات مستخبية ورا المباني.",
      en: "The city plays as one continuous move, with the cuts hidden behind buildings.",
    },
    result: demoResult,
    scene: "scooter",
  },
  {
    slug: "wedding-film",
    title: { ar: "تحت النور", en: "Under the lights" },
    category: "films",
    aspect: "9:16",
    duration: 40,
    client: demoClient,
    role: { ar: "مونتاج وتلوين", en: "Edit and grade" },
    software: ["DaVinci Resolve"],
    summary: { ar: "فيلم فرح قصير متقفّل للموبايل.", en: "A short wedding film cut for phones." },
    brief: {
      ar: "فيلم يفتكروه بعد سنين، مش تسجيل لليلة كاملة.",
      en: "A film they will come back to in years, not a recording of the whole night.",
    },
    edit: {
      ar: "كلام الأهل هو اللي بيحكي، والصورة ماشية وراه من غير ترتيب زمني.",
      en: "The families' words tell it, and the pictures follow them out of order.",
    },
    result: demoResult,
    scene: "wedding",
  },
  {
    slug: "felucca-doc",
    title: { ar: "ريّس المركب", en: "The boatman" },
    category: "films",
    aspect: "1:1",
    duration: 50,
    client: demoClient,
    role: { ar: "مونتاج ومكساج", en: "Edit and mix" },
    software: ["DaVinci Resolve", "Audition"],
    summary: { ar: "وثائقي قصير عن مراكبي في النيل.", en: "A short documentary about a Nile boatman." },
    brief: {
      ar: "بورتريه لشخص واحد، بصوته هو، من غير تعليق.",
      en: "A portrait of one man in his own voice, with no narration.",
    },
    edit: {
      ar: "لقطات طويلة بتسيب المياه تتنفس، وقطع قليل ومحسوب.",
      en: "Long takes that let the water breathe, with few and careful cuts.",
    },
    result: demoResult,
    scene: "felucca",
  },
  {
    slug: "desert-road",
    title: { ar: "طريق الجبل", en: "The mountain road" },
    category: "youtube",
    aspect: "16:9",
    duration: 45,
    client: demoClient,
    role: { ar: "مونتاج كامل", en: "Full edit" },
    software: ["Premiere Pro", "After Effects"],
    summary: { ar: "حلقة سفر على يوتيوب.", en: "A travel episode for YouTube." },
    brief: {
      ar: "تحويل يومين تصوير على الطريق لحلقة ليها بداية ونهاية.",
      en: "Turn two days of road footage into an episode with a beginning and an end.",
    },
    edit: {
      ar: "الحلقة مبنية على سؤال واحد بيتجاوب في الآخر، وخرايط بسيطة بين المحطات.",
      en: "Built around one question answered at the end, with simple maps between stops.",
    },
    result: demoResult,
    scene: "road",
  },
];
