"use client";

import { useRef } from "react";
import { gsap, useMotion } from "@/lib/gsap";

export function Hero({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone, root }) => {
    const st = { trigger: root, start: "top top+=44", end: "bottom top", scrub: 0.2 };
    gsap.fromTo(".mi-lift", { fontVariationSettings: '"wdth" 125, "wght" 850' }, { fontVariationSettings: '"wdth" 62, "wght" 250', ease: "none", scrollTrigger: st });
    gsap.to(".mi-lift", { yPercent: phone ? -10 : -26, ease: "none", scrollTrigger: st });
  });
  return (
    <section ref={ref} id="top" className="mi-hero wrap" aria-label="Welcome">
      <div className="mi-lift-box"><h1 className="mi-lift">Lift.</h1></div>
      <div className="mi-grid mi-hero-foot">
        <p>{gym} is a well-kept gym with good equipment, clear prices and coaches who pay attention.</p>
        <a className="mi-btn" href="#trial">Book a free trial</a>
      </div>
    </section>
  );
}
