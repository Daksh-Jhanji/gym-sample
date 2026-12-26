"use client";

import { useRef } from "react";
import { TRAINERS } from "@/content/gym";
import { gsap, useMotion } from "@/lib/gsap";
import { Panel, Title } from "./panel";

export function Coaches() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone }) => {
    // Three glass doors that swing open into line.
    gsap.utils.toArray<HTMLElement>(".gl-coach").forEach((door, i) => {
      gsap.from(door, {
        rotationY: phone ? 28 : 62 - i * 6, x: phone ? 60 : 60 * i, transformPerspective: 1100, transformOrigin: "0% 50%", ease: "power1.out",
        scrollTrigger: { trigger: phone ? door : ".gl-doors", start: "top 95%", end: "top 45%", scrub: 0.6 },
      });
      gsap.fromTo(door.querySelector(".gl-coach-letter"), { yPercent: 18 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: door, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });
  return (
    <section ref={ref} id="coaches" className="wrap gl-sec">
      <Title>Coaches who know your name</Title>
      <div className="gl-doors">
        {TRAINERS.map((t) => (
          <Panel key={t.name} as="article" className="gl-coach">
            <span className="gl-coach-letter" aria-hidden="true">{t.name[0]}</span>
            <h3>{t.name}</h3>
            <p><b>{t.focus}</b></p>
            <p>{t.bio}</p>
          </Panel>
        ))}
      </div>
    </section>
  );
}
