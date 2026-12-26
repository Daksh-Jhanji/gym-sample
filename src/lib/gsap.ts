"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };

const OK = "(prefers-reduced-motion: no-preference)";

/**
 * Runs scroll motion in a cleaned-up scope, once for phones and once for larger screens.
 * Nothing runs with reduced motion, so the plain, fully visible page stays.
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (c: { phone: boolean; root: HTMLElement }) => void | (() => void),
) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(
        { desktop: `(min-width: 821px) and ${OK}`, phone: `(max-width: 820px) and ${OK}` },
        (ctx) => setup({ phone: Boolean(ctx.conditions?.phone), root }),
        root,
      );
    },
    { scope },
  );
}

export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
