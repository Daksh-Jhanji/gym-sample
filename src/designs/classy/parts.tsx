"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { gsap, SplitText, useMotion } from "@/lib/gsap";

/** Headline revealed line by line from behind a mask. */
export function Heading({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useMotion(ref, ({ root }) => {
    const split = SplitText.create(root, {
      type: "lines", mask: "lines", linesClass: "cl-line", autoSplit: true,
      onSplit: (s) => gsap.from(s.lines, { yPercent: 112, duration: 1.5, stagger: 0.16, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 82%" } }),
    });
    return () => split.revert();
  });
  return <h2 ref={ref} className={className}>{children}</h2>;
}

/** A brass line that draws itself. */
export function Rule() {
  const ref = useRef<HTMLSpanElement>(null);
  useMotion(ref, ({ root }) => {
    gsap.from(root, { scaleX: 0, transformOrigin: "0 50%", ease: "none", scrollTrigger: { trigger: root, start: "top 95%", end: "top 55%", scrub: 0.8 } });
  });
  return <span ref={ref} className="cl-rule" aria-hidden="true" />;
}

/** Picture inside an arch, drifting slowly behind its frame. */
export function Arch({ src, alt, sizes, className = "", still = false }: { src: string; alt: string; sizes: string; className?: string; still?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, ({ root }) => {
    if (still) return;
    gsap.fromTo(root.querySelector("img"), { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 } });
  });
  return (
    <div ref={ref} className={`cl-arch ${className}`}>
      <div><Image src={`/images/classy/${src}.webp`} alt={alt} fill sizes={sizes} /></div>
    </div>
  );
}

type Tone = "blush" | "ox" | "dark";

/** The next room's colour arrives as an arch that widens to the full page. */
export function Curtain({ from, to, id, children }: { from: Tone; to: Tone; id: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, ({ phone }) => {
    gsap.fromTo(".cl-curtain-in",
      { clipPath: phone ? "inset(0% 10% 0% 10% round 50vw 50vw 0vw 0vw)" : "inset(0% 22% 0% 22% round 50vw 50vw 0vw 0vw)" },
      { clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 48%", scrub: 0.4 } });
  });
  return (
    <div ref={ref} className={`cl-${from}`}>
      <section id={id} className={`cl-curtain-in cl-sec cl-${to}`}>{children}</section>
    </div>
  );
}
