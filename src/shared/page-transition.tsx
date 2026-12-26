"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, reducedMotion } from "@/lib/gsap";

let layer: HTMLDivElement | null = null;

/** Grows a clone of the clicked preview until it fills the screen, then calls `go`. */
export function growInto(source: HTMLElement, go: () => void) {
  if (!layer || reducedMotion()) return go();
  const box = source.getBoundingClientRect();
  const clone = source.cloneNode(true) as HTMLElement;
  clone.removeAttribute("style");
  layer.replaceChildren(clone);
  layer.style.display = "block";
  layer.style.background = source.dataset.bar ?? "#000";
  // The page has the demo bar above it, so the preview lands just below that.
  const bar = 44;
  gsap.set(layer, { autoAlpha: 1 });
  gsap.fromTo(
    layer,
    { clipPath: `inset(${box.top}px ${window.innerWidth - box.right}px ${window.innerHeight - box.bottom}px ${box.left}px round 10px)` },
    { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: 0.85, ease: "expo.inOut", onComplete: go },
  );
  gsap.fromTo(
    clone,
    { x: box.left, y: box.top, scaleX: box.width / window.innerWidth, scaleY: box.width / window.innerWidth },
    { x: 0, y: bar, scaleX: 1, scaleY: 1, duration: 0.85, ease: "expo.inOut" },
  );
}

export function PageTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    layer = ref.current;
    return () => {
      layer = null;
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.style.display !== "block") return;
    const tween = gsap.to(el, {
      autoAlpha: 0,
      duration: 0.5,
      delay: 0.15,
      onComplete: () => {
        el.style.display = "none";
        el.replaceChildren();
      },
    });
    return () => {
      tween.progress(1);
    };
  }, [pathname]);

  return <div ref={ref} className="page-transition" aria-hidden="true" />;
}
