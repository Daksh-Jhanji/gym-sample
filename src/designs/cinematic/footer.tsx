"use client";

import { useRef } from "react";
import { DISCLAIMER } from "@/content/gym";
import { longest, nameLines } from "@/lib/gym";
import { gsap, useMotion } from "@/lib/gsap";

/** Last shot: the letterbox opens on the name and one line of light passes over it. */
export function Footer({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const lines = nameLines(gym, 7);
  useMotion(ref, ({ root }) => {
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top 70%", end: "bottom bottom", scrub: 0.5 } });
    tl.fromTo(".ci-foot-in", { clipPath: "inset(49% 0% 49% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power2.inOut" }, 0)
      .fromTo(".ci-foot-name", { scale: 1.35 }, { scale: 1, duration: 1, ease: "power2.out" }, 0)
      .fromTo(".ci-foot-lit", { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: 0.6 }, 0.4)
      .fromTo(".ci-foot-ray", { xPercent: 0 }, { xPercent: 100, duration: 0.6 }, 0.4);
  });
  const name = lines.map((l) => <span key={l}>{l}</span>);
  return (
    <footer ref={ref} className="ci-foot" style={{ "--len": longest(lines) } as React.CSSProperties}>
      <div className="ci-foot-in">
        <div className="ci-foot-name"><p className="ci-foot-dim" aria-hidden="true">{name}</p><p className="ci-foot-lit">{name}</p><span className="ci-foot-ray" aria-hidden="true" /></div>
        <div className="wrap ci-foot-row"><p>{DISCLAIMER}</p><a href="#top">Play it again</a></div>
      </div>
    </footer>
  );
}
