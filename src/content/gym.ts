/** All shared sample content. Change it here and every design follows. */

export type DayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type CoachName = "Arjun" | "Meera" | "Kabir";

export interface GymClass {
  time: string;
  name: string;
  coach: CoachName;
  minutes: number;
  /** 0 is Monday */
  days: readonly DayIndex[];
}

export interface Trainer {
  name: CoachName;
  focus: string;
  bio: string;
  hours: string;
}

export interface Plan {
  months: 1 | 3 | 6 | 12;
  name: string;
  total: number;
  note: string;
}

export interface Faq {
  q: string;
  a: string;
}

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const DAYS_LONG = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export const CLASSES: readonly GymClass[] = [
  { time: "6:00 am", name: "Strength basics", coach: "Arjun", minutes: 60, days: [0, 2, 4] },
  { time: "6:00 am", name: "Morning HIIT", coach: "Kabir", minutes: 45, days: [1, 3, 5] },
  { time: "7:15 am", name: "Yoga and mobility", coach: "Meera", minutes: 60, days: [0, 2, 4, 5, 6] },
  { time: "8:30 am", name: "Fat loss circuit", coach: "Kabir", minutes: 45, days: [1, 3, 5, 6] },
  { time: "9:00 am", name: "Open gym with coach", coach: "Arjun", minutes: 90, days: [6] },
  { time: "5:30 pm", name: "Boxing", coach: "Kabir", minutes: 60, days: [0, 2, 4, 5] },
  { time: "6:30 pm", name: "Strength basics", coach: "Arjun", minutes: 60, days: [1, 3] },
  { time: "7:00 pm", name: "Zumba", coach: "Meera", minutes: 45, days: [0, 1, 3, 4, 5] },
  { time: "8:15 pm", name: "Barbell club", coach: "Arjun", minutes: 75, days: [0, 2, 4] },
];

export const TRAINERS: readonly Trainer[] = [
  { name: "Arjun", focus: "Strength and barbell", bio: "Teaches the squat, press and deadlift from an empty bar. Best for first-time lifters.", hours: "Mornings and evenings" },
  { name: "Meera", focus: "Yoga, mobility and Zumba", bio: "Helps stiff backs and shoulders move again. Good if you are coming back after a break.", hours: "Mornings and evenings" },
  { name: "Kabir", focus: "Boxing and fat loss", bio: "Runs the pads and the circuits. Every drill has an easier version.", hours: "Mornings and evenings" },
];

export const PLANS: readonly Plan[] = [
  { months: 1, name: "1 month", total: 1499, note: "Pay as you go. Cancel any time." },
  { months: 3, name: "3 months", total: 3999, note: "Comes with a written training plan." },
  { months: 6, name: "6 months", total: 6999, note: "Two progress reviews with your coach." },
  { months: 12, name: "12 months", total: 11999, note: "Pause for up to 30 days when life gets busy." },
];

/** The private club design sells a smaller, higher priced membership. */
export const CLUB_PLANS = {
  month: [
    { name: "House membership", total: 2999, note: "The whole house, all classes, towels and a locker. No joining fee and no lock-in." },
    { name: "Membership for two", total: 4999, note: "Two people at one address, each with their own coach and plan." },
    { name: "Personal coaching", total: 9999, note: "Twelve one-to-one sessions in the month, at a time you choose." },
  ],
  season: [
    { name: "House membership", total: 7999, note: "Three months with a written plan and three progress reviews." },
    { name: "Membership for two", total: 13499, note: "Two people for three months. Train together or at different hours." },
    { name: "Personal coaching", total: 27999, note: "Thirty-six one-to-one sessions, with your food and sleep reviewed each month." },
  ],
  year: [
    { name: "House membership", total: 27999, note: "Twelve months, with 45 days of pause and two guest visits a month." },
    { name: "Membership for two", total: 47999, note: "Two people for twelve months, and each of you can pause separately." },
    { name: "Personal coaching", total: 99999, note: "One coach for the year, three sessions a week, planned around your travel." },
  ],
} as const;

export const ADD_ONS = [
  { id: "coach", name: "Personal coach", monthly: 4000 },
  { id: "diet", name: "Diet plan", monthly: 500 },
  { id: "locker", name: "Private locker", monthly: 200 },
] as const;

