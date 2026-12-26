"use client";

import { useRef } from "react";
import { DISCLAIMER } from "@/content/gym";
import { longest, nameLines } from "@/lib/gym";
import { gsap, useMotion } from "@/lib/gsap";
import { Bar } from "./bar";

/** The loaded bar comes up from the floor and carries the name to the top. */
export function Footer({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const lines = nameLines(gym, 8);
  useMotion(ref, ({ root }) => {
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top 60%", end: "bottom bottom", scrub: 0.4 } });
    tl.fromTo(".mi-press", { yPercent: 62 }, { yPercent: 0, duration: 1, ease: "power2.inOut" }, 0)
      .fromTo(".mi-foot-name span", { fontVariationSettings: '"wdth" 62, "wght" 250' }, { fontVariationSettings: '"wdth" 100, "wght" 850', duration: 1 }, 0);
  });
  return (
    <footer ref={ref} className="mi-foot" style={{ "--len": longest(lines) } as React.CSSProperties}>
      <div className="mi-press">
        <p className="mi-foot-name">{lines.map((l) => <span key={l}>{l}</span>)}</p>
        <Bar alt="" />
      </div>
      <div className="wrap mi-foot-row"><p>{DISCLAIMER}</p><a href="#top">Top</a></div>
    </footer>
  );
}
