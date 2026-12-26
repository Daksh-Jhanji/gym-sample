export const DESIGNS = [
  { slug: "glass", name: "Glass", suits: "For a bright, modern gym with a view, big windows or a new fit-out.", description: "See training, class timings, coaches and membership prices, and book a free day." },
  { slug: "classy", name: "Classy", suits: "For a small, premium gym that sells personal attention.", description: "A calm, coached gym with a small membership. See the rooms and arrange a visit." },
  { slug: "bold", name: "Bold", suits: "For a loud, friendly gym with lots of classes and first-timers.", description: "Pick a goal, work out your price and come in once for free." },
  { slug: "minimal", name: "Minimal", suits: "For a serious training gym that lets good equipment do the talking.", description: "Good equipment, clear prices and coaches who pay attention. Book a free trial." },
  { slug: "cinematic", name: "Cinematic", suits: "For a flagship gym that wants people to remember the website.", description: "Coaching, equipment and classes. Build a session and book a free trial." },
] as const;

export type Design = (typeof DESIGNS)[number];
export type DesignSlug = Design["slug"];

export const getDesign = (slug: string): Design | undefined => DESIGNS.find((d) => d.slug === slug);

export function nextDesign(slug: DesignSlug): Design {
  const i = DESIGNS.findIndex((d) => d.slug === slug);
  return DESIGNS[(i + 1) % DESIGNS.length];
}
