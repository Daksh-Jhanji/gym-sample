"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useMotion } from "@/lib/gsap";
import { longest, nameLines } from "@/lib/gym";

/** A small arched window that grows until you have walked through it. */
export function Doorway({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const lines = nameLines(gym, 8);
  useMotion(ref, ({ phone, root }) => {
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top+=44", end: "bottom bottom", scrub: 0.7 } });
    const a = phone ? [46, 20, 0, 20] : [48, 38.5, 0, 38.5];
    const start = (g: number) => `inset(calc(${a[0]}% - ${g}px) calc(${a[1]}% - ${g}px) ${a[2]}% calc(${a[3]}% - ${g}px) round 50vw 50vw 0vw 0vw)`;
    const end = "inset(calc(0% - 0px) calc(0% - 0px) 0% calc(0% - 0px) round 0vw 0vw 0vw 0vw)";
    tl.fromTo(".cl-door-line", { clipPath: start(10) }, { clipPath: end, duration: 60, ease: "power1.in" }, 0)
      .fromTo(".cl-door-view", { clipPath: start(0) }, { clipPath: end, duration: 60, ease: "power1.in" }, 0)
      .fromTo(".cl-door-view img", { scale: phone ? 1.05 : 0.86, yPercent: phone ? 14 : 20 }, { scale: 1.12, yPercent: 0, duration: 60, ease: "power1.in" }, 0)
      .to(".cl-door-view img", { scale: 1.2, duration: 40 }, 60)
      .to(".cl-door-title", { yPercent: -45, duration: 50 }, 0)
      .to(".cl-door-side", { opacity: 0, duration: 14 }, 8)
      .fromTo(".cl-door-shade", { opacity: 0 }, { opacity: 1, duration: 22 }, 48)
      .from(".cl-door-name span span", { yPercent: 118, stagger: 6, duration: 22, ease: "power2.out" }, 56)
      .from(".cl-door-in > :not(.cl-door-name)", { opacity: 0, y: 40, stagger: 5, duration: 14, ease: "power2.out" }, 70);
  });
  return (
    <section ref={ref} id="top" className="cl-doorway" aria-label="Welcome">
      <div className="cl-door-stage">
        <div className="cl-door-title"><h1>A private place<br /> to get strong</h1></div>
        <p className="cl-door-side">A calm, coached gym with a small membership.</p>
        <p className="cl-door-side">You never wait for a rack, and you never train alone.</p>
        <span className="cl-door-line" aria-hidden="true" />
        <div className="cl-door-view">
          <Image src="/images/classy/hero.webp" alt="Panelled training room with brass lamps, arched mirrors and a wall of dumbbells" fill sizes="(max-width: 820px) 180vw, 120vw" preload fetchPriority="high" />
          <span className="cl-door-shade" aria-hidden="true" />
        </div>
        <div className="cl-door-in" style={{ "--len": longest(lines) } as React.CSSProperties}>
          <p className="cl-door-name">{lines.map((l) => <span key={l}><span>{l}</span></span>)}</p>
          <p>Come in, look around and meet the coach who would look after you.</p>
          <a className="cl-btn" href="#visit">Arrange a visit</a>
        </div>
      </div>
    </section>
  );
}
