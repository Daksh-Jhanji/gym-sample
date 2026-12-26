"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";

export interface DetailRow {
  id: string;
  head: ReactNode;
  body: ReactNode;
}

/**
 * One question open at a time, built on <details> so it works without scripts.
 * Rows slide to their new place with transforms and the answer is uncovered with a clip.
 */
export function SmoothDetails({ rows, className, ease = "power3.inOut", duration = 0.5 }: { rows: readonly DetailRow[]; className: string; ease?: string; duration?: number }) {
  const root = useRef<HTMLDivElement>(null);

  const toggle = (e: MouseEvent<HTMLElement>) => {
    const host = root.current;
    const row = e.currentTarget.closest("details");
    if (!host || !row || reducedMotion()) return;
    e.preventDefault();
    const all = [...host.querySelectorAll("details")];
    gsap.killTweensOf(all);
    gsap.set(all, { clearProps: "transform" });
    const before = all.map((r) => r.offsetTop);
    const opening = !row.open;
    all.forEach((r) => (r.open = opening && r === row));
    all.forEach((r, i) => {
      const delta = before[i] - r.offsetTop;
      if (delta) gsap.from(r, { y: delta, duration, ease, clearProps: "transform" });
    });
    const answer = row.querySelector(".detail-body");
    if (opening && answer) gsap.fromTo(answer, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration, ease, clearProps: "clipPath" });
  };

  return (
    <div ref={root} className={className}>
      {rows.map((r, i) => (
        <details key={r.id} open={i === 0}>
          <summary onClick={toggle}>{r.head}</summary>
          <div className="detail-body">{r.body}</div>
        </details>
      ))}
    </div>
  );
}
