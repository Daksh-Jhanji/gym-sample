"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useMotion } from "@/lib/gsap";

const VIEWS = ["hero", "cardio", "rack", "kettle"] as const;

/** The gym behind the glass. Scrolling the page walks the camera through it. */
export function Room() {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, ({ phone }) => {
    const [hero, cardio, rack, kettle] = gsap.utils.toArray<HTMLElement>(".room-view");
    const s = phone ? 0.6 : 1;
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: document.documentElement, start: 0, end: "max", scrub: 1 },
    });
    // Walk up to the treadmills, turn to the rack, look down at the kettlebells, step back out.
    tl.fromTo(hero, { scale: 1.04, xPercent: 0 }, { scale: 1.75, xPercent: 7 * s, yPercent: -2, duration: 26 }, 0)
      .fromTo(cardio, { opacity: 0 }, { opacity: 1, duration: 6 }, 20)
      .fromTo(cardio, { scale: 1.06, xPercent: 5 * s }, { scale: 1.4, xPercent: -9 * s, duration: 32 }, 20)
      .set(hero, { scale: 1.5, xPercent: 0, yPercent: 0 }, 27)
      .fromTo(rack, { opacity: 0 }, { opacity: 1, duration: 6 }, 45)
      .fromTo(rack, { scale: 1.08, xPercent: 6 * s }, { scale: 1.42, xPercent: -7 * s, duration: 29 }, 45)
      .fromTo(kettle, { opacity: 0 }, { opacity: 1, duration: 6 }, 68)
      .fromTo(kettle, { scale: 1.45, yPercent: -5 }, { scale: 1.06, yPercent: 0, duration: 24 }, 68)
      .set([cardio, rack], { opacity: 0 }, 75)
      .to(kettle, { opacity: 0, duration: 6 }, 86)
      .to(hero, { scale: 1, duration: 14 }, 86);
    gsap.fromTo(".room-shade", { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: document.getElementById("top"), start: "top top", end: "bottom 30%", scrub: true } });
  });
  return (
    <div ref={ref} className="room" aria-hidden="true">
      {VIEWS.map((v, i) => (
        <div key={v} className="room-view" style={i ? { opacity: 0 } : undefined}>
          <Image src={`/images/glass/${v}.webp`} alt="" fill sizes="(max-width: 820px) 160vw, 120vw" preload={i === 0} loading={i ? "eager" : undefined} fetchPriority={i === 0 ? "high" : "low"} />
        </div>
      ))}
      <div className="room-base" />
      <div className="room-shade" />
    </div>
  );
}
