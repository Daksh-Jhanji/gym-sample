"use client";

import { useRef } from "react";
import { gsap, useMotion } from "@/lib/gsap";
import { Bar, PLATES } from "./bar";

const REASONS = [
  { id: "red", head: "Equipment that is looked after", text: "Four racks and calibrated plates. Anything that breaks is fixed the same week." },
  { id: "blue", head: "Coaches on the floor", text: "Somebody is always there to check your form. You do not need to book them." },
  { id: "yellow", head: "Prices you can read", text: "Four plans, printed below. No joining fee and no phone call to find out." },
  { id: "green", head: "Open when you are free", text: "From 5:30 am to 10:30 pm, and on Sunday mornings." },
] as const;
const EMPTY = 20;
const FULL = EMPTY + PLATES.reduce((n, p) => n + p.kg * 2, 0);

/** A pinned barbell. Each plate that slides on brings one reason to join, then the bar goes up. */
export function Loading() {
  const ref = useRef<HTMLElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  useMotion(ref, ({ phone, root }) => {
    const kg = { v: EMPTY };
    const show = () => { if (num.current) num.current.textContent = String(Math.round(kg.v)); };
    show();
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top+=44", end: "bottom bottom", scrub: 0.35 } });
    tl.fromTo(".mi-load .mi-bar", { scaleX: 0.9 }, { scaleX: 1, duration: 0.4 }, 0);
    let total = EMPTY;
    REASONS.forEach((r, i) => {
      const at = 0.35 + i;
      total += PLATES[i].kg * 2;
      tl.fromTo(`.mi-load .left.${r.id}`, { xPercent: phone ? -30 : -36 }, { xPercent: 0, duration: 0.62, ease: "power3.out" }, at)
        .fromTo(`.mi-load .right.${r.id}`, { xPercent: phone ? 30 : 36 }, { xPercent: 0, duration: 0.62, ease: "power3.out" }, at)
        .to(".mi-load .mi-bar", { y: 7, duration: 0.06, repeat: 1, yoyo: true }, at + 0.42)
        .to(kg, { v: total, duration: 0.45, onUpdate: show }, at + 0.15)
        .fromTo(`.mi-reason.${r.id}`, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "power2.inOut" }, at + 0.12);
      if (i < REASONS.length - 1) tl.to(`.mi-reason.${r.id}`, { clipPath: "inset(0% 0% 0% 100%)", duration: 0.25, ease: "power2.inOut" }, at + 0.95);
    });
    tl.fromTo(".mi-kg", { fontVariationSettings: '"wdth" 62, "wght" 400' }, { fontVariationSettings: '"wdth" 118, "wght" 850', duration: 4 }, 0.35)
      .fromTo(".mi-load .left.collar", { xPercent: -30 }, { xPercent: 0, duration: 0.4, ease: "power3.out" }, 4.1)
      .fromTo(".mi-load .right.collar", { xPercent: 30 }, { xPercent: 0, duration: 0.4, ease: "power3.out" }, 4.1)
      .to(".mi-load .mi-bar", { y: 12, duration: 0.18, ease: "power1.out" }, 4.75)
      .to(".mi-load .mi-bar", { y: () => -window.innerHeight * 0.92, duration: 1.1, ease: "power2.in" }, 4.93)
      .to(".mi-load-page", { clipPath: "inset(0% 0% 100% 0%)", duration: 0.86, ease: "power2.in" }, 5.12);
  });
  return (
    <section ref={ref} id="why" className="mi-load">
      <div className="mi-load-pin">
        <div className="mi-load-page">
          <h2 className="sr-only">Why train here</h2>
          <p className="wrap mi-kg"><span ref={num}>{FULL}</span> kg</p>
          <div className="wrap mi-reasons">{REASONS.map((r) => <div key={r.id} className={`mi-reason ${r.id}`}><h3>{r.head}</h3><p>{r.text}</p></div>)}</div>
        </div>
        <Bar alt="Barbell loaded with red, blue, yellow and green plates" eager />
      </div>
    </section>
  );
}
