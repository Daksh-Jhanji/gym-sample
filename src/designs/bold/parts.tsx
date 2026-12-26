"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useMotion } from "@/lib/gsap";

export type Color = "yellow" | "pink" | "blue" | "white" | "sky";

/** Letters slam down one by one. */
export function Slam({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useMotion(ref, ({ root }) => {
    const split = SplitText.create(root, {
      type: "words,chars", autoSplit: true,
      onSplit: (s) => gsap.from(s.chars, { scale: 2.6, y: -50, rotation: () => gsap.utils.random(-28, 28), opacity: 0, duration: 0.45, stagger: 0.022, ease: "back.out(2.2)", scrollTrigger: { trigger: root, start: "top 80%" } }),
    });
    return () => split.revert();
  });
  return <h2 ref={ref} className={className}>{children}</h2>;
}

export function Button({ href, children, tone = "pink" }: { href?: string; children: ReactNode; tone?: "pink" | "yellow" }) {
  const face = <span className={tone}>{children}</span>;
  return href ? <a className="bd-btn" href={href}>{face}</a> : <button className="bd-btn">{face}</button>;
}

interface SectionProps {
  id: string;
  color: Color;
  from: Color;
  title: string;
  /** Where the travelling dumbbell parks, and how far it has rolled by then. */
  slot: { rot: number; dir: "left" | "right" };
  children: ReactNode;
}

/** A colour block that wipes over the last one, with a heading and a parking spot for the dumbbell. */
export function Section({ id, color, from, title, slot, children }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone, root }) => {
    const right = slot.dir === "right";
    const shut = right ? "polygon(-40% 0%, -40% 0%, -60% 100%, -60% 100%)" : "polygon(140% 0%, 140% 0%, 160% 100%, 160% 100%)";
    const full = right ? "polygon(-40% 0%, 125% 0%, 105% 100%, -60% 100%)" : "polygon(140% 0%, -25% 0%, -5% 100%, 160% 100%)";
    [".bd-wipe-line", ".bd-wipe"].forEach((s, i) =>
      gsap.fromTo(s, { clipPath: shut }, { clipPath: full, ease: "none", scrollTrigger: { trigger: root, start: `top ${98 - i * 6}%`, end: `top ${50 - i * 6}%`, scrub: 0.2 } }),
    );
    gsap.utils.toArray<HTMLElement>("[data-pop]").forEach((el, i) =>
      gsap.from(el, { y: 160, x: phone ? 0 : (i % 3 - 1) * 90, rotation: i % 2 ? 11 : -11, ease: "back.out(1.6)", scrollTrigger: { trigger: el, start: "top 100%", end: "top 62%", scrub: 0.35 } }),
    );
  });
  return (
    <section ref={ref} id={id} className={`bd-sec on-${from} to-${color}`}>
      <span className="bd-wipe-line" aria-hidden="true" />
      <span className={`bd-wipe bg-${color}`} aria-hidden="true" />
      <div className="wrap bd-in">
        <div className="bd-head">
          <Slam>{title}</Slam>
          <span className="bd-slot" data-slot data-rot={slot.rot} aria-hidden="true" />
        </div>
        {children}
      </div>
    </section>
  );
}
