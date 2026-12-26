"use client";

import { useRef, useState } from "react";
import { DAYS } from "@/content/gym";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { Head } from "./parts";

const LOAD = [["#c8001a", 230], ["#1647c4", 214], ["#111", 196], ["#0b7a3b", 172], ["#fff", 150], ["#c8001a", 124]] as const;
const REST = "Rest";
const WEEKS = [
  { say: "One day is a start. Do a full-body session and walk on the others.", plan: { 2: "Full body" } },
  { say: "Two days: one upper body, one lower body. Enough to feel stronger in a month.", plan: { 0: "Upper body", 3: "Lower body" } },
  { say: "Three days is the right amount for most beginners. Push, pull and legs.", plan: { 0: "Push", 2: "Pull", 4: "Legs" } },
  { say: "Four days: two of strength, one class and one of easy cardio.", plan: { 0: "Upper body", 1: "Class", 3: "Lower body", 5: "Easy cardio" } },
  { say: "Five days suits you if you sleep and eat well. Keep one session light.", plan: { 0: "Push", 1: "Pull", 2: "Yoga", 3: "Legs", 5: "Class" } },
  { say: "Six days is a lot. Talk to a coach first, so you recover properly.", plan: { 0: "Push", 1: "Pull", 2: "Legs", 3: "Yoga", 4: "Upper body", 5: "Easy cardio" } },
] as const satisfies readonly { say: string; plan: Partial<Record<number, string>> }[];

export function Days() {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(3);
  const before = useRef(3);
  const week: Partial<Record<number, string>> = WEEKS[n - 1].plan;
  useGSAP(
    () => {
      const was = before.current;
      before.current = n;
      if (was === n || reducedMotion()) return;
      const plates = gsap.utils.toArray<HTMLElement>(".mi-disc");
      plates.forEach((p, i) => {
        if (i >= was && i < n) gsap.fromTo(p, { x: 900 }, { x: 0, duration: 0.55, delay: (i - was) * 0.09, ease: "power4.out" });
      });
      gsap.fromTo(".mi-day b", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, stagger: 0.045, ease: "power4.out" });
    },
    { dependencies: [n], scope: ref },
  );
  return (
    <section ref={ref} id="days" className="mi-days mi-sec">
      <div className="wrap">
        <Head lines={["How many days", "can you train?"]} />
        <div className="mi-rod" aria-hidden="true"><div>{LOAD.map(([c, h], i) => <i key={i} className="mi-disc" hidden={i >= n} style={{ "--c": c, "--h": `${h / 2.3}%` } as React.CSSProperties} />)}</div></div>
        <div className="mi-grid">
          <div className="mi-pick" role="group" aria-label="Days a week">{WEEKS.map((_, i) => <button key={i} aria-pressed={n === i + 1} aria-label={`${i + 1} ${i ? "days" : "day"} a week`} onClick={() => setN(i + 1)}>{i + 1}</button>)}</div>
          <p className="mi-say" aria-live="polite">{WEEKS[n - 1].say}</p>
        </div>
        <ol className="mi-plan">{DAYS.map((d, i) => <li key={d} className={`mi-day ${week[i] ? "on" : ""}`}><span>{d}</span><b>{week[i] ?? REST}</b></li>)}</ol>
      </div>
    </section>
  );
}
