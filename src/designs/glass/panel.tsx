"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, SplitText, useMotion } from "@/lib/gsap";

export function Panel({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" | "li" }) {
  return (
    <Tag className={`g ${className}`}>
      <span className="g-edge" aria-hidden="true"><i className="g-light" /></span>
      {children}
    </Tag>
  );
}

/** Moves a soft highlight inside whichever panel the pointer is over. */
export function PointerLight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let current: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const panel = e.target instanceof Element ? e.target.closest<HTMLElement>(".g") : null;
      const light = panel?.querySelector<HTMLElement>(".g-light") ?? null;
      if (current && current !== light) gsap.to(current, { opacity: 0, duration: 0.5 });
      if (light && panel) {
        const box = panel.getBoundingClientRect();
        const to = { x: e.clientX - box.left, y: e.clientY - box.top };
        if (current !== light) gsap.set(light, to);
        gsap.to(light, { ...to, opacity: 1, duration: 0.45, ease: "power2.out", overwrite: "auto" });
      }
      current = light;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
}

/** Heading whose lines tilt up into place like a pane being raised. */
export function Title({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useMotion(ref, ({ root }) => {
    const split = SplitText.create(root, { type: "lines", autoSplit: true, onSplit: (s) =>
      gsap.from(s.lines, { yPercent: 70, rotationX: -55, opacity: 0, transformPerspective: 700, transformOrigin: "50% 100%", stagger: 0.12, ease: "power2.out", scrollTrigger: { trigger: root, start: "top 92%", end: "top 62%", scrub: 0.6 } }),
    });
    return () => split.revert();
  });
  return <h2 ref={ref} className={className}>{children}</h2>;
}
