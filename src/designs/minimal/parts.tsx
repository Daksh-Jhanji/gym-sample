"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useMotion } from "@/lib/gsap";

/** Heading whose letters widen and gain weight as it crosses the screen. Lines never wrap, so nothing else moves. */
export function Head({ lines, className = "" }: { lines: readonly string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useMotion(ref, () => {
    gsap.utils.toArray<HTMLElement>("span").forEach((l) =>
      gsap.fromTo(l, { fontVariationSettings: '"wdth" 62, "wght" 300' }, { fontVariationSettings: '"wdth" 112, "wght" 800', ease: "none", scrollTrigger: { trigger: l, start: "top 98%", end: "top 48%", scrub: 0.2 } }),
    );
  });
  return <h2 ref={ref} className={`mi-head ${className}`}>{lines.map((l) => <span key={l}>{l} </span>)}</h2>;
}

/** Picture uncovered by a hard straight wipe. */
export function Wipe({ src, alt, sizes, from = "left", position }: { src: string; alt: string; sizes: string; from?: "left" | "right" | "bottom"; position?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, ({ root }) => {
    const shut = { left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)", bottom: "inset(100% 0% 0% 0%)" }[from];
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 78%" }, defaults: { duration: 0.9, ease: "power4.inOut" } });
    tl.fromTo(root.firstElementChild, { clipPath: shut }, { clipPath: "inset(0% 0% 0% 0%)" }).fromTo(root.querySelector("img"), { scale: 1.3 }, { scale: 1 }, 0);
  });
  return <div ref={ref} className="mi-wipe"><div><Image src={`/images/minimal/${src}.webp`} alt={alt} fill sizes={sizes} style={{ objectPosition: position }} /></div></div>;
}

/** The gym name at poster size, crossing at its own speed. */
export function Drift({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, ({ root }) => {
    gsap.fromTo(root.firstElementChild, { xPercent: 0 }, { xPercent: -50, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.3 } });
  });
  return <div ref={ref} className="mi-drift" aria-hidden="true"><p>{Array.from({ length: 6 }, (_, i) => <span key={i}>{text}</span>)}</p></div>;
}
