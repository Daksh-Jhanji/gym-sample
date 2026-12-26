"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { PLANS } from "@/content/gym";
import { inr } from "@/lib/gym";
import { gsap, reducedMotion, useMotion } from "@/lib/gsap";
import { Head } from "./parts";

const COLOURS = ["green", "blue", "yellow", "red"] as const;

export function Plans() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(3);
  const plan = PLANS[i];
  useMotion(ref, ({ phone }) => {
    // A plate rolls one full turn for every pi diameters it travels.
    gsap.utils.toArray<HTMLElement>(".mi-plate").forEach((p, k) => {
      const far = phone ? 2.4 : 5.2;
      const st = { trigger: ".mi-plates", start: `top ${100 - k * 5}%`, end: `top ${48 - k * 5}%`, scrub: 0.4 };
      gsap.fromTo(p, { xPercent: -100 * far }, { xPercent: 0, ease: "power1.out", scrollTrigger: st });
      gsap.fromTo(p.querySelector(".mi-roll"), { rotation: (-360 * far) / Math.PI }, { rotation: 0, ease: "power1.out", scrollTrigger: st });
    });
  });
  const pick = (k: number, el: HTMLElement) => {
    setI(k);
    if (!reducedMotion()) gsap.fromTo(el.querySelector(".mi-turn"), { rotation: 0 }, { rotation: 360, duration: 0.9, ease: "power4.inOut", overwrite: true });
  };
  return (
    <section ref={ref} id="plans" className="mi-plans mi-sec">
      <div className="wrap">
        <Head lines={["Membership"]} />
        <div className="mi-plates" role="group" aria-label="Choose a duration">
          {PLANS.map((p, k) => (
            <button key={p.months} className="mi-plate" aria-pressed={k === i} onClick={(e) => pick(k, e.currentTarget)}>
              <span className="mi-roll"><span className="mi-turn"><Image src={`/images/minimal/plate-${COLOURS[k]}.webp`} alt="" width={640} height={640} sizes="(max-width: 820px) 45vw, 280px" /></span></span>
              <b>{p.name}</b>
            </button>
          ))}
        </div>
        <div className="mi-grid mi-deal" aria-live="polite">
          <p className="mi-cost">{inr(plan.total)}</p>
          <div>
            <h3>{plan.name}</h3>
            <p>{plan.months > 1 && `That is ${inr(plan.total / plan.months)} a month. `}{plan.note}</p>
            <p>The full gym, all classes, a locker and a shower. No joining fee.</p>
            <a className="mi-btn" href="#trial">Try it free first</a>
          </div>
        </div>
      </div>
    </section>
  );
}
