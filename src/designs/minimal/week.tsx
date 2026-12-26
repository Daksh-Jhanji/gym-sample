"use client";

import { useRef, useState } from "react";
import { CLASSES, DAYS, DAYS_LONG, type DayIndex } from "@/content/gym";
import { gsap, useMotion } from "@/lib/gsap";
import { useToday } from "@/shared/use-today";
import { Head } from "./parts";

export function Week() {
  const ref = useRef<HTMLElement>(null);
  const today = useToday();
  const [picked, setPicked] = useState<number | null>(null);
  const day = (picked ?? today) as DayIndex;
  useMotion(ref, () => {
    // Dots fill in one day at a time, Monday first.
    const tl = gsap.timeline({ scrollTrigger: { trigger: ".mi-table", start: "top 80%", end: "bottom 85%", scrub: 0.3 } });
    DAYS.forEach((_, d) => tl.fromTo(`.mi-dot.d${d} i`, { scale: 0 }, { scale: 1, duration: 0.5, stagger: 0.04, ease: "power3.out" }, d * 0.55));
    gsap.from(".mi-row", { "--line": 0, stagger: 0.05, duration: 0.7, ease: "power4.inOut", scrollTrigger: { trigger: ".mi-table", start: "top 80%" } });
  });
  return (
    <section ref={ref} id="week" className="wrap mi-sec">
      <Head lines={["The week"]} />
      <div className="mi-table">
        <div className="mi-top">
          <p aria-live="polite">{DAYS_LONG[day]}, {CLASSES.filter((c) => c.days.includes(day)).length} classes</p>
          <div className="mi-seven" role="group" aria-label="Choose a day">
            <span className="mi-col" aria-hidden="true" style={{ transform: `translateX(${day * 100}%)` }} />
            {DAYS.map((d, i) => <button key={d} aria-pressed={i === day} onClick={() => setPicked(i)}>{d}<span className="sr-only">{DAYS_LONG[i].slice(3)}</span></button>)}
          </div>
        </div>
        <ul>
          {CLASSES.map((c) => (
            <li key={c.time + c.name} className={`mi-row ${c.days.includes(day) ? "on" : ""}`}>
              <span>{c.time}</span><b>{c.name}</b><span>{c.coach}, {c.minutes} min</span>
              <span className="mi-seven" role="img" aria-label={c.days.map((d) => DAYS_LONG[d]).join(", ")}>{DAYS.map((d, i) => <span key={d} className={`mi-dot d${i} ${c.days.includes(i as DayIndex) ? "has" : ""} ${i === day ? "now" : ""}`}><i /></span>)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
