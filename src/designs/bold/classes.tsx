"use client";

import { useRef, useState } from "react";
import { DAYS, DAYS_LONG } from "@/content/gym";
import { classesOn } from "@/lib/gym";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { useToday } from "@/shared/use-today";
import { Section } from "./parts";

export function Classes() {
  const ref = useRef<HTMLDivElement>(null);
  const today = useToday();
  const [picked, setPicked] = useState<number | null>(null);
  const day = picked ?? today;
  useGSAP(
    () => {
      if (picked === null || reducedMotion()) return;
      // Gather into a pile, riffle, then deal out.
      const cards = gsap.utils.toArray<HTMLElement>(".bd-class");
      const pile = cards[0];
      if (!pile) return;
      cards.forEach((c, i) => {
        gsap.timeline({ defaults: { ease: "power2.inOut" } })
          .set(c, { x: pile.offsetLeft - c.offsetLeft + 60, y: pile.offsetTop - c.offsetTop + i * 4, rotation: gsap.utils.random(-14, 14), zIndex: cards.length - i })
          .to(c, { x: `+=${i % 2 ? 90 : -50}`, rotation: `+=${i % 2 ? 12 : -12}`, duration: 0.13 })
          .to(c, { x: pile.offsetLeft - c.offsetLeft + 60, duration: 0.13 })
          .to(c, { x: 0, y: 0, rotation: 0, duration: 0.6, ease: "back.out(1.7)" }, `+=${i * 0.05}`)
          .set(c, { clearProps: "zIndex,transform" });
      });
    },
    { dependencies: [day], scope: ref },
  );
  return (
    <Section id="classes" color="white" from="pink" title="Pick a class. Show up. Sweat." slot={{ rot: 1130, dir: "left" }}>
      <div ref={ref}>
        <div className="bd-days" role="group" aria-label="Choose a day">
          {DAYS.map((d, i) => <button key={d} className="bd-btn" aria-pressed={day === i} onClick={() => setPicked(i)}><span>{d}<span className="sr-only">{DAYS_LONG[i].slice(3)}</span></span></button>)}
        </div>
        <div className="bd-classes" aria-live="polite">
          {classesOn(day).map((c) => (
            <article key={day + c.time + c.name} className="bd-box bd-class"><p className="bd-time">{c.time}</p><h3>{c.name}</h3><p>{c.minutes} minutes with {c.coach}</p></article>
          ))}
        </div>
      </div>
    </Section>
  );
}
