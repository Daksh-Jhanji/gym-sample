"use client";

import { useRef, type RefObject } from "react";
import { Flip, reducedMotion, useGSAP } from "@/lib/gsap";

/** Slides the `[data-flip-id]` marker from the old choice to the new one. Call `mark()` before changing state. */
export function useFlipPill(scope: RefObject<HTMLElement | null>, value: unknown, vars: Flip.FromToVars = {}) {
  const state = useRef<Flip.FlipState | null>(null);
  const mark = () => {
    const pill = scope.current?.querySelector("[data-flip-id]");
    if (pill && !reducedMotion()) state.current = Flip.getState(pill);
  };
  useGSAP(
    () => {
      const pill = scope.current?.querySelector("[data-flip-id]");
      if (state.current && pill) Flip.from(state.current, { targets: pill, duration: 0.5, ease: "power3.out", ...vars });
      state.current = null;
    },
    { dependencies: [value], scope },
  );
  return mark;
}
