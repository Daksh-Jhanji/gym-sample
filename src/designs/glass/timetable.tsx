"use client";

import { useRef, useState } from "react";
import { DAYS, DAYS_LONG } from "@/content/gym";
import { classesOn } from "@/lib/gym";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { useFlipPill } from "@/shared/use-flip-pill";
import { useToday } from "@/shared/use-today";
import { Panel, Title } from "./panel";

export function Timetable() {
  const ref = useRef<HTMLElement>(null);
  const today = useToday();
  const [picked, setPicked] = useState<number | null>(null);
  const day = picked ?? today;
  const dir = useRef(1);
  const mark = useFlipPill(ref, day);

  useGSAP(
    () => {
      if (picked === null || reducedMotion()) return;
      gsap.from(".gl-class", { x: 50 * dir.current, opacity: 0, stagger: 0.05, duration: 0.5, ease: "power3.out" });
    },
    { dependencies: [day], scope: ref },
  );

  return (
    <section ref={ref} id="week" className="wrap gl-sec">
      <Title>This week&apos;s classes</Title>
      <Panel className="gl-week">
        <div className="gl-days" role="group" aria-label="Choose a day">
          {DAYS.map((d, i) => (
            <button key={d} aria-pressed={i === day} onClick={() => { mark(); dir.current = i > day ? 1 : -1; setPicked(i); }}>
              {i === day && <span className="gl-pill" data-flip-id="day" aria-hidden="true" />}
              <span>{d}<span className="sr-only">{DAYS_LONG[i].slice(3)}</span></span>
            </button>
          ))}
        </div>
        <ul aria-live="polite" aria-label={`Classes on ${DAYS_LONG[day]}`}>
          {classesOn(day).map((c) => (
            <li key={c.time + c.name} className="gl-class"><span>{c.time}</span><b>{c.name}</b><span>{c.minutes} min with {c.coach}</span></li>
          ))}
        </ul>
      </Panel>
    </section>
  );
}
