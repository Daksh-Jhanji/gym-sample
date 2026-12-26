"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useMotion } from "@/lib/gsap";

const CUTS = [
  { img: "rack", alt: "Dark power rack with ice blue plates", name: "Strength", text: "Four racks and a coach within earshot. You learn the squat, press and deadlift before the weight goes up." },
  { img: "tread", alt: "Dark treadmill with ice blue rails", name: "Endurance", text: "Eight treadmills, four bikes and two rowers. Follow an interval plan or put your headphones on and walk." },
  { img: "bag", alt: "Punching bag with ice blue bands", name: "Boxing", text: "Four evenings a week with Kabir. Gloves and wraps are here, and nobody spars unless they ask to." },
  { img: "kettle", alt: "Black kettlebell with ice blue bands", name: "Classes", text: "HIIT, yoga, Zumba and barbell club. All included, whichever plan you choose." },
] as const;

/** Full-screen chapters. Each one arrives with a hard cut, not a scroll. */
export function Chapters() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ root }) => {
    const shots = gsap.utils.toArray<HTMLElement>(".ci-shot");
    let now = 0;
    gsap.set(shots.slice(1), { autoAlpha: 0 });
    const cut = (to: number) => {
      if (to === now) return;
      const back = to < now;
      const next = shots[to];
      gsap.killTweensOf([".ci-blade", ...shots, next.querySelector("h3"), next.querySelector("p")]);
      gsap.timeline()
        .to(".ci-blade", { scaleY: 1, duration: 0.16, ease: "power3.in" })
        .set(shots, { autoAlpha: (i) => (i === to ? 1 : 0) })
        .to(".ci-blade", { scaleY: 0, duration: 0.5, ease: "expo.out" })
        .fromTo(next.querySelector("h3"), { xPercent: back ? 12 : -12, clipPath: "inset(0% 100% -20% 0%)" }, { xPercent: 0, clipPath: "inset(0% 0% -20% 0%)", duration: 0.8, ease: "expo.out" }, "<")
        .fromTo(next.querySelector("p"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "<0.12");
      now = to;
    };
    ScrollTrigger.create({ trigger: root, start: "top top+=44", end: "bottom bottom", onUpdate: (t) => cut(Math.min(shots.length - 1, Math.floor(t.progress * shots.length))) });
    // Slow push in while a shot holds.
    gsap.fromTo(".ci-shot img", { scale: 1 }, { scale: 1.28, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.4 } });
  });
  return (
    <section ref={ref} id="training" className="ci-chapters ci-dark">
      <h2 className="sr-only">Training</h2>
      <div className="ci-chapters-pin">
        {CUTS.map((c) => (
          <article key={c.name} className="ci-shot">
            <div className="ci-shot-img"><Image src={`/images/cinematic/${c.img}.webp`} alt={c.alt} fill sizes="(max-width: 820px) 110vw, 62vw" /></div>
            <div className="ci-shot-text wrap"><h3>{c.name}</h3><p>{c.text}</p></div>
          </article>
        ))}
        <span className="ci-blade" aria-hidden="true" /><span className="ci-blade low" aria-hidden="true" />
      </div>
    </section>
  );
}
