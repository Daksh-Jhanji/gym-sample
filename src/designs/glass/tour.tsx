"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useMotion } from "@/lib/gsap";
import { Title } from "./panel";

const PICS = [
  { img: "hero", alt: "The whole training floor at dusk", cap: "The main floor, from the door" },
  { img: "dumb", alt: "Dumbbell shelves by the window", cap: "Free weights by the window" },
  { img: "kettle", alt: "Three kettlebells on the open floor", cap: "Open floor for classes" },
  { img: "cardio", alt: "Treadmills in a row", cap: "Cardio, facing west" },
  { img: "rack", alt: "The rack with coral and blue plates", cap: "Rack one of four" },
] as const;

/** Window panes at different distances. On phones it is a normal swipe row. */
export function Tour() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone }) => {
    if (phone) {
      gsap.from(".gl-pic", { x: 160, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".gl-pics", start: "top 90%", end: "top 45%", scrub: 0.5 } });
      return;
    }
    const speed = [40, 210, -60, 150, 260];
    gsap.utils.toArray<HTMLElement>(".gl-pic").forEach((p, i) => {
      gsap.fromTo(p, { y: speed[i] }, { y: -speed[i], ease: "none", scrollTrigger: { trigger: ".gl-pics", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(p.querySelector("img"), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });
  return (
    <section ref={ref} id="tour" className="gl-sec gl-tour">
      <div className="wrap"><Title>Have a look around</Title></div>
      <div className="gl-pics wrap" tabIndex={0} role="group" aria-label="Pictures of the gym">
        {PICS.map((p) => (
          <figure key={p.img} className="gl-pic">
            <div><Image src={`/images/glass/${p.img}.webp`} alt={p.alt} fill sizes="(max-width: 820px) 80vw, 50vw" /></div>
            <figcaption>{p.cap}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
