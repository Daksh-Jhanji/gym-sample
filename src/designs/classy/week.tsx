"use client";

import { useRef, useState } from "react";
import { DAYS, DAYS_LONG } from "@/content/gym";
import { classesOn } from "@/lib/gym";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { useToday } from "@/shared/use-today";
import { useFlipPill } from "@/shared/use-flip-pill";
import { Heading } from "./parts";

export function Week() {
  const ref = useRef<HTMLDivElement>(null);
  const today = useToday();
  const [picked, setPicked] = useState<number | null>(null);
  const day = picked ?? today;
  const mark = useFlipPill(ref, day, { duration: 0.8, ease: "power3.inOut" });
  useGSAP(
    () => {
      if (picked === null || reducedMotion()) return;
      gsap.from(".cl-dayname span", { yPercent: 110, duration: 1, ease: "power3.out" });
      gsap.from(".cl-class > *", { yPercent: 120, duration: 0.8, stagger: 0.025, ease: "power3.out" });
    },
    { dependencies: [day], scope: ref },
  );
  return (
    <div ref={ref} className="wrap cl-two cl-week">
      <div>
        <Heading>The week in the studio</Heading>
        <p className="cl-dayname" aria-live="polite"><span key={day}>{DAYS_LONG[day]}</span></p>
      </div>
      <div>
        <div className="cl-tabs" role="group" aria-label="Choose a day">
          {DAYS.map((d, i) => (
            <button key={d} aria-pressed={i === day} onClick={() => { mark(); setPicked(i); }}>
              {d}<span className="sr-only">{DAYS_LONG[i].slice(3)}</span>{i === day && <i data-flip-id="cl-day" aria-hidden="true" />}
            </button>
          ))}
        </div>
        <ul>
          {classesOn(day).map((c) => (
            <li key={day + c.time + c.name} className="cl-class"><span>{c.time}</span><b>{c.name}</b><span>with {c.coach}, {c.minutes} min</span></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
