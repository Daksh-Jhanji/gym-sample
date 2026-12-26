"use client";

import { useRef } from "react";
import { TRAINERS } from "@/content/gym";
import { gsap, useMotion } from "@/lib/gsap";
import { Head } from "./parts";

export function Coaches() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, () => {
    gsap.utils.toArray<HTMLElement>(".mi-coach").forEach((c) => {
      const st = { trigger: c, start: "top 95%", end: "top 40%", scrub: 0.2 };
      gsap.fromTo(c.querySelector("h3"), { fontVariationSettings: '"wdth" 62, "wght" 200' }, { fontVariationSettings: '"wdth" 125, "wght" 800', ease: "none", scrollTrigger: st });
      gsap.fromTo(c.querySelector("i"), { scaleX: 0 }, { scaleX: 1, transformOrigin: "0 50%", ease: "none", scrollTrigger: st });
    });
  });
  return (
    <section ref={ref} id="coaches" className="wrap mi-sec">
      <Head lines={["Coaches"]} />
      <div className="mi-coaches">
        {TRAINERS.map((t) => <article key={t.name} className="mi-coach"><i aria-hidden="true" /><h3>{t.name}</h3><div><b>{t.focus}</b><p>{t.bio}</p></div></article>)}
      </div>
    </section>
  );
}
