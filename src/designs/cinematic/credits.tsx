"use client";

import { useRef, useState } from "react";
import { DAYS, DAYS_LONG } from "@/content/gym";
import { classesOn } from "@/lib/gym";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { useFlipPill } from "@/shared/use-flip-pill";
import { useToday } from "@/shared/use-today";
import { Title } from "./parts";

/** The timetable, set like the end credits of a film. */
export function Credits() {
  const ref = useRef<HTMLDivElement>(null);
  const today = useToday();
  const [picked, setPicked] = useState<number | null>(null);
  const day = picked ?? today;
  const mark = useFlipPill(ref, day, { duration: 0.6, ease: "expo.out" });
  useGSAP(
    () => {
      if (picked === null || reducedMotion()) return;
      gsap.from(".ci-roll li", { y: 130, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out" });
    },
    { dependencies: [day], scope: ref },
  );
  return (
    <div ref={ref} className="wrap ci-credits">
      <Title>Classes this week</Title>
      <div className="ci-days" role="group" aria-label="Choose a day">
        {DAYS.map((d, i) => <button key={d} aria-pressed={day === i} onClick={() => { mark(); setPicked(i); }}>{d}<span className="sr-only">{DAYS_LONG[i].slice(3)}</span>{day === i && <i data-flip-id="ci-day" aria-hidden="true" />}</button>)}
      </div>
      <ul className="ci-roll" aria-live="polite">
        {classesOn(day).map((c) => <li key={day + c.time + c.name}><span>{c.time}</span><div><b>{c.name}</b><span>{c.coach}, {c.minutes} minutes</span></div></li>)}
      </ul>
    </div>
  );
}
