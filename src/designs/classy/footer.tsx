"use client";

import { useRef } from "react";
import { DISCLAIMER } from "@/content/gym";
import { longest, nameLines } from "@/lib/gym";
import { gsap, useMotion } from "@/lib/gsap";

/** The name is written across the wall in brass. */
export function Footer({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const lines = nameLines(gym, 8);
  useMotion(ref, ({ root }) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 65%", end: "bottom bottom", scrub: 1 } });
    tl.fromTo(".cl-foot-arch", { clipPath: "inset(70% 30% 0% 30% round 50vw 50vw 0vw 0vw)" }, { clipPath: "inset(0% 0% 0% 0% round 50vw 50vw 0vw 0vw)", ease: "none", duration: 1 }, 0)
      .fromTo(".cl-foot-name b", { clipPath: "inset(-10% 100% -20% 0%)" }, { clipPath: "inset(-10% 0% -20% 0%)", ease: "none", stagger: 0.7, duration: 1 }, 0.1);
  });
  return (
    <footer ref={ref} className="cl-foot" style={{ "--len": longest(lines) } as React.CSSProperties}>
      <span className="cl-foot-arch" aria-hidden="true" />
      <p className="cl-foot-name">{lines.map((l) => <span key={l} className="cl-foot-line"><i aria-hidden="true">{l}</i><b>{l}</b></span>)}</p>
      <div className="wrap cl-foot-row"><p>{DISCLAIMER}</p><a href="#top">Back to the door</a></div>
    </footer>
  );
}