export const INCLUDED = [
  "All gym equipment and every group class",
  "A starting plan made with your coach",
  "Locker, shower and parking",
] as const;

export const FAQS: readonly Faq[] = [
  { q: "I have never been to a gym. Is that fine?", a: "Yes. Your first session is with a coach, who shows you each machine and writes your first plan." },
  { q: "Are there timings for women?", a: "Yes, 11 am to 1 pm from Monday to Saturday." },
  { q: "Can I pause my membership?", a: "12 month members can pause for up to 30 days. Send a message and it is done." },
  { q: "What should I bring?", a: "Clean indoor shoes, a towel and water. Lockers and showers are here." },
  { q: "Is there parking?", a: "Yes, for bikes and cars, behind the building." },
];

export const CONTACT = {
  address: "Your street, your area, your city",
  phone: "98765 43210",
  weekdays: "5:30 am to 10:30 pm",
  sunday: "7 am to 1 pm",
} as const;

export const GOALS = ["Losing weight", "Building muscle", "General fitness", "Yoga and mobility"] as const;
export const TIMES = ["Morning", "Afternoon", "Evening", "Weekend"] as const;

export const DISCLAIMER = "Demo design. Prices, timings, names and pictures are examples.";

/* Workout builder */
export type WorkoutGoal = "Strength" | "Fat loss" | "Mobility";
export type Level = "New" | "Regular" | "Strong";
export interface Exercise {
  name: string;
  goals: readonly WorkoutGoal[];
  /** sets or rounds by level */
  dose: Record<Level, string>;
}

export const EXERCISES: readonly Exercise[] = [
  { name: "Goblet squat", goals: ["Strength", "Fat loss"], dose: { New: "3 sets of 8", Regular: "4 sets of 10", Strong: "4 sets of 12" } },
  { name: "Bench press", goals: ["Strength"], dose: { New: "3 sets of 8", Regular: "4 sets of 8", Strong: "5 sets of 5" } },
  { name: "Seated row", goals: ["Strength", "Fat loss"], dose: { New: "3 sets of 10", Regular: "3 sets of 12", Strong: "4 sets of 12" } },
  { name: "Deadlift", goals: ["Strength"], dose: { New: "3 sets of 6, light", Regular: "4 sets of 6", Strong: "5 sets of 3" } },
  { name: "Shoulder press", goals: ["Strength"], dose: { New: "3 sets of 8", Regular: "3 sets of 10", Strong: "4 sets of 8" } },
  { name: "Kettlebell swing", goals: ["Fat loss"], dose: { New: "4 rounds of 10", Regular: "5 rounds of 15", Strong: "6 rounds of 20" } },
  { name: "Treadmill intervals", goals: ["Fat loss"], dose: { New: "1 min brisk, 1 min easy", Regular: "1 min run, 1 min walk", Strong: "90 sec run, 30 sec walk" } },
  { name: "Heavy bag rounds", goals: ["Fat loss"], dose: { New: "3 rounds of 1 min", Regular: "4 rounds of 2 min", Strong: "5 rounds of 3 min" } },
  { name: "Farmer carry", goals: ["Strength", "Fat loss"], dose: { New: "3 walks of 20 m", Regular: "4 walks of 30 m", Strong: "5 walks of 40 m" } },
  { name: "Hip opener flow", goals: ["Mobility"], dose: { New: "2 slow rounds", Regular: "3 slow rounds", Strong: "4 slow rounds" } },
  { name: "Thoracic rotation", goals: ["Mobility"], dose: { New: "8 each side", Regular: "10 each side", Strong: "12 each side" } },
  { name: "Deep squat hold", goals: ["Mobility"], dose: { New: "3 holds of 20 sec", Regular: "3 holds of 40 sec", Strong: "3 holds of 60 sec" } },
  { name: "Hamstring slide", goals: ["Mobility"], dose: { New: "2 sets of 6", Regular: "3 sets of 8", Strong: "3 sets of 12" } },
  { name: "Shoulder circles with band", goals: ["Mobility"], dose: { New: "2 sets of 8", Regular: "3 sets of 10", Strong: "3 sets of 15" } },
];
