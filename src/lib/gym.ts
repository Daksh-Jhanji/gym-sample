import { CLASSES, type DayIndex, type GymClass } from "@/content/gym";

export const DEFAULT_GYM = "Your Gym";
export const MAX_NAME = 28;

/** Keeps letters, numbers, spaces and & ' . - only. Always render the result as text. */
export function cleanGymName(value: string | string[] | null | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return DEFAULT_GYM;
  const kept = raw
    .normalize("NFC")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^\p{L}\p{M}\p{N} &'.-]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  const name = Array.from(kept).slice(0, MAX_NAME).join("").trim();
  return /[\p{L}\p{N}]/u.test(name) ? name : DEFAULT_GYM;
}

export function withGym(path: string, gym: string): string {
  return gym === DEFAULT_GYM ? path : `${path}?gym=${encodeURIComponent(gym)}`;
}

/** One line for short names, two balanced lines for long ones, so big type can stay big. */
export function nameLines(gym: string, oneLineMax = 11): string[] {
  const words = gym.split(" ");
  if (gym.length <= oneLineMax || words.length === 1) return [gym];
  let best: string[] = [gym];
  let bestLen = gym.length;
  for (let i = 1; i < words.length; i++) {
    const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    const len = Math.max(pair[0].length, pair[1].length);
    if (len < bestLen) {
      best = pair;
      bestLen = len;
    }
  }
  return best;
}

export const longest = (lines: readonly string[]) => Math.max(...lines.map((l) => l.length));

const inrFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
export const inr = (n: number) => `₹${inrFormat.format(Math.round(n))}`;

export const classesOn = (day: number): GymClass[] => CLASSES.filter((c) => c.days.includes(day as DayIndex));
