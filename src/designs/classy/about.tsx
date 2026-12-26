"use client";

import { useRef } from "react";
import { gsap, useMotion } from "@/lib/gsap";
import { Arch, Heading, Rule } from "./parts";

const FACTS = [["250", "members at most"], ["1", "coach of your own"], ["17", "hours open each day"]] as const;

export function About() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone }) => {
    gsap.fromTo(".cl-about .cl-arch", { clipPath: "inset(38% 26% 0% 26% round 50vw 50vw 0vw 0vw)" }, { clipPath: "inset(0% 0% 0% 0% round 50vw 50vw 0vw 0vw)", ease: "power1.out", scrollTrigger: { trigger: ".cl-about .cl-arch", start: "top 90%", end: "top 25%", scrub: 0.8 } });
    if (!phone) gsap.fromTo(".cl-about-text", { y: 90 }, { y: -60, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 } });
  });
  return (
    <section ref={ref} id="about" className="cl-blush cl-sec">
      <div className="wrap cl-about">
        <Arch src="kettle" alt="Black kettlebell with a brass seal" sizes="(max-width: 820px) 90vw, 40vw" />
        <div className="cl-about-text">
          <Heading>Fewer members. Better training.</Heading>
          <p>We keep the list short on purpose. Every member has a named coach, a written plan and a review each month. Towels are fresh, plates are racked, and the music stays low enough to talk.</p>
          <Rule />
          <dl>{FACTS.map(([n, t]) => <div key={t}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
