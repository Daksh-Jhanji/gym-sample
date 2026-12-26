"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useMotion } from "@/lib/gsap";

/** Two bands of type. Scroll faster and they speed up; scroll back and they reverse. */
export function Marquee({ gym }: { gym: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rows = [["Boxing", "Zumba", "Barbell club", "Yoga", "HIIT", "Fat loss circuit"], [gym, "Beginners welcome", gym, "No joining fee"]];
  useMotion(ref, ({ root }) => {
    const loops = gsap.utils.toArray<HTMLElement>(".bd-mq > div").map((row, i) =>
      i ? gsap.fromTo(row, { xPercent: -50 }, { xPercent: 0, duration: 26, ease: "none", repeat: -1 }) : gsap.fromTo(row, { xPercent: 0 }, { xPercent: -50, duration: 30, ease: "none", repeat: -1 }),
    );
    loops.forEach((l) => l.totalTime(l.duration() * 50));
    const speed = { v: 1 };
    let dir = 1;
    ScrollTrigger.create({
      trigger: root, start: "top bottom", end: "bottom top",
      onToggle: (t) => loops.forEach((l) => l.paused(!t.isActive)),
      onUpdate: (t) => {
        dir = t.direction;
        gsap.killTweensOf(speed);
        speed.v = dir * gsap.utils.clamp(1, 9, 1 + Math.abs(t.getVelocity()) / 260);
        gsap.to(speed, { v: dir, duration: 0.9, ease: "power2.out", onUpdate: () => loops.forEach((l) => l.timeScale(speed.v)) });
      },
    });
  });
  return (
    <div ref={ref} className="bd-mqs" aria-hidden="true">
      {rows.map((words, i) => (
        <div key={i} className="bd-mq"><div>{Array.from({ length: 8 }, (_, k) => words.map((w, j) => <span key={`${k}-${j}`}>{w}<i /></span>))}</div></div>
      ))}
    </div>
  );
}
