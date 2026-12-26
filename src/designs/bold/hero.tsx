"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useMotion } from "@/lib/gsap";
import { Button } from "./parts";

export function Hero({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone, root }) => {
    gsap.utils.toArray<HTMLElement>(".bd-hero h1 span").forEach((w, i) =>
      gsap.to(w, { xPercent: phone ? (i % 2 ? 7 : -7) : i % 2 ? 16 : -10, rotation: i % 2 ? 2.5 : -2.5, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.3 } }),
    );
    gsap.to(".bd-disc", { scale: 1.5, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.3 } });
  });
  return (
    <section ref={ref} id="top" className="bd-hero wrap" aria-label="Welcome">
      <div className="bd-hero-copy">
        <h1>{["No", "mirror", "selfies", "required"].map((w) => <span key={w}><b>{w} </b></span>)}</h1>
        <p>{gym} is a loud, friendly gym for people who never thought they were gym people. Come once for free.</p>
        <Button href="#join">Get my free trial</Button>
      </div>
      <div className="bd-hero-art">
        <span className="bd-disc" aria-hidden="true" />
        <span className="bd-slot" data-slot data-rot="0" aria-hidden="true"><Image src="/images/bold/hero.webp" alt="" width={648} height={648} sizes="(max-width: 820px) 80vw, 520px" preload /></span>
        <span className="bd-stk" aria-hidden="true">First visit is on us</span>
      </div>
    </section>
  );
}
