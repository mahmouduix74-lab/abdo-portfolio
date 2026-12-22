export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];

export const projectSlugs = ["grocery", "clinic", "transit"] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

export type Project = {
  title: string;
  summary: string;
  role: string;
  year: string;
  problem: string;
  /** Shown as numbered steps, in order. */
  process: { title: string; text: string }[];
  solution: string;
  result: string;
};

export type Content = {
  meta: { title: string; description: string };
  draftNotice: string;
  nav: {
    home: string;
    work: string;
    about: string;
    services: string;
    contact: string;
    switchLabel: string;
    /** Shown on phones; screen readers still get switchLabel. */
    switchShort: string;
    skip: string;
  };
  hero: { name: [string, string]; role: string; intro: string; cta: string };
  controls: {
    title: string;
    weight: string;
    corners: string;
    colour: string;
    palettes: [string, string, string];
    shuffle: string;
  };
  work: { title: string; open: string };
  caseStudy: {
    role: string;
    year: string;
    problem: string;
    process: string;
    solution: string;
    result: string;
    next: string;
  };
  projects: Record<ProjectSlug, Project>;
  about: {
    title: string;
    text: string;
    experienceTitle: string;
    experience: { role: string; company: string; period: string }[];
    cv: string;
  };
  services: {
    title: string;
    items: { title: string; text: string }[];
    toolsTitle: string;
    tools: string[];
  };
  /** The first quote is shown large. The section is hidden while items is empty. */
  testimonials: {
    title: string;
    items: { quote: string; name: string; role: string }[];
  };
  contact: { title: string; text: string };
};
