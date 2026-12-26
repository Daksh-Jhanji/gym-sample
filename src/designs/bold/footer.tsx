"use client";

import { useRef } from "react";
import { DISCLAIMER } from "@/content/gym";
import { longest, nameLines } from "@/lib/gym";
import { gsap, reducedMotion, SplitText, useMotion } from "@/lib/gsap";

/** The name falls in, one heavy letter at a time. Tap a letter to kick it. */
export function Footer({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const lines = nameLines(gym, 8);
  useMotion(ref, ({ root }) => {
    const split = SplitText.create(".bd-foot-name b", { type: "chars", charsClass: "bd-ch", aria: "none" });
    gsap.from(split.chars, { y: () => -window.innerHeight * 0.9, rotation: () => gsap.utils.random(-70, 70), duration: 1.15, stagger: { each: 0.06, from: "random" }, ease: "bounce.out", scrollTrigger: { trigger: root, start: "top 45%", toggleActions: "play none none reset" } });
    return () => split.revert();
  });
  const kick = (e: React.PointerEvent) => {
    const ch = e.target instanceof Element ? e.target.closest(".bd-ch") : null;
    if (!ch || reducedMotion() || gsap.isTweening(ch)) return;
    gsap.timeline().to(ch, { y: -70, rotation: gsap.utils.random(-30, 30), duration: 0.25, ease: "power2.out" }).to(ch, { y: 0, rotation: 0, duration: 0.7, ease: "bounce.out" });
  };
  return (
    <footer ref={ref} className="bd-foot" style={{ "--len": longest(lines) } as React.CSSProperties}>
      <p className="bd-foot-name" onPointerOver={kick} onPointerDown={kick}><span className="sr-only">{gym}</span><span aria-hidden="true">{lines.map((l) => <b key={l}>{l}</b>)}</span></p>
      <div className="wrap bd-foot-row"><p>{DISCLAIMER}</p><a href="#top">Back up there</a></div>
    </footer>
  );
}
