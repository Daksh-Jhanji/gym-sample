"use client";

import { useRef } from "react";
import { TRAINERS } from "@/content/gym";
import { gsap, useMotion } from "@/lib/gsap";
import { Heading, Rule } from "./parts";

export function Coaches() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone }) => {
    gsap.utils.toArray<HTMLElement>(".cl-coach").forEach((c, i) => {
      const st = { trigger: phone ? c : ".cl-coaches", start: `top ${85 - (phone ? 0 : i * 8)}%`, end: `top ${35 - (phone ? 0 : i * 8)}%`, scrub: 1 };
      gsap.fromTo(c.querySelector(".cl-letter b"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: st });
      if (!phone) gsap.fromTo(c, { y: 60 + i * 50 }, { y: -i * 24, ease: "none", scrollTrigger: { trigger: ".cl-coaches", start: "top bottom", end: "bottom top", scrub: 1 } });
    });
  });
  return (
    <section ref={ref} id="coaches" className="cl-dark cl-sec">
      <div className="wrap">
        <Heading>The people who will know your name</Heading>
        <Rule />
        <div className="cl-coaches">
          {TRAINERS.map((t) => (
            <article key={t.name} className="cl-coach">
              <span className="cl-letter" aria-hidden="true"><i>{t.name[0]}</i><b>{t.name[0]}</b></span>
              <h3>{t.name}</h3>
              <p className="cl-has">{t.focus}</p>
              <p>{t.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
