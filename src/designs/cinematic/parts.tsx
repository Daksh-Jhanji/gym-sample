"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useMotion } from "@/lib/gsap";

/** Large text that lights up word by word. */
export function Lit({ children, as: Tag = "p", className = "" }: { children: string; as?: "p" | "h2"; className?: string }) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);
  useMotion(ref, ({ root }) => {
    const split = SplitText.create(root, { type: "words", aria: "none" });
    gsap.fromTo(split.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: root, start: "top 82%", end: "bottom 48%", scrub: 0.3 } });
    return () => split.revert();
  });
  return <Tag ref={ref} className={`ci-lit ${className}`}>{children}</Tag>;
}

/** Heading that racks into focus: letters close up from wide tracking. */
export function Title({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useMotion(ref, ({ root }) => {
    const split = SplitText.create(root, { type: "words,chars", mask: "words", autoSplit: true, onSplit: (s) =>
      gsap.from(s.chars, { yPercent: 105, xPercent: (i) => (i - s.chars.length / 2) * 6, stagger: 0.014, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 84%" } }) });
    return () => split.revert();
  });
  return <h2 ref={ref} className="ci-title">{children}</h2>;
}

/** A thin line of ice-blue light that shows how far through the film you are. */
export function Progress() {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, ({ root }) => {
    gsap.fromTo(root.firstElementChild, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.documentElement, start: 0, end: "max", scrub: 0.2 } });
  });
  return <div ref={ref} className="ci-progress" aria-hidden="true"><span /></div>;
}

/** Section that opens like a widening film frame. */
export function Frame({ id, tone, children, className = "" }: { id: string; tone: "pearl" | "dark"; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ root, phone }) => {
    gsap.fromTo(root, { clipPath: phone ? "inset(5% 0% 0% 0%)" : "inset(12% 9% 0% 9%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "top 40%", scrub: 0.3 } });
  });
  return <section ref={ref} id={id} className={`ci-sec ci-${tone} ${className}`}>{children}</section>;
}
