"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { TRAINERS } from "@/content/gym";
import { gsap, useMotion } from "@/lib/gsap";
import { Title } from "./parts";

const LOOK = ["rack", "dumb-wide", "bag"] as const;

export function Coaches() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    const panel = root?.querySelector<HTMLElement>(".ci-follow");
    const list = root?.querySelector<HTMLElement>(".ci-people");
    if (!root || !panel || !list || !window.matchMedia("(hover: hover) and (min-width: 821px) and (prefers-reduced-motion: no-preference)").matches) return;
    const reel = panel.querySelector(".ci-reel");
    const x = gsap.quickTo(panel, "x", { duration: 0.7, ease: "power3" });
    const y = gsap.quickTo(panel, "y", { duration: 0.7, ease: "power3" });
    const tilt = gsap.quickTo(panel, "rotation", { duration: 0.9, ease: "power3" });
    let last = 0;
    const move = (e: PointerEvent) => {
      const b = list.getBoundingClientRect();
      x(e.clientX - b.left);
      y(e.clientY - b.top);
      tilt(gsap.utils.clamp(-9, 9, (e.clientX - last) * 0.5));
      last = e.clientX;
      const i = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-i]")?.dataset.i : undefined;
      if (i) gsap.to(reel, { yPercent: (-100 / LOOK.length) * Number(i), duration: 0.7, ease: "expo.out", overwrite: true });
    };
    const show = (e: PointerEvent) => {
      const b = list.getBoundingClientRect();
      gsap.set(panel, { x: e.clientX - b.left, y: e.clientY - b.top });
      gsap.to(panel, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "expo.out" });
    };
    const hide = () => gsap.to(panel, { clipPath: "inset(50% 0% 50% 0%)", duration: 0.45, ease: "expo.inOut" });
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerenter", show);
    list.addEventListener("pointerleave", hide);
    return () => {
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerenter", show);
      list.removeEventListener("pointerleave", hide);
      gsap.killTweensOf([panel, reel]);
    };
  }, []);
  useMotion(ref, ({ phone }) => {
    gsap.utils.toArray<HTMLElement>(".ci-person").forEach((p) => {
      gsap.from(p.querySelector("h3"), { xPercent: phone ? 25 : 18, opacity: 0.15, ease: "none", scrollTrigger: { trigger: p, start: "top 100%", end: "top 55%", scrub: 0.4 } });
      if (phone) gsap.fromTo(p.querySelector(".ci-person-img img"), { yPercent: -12, scale: 1.3 }, { yPercent: 12, scale: 1.3, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });
  return (
    <div ref={ref} className="wrap">
      <Title>Three coaches</Title>
      <div className="ci-people">
        {TRAINERS.map((t, i) => (
          <article key={t.name} className="ci-person" data-i={i}>
            <div className="ci-person-img" aria-hidden="true"><Image src={`/images/cinematic/${LOOK[i]}.webp`} alt="" fill sizes="90vw" /></div>
            <h3>{t.name}</h3><div><b>{t.focus}</b><p>{t.bio}</p></div>
          </article>
        ))}
        <div className="ci-follow" aria-hidden="true"><div className="ci-reel">{LOOK.map((l) => <span key={l}><Image src={`/images/cinematic/${l}.webp`} alt="" fill sizes="380px" /></span>)}</div></div>
      </div>
    </div>
  );
}
