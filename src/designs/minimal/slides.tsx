"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useMotion } from "@/lib/gsap";

const PICS = [
  { src: "rack", at: "50% 60%", alt: "The rack with its red bench", cap: "Rack one, set for the bench press" },
  { src: "tread-w", at: "60% 50%", alt: "Treadmill in a white room", cap: "Treadmill, belt cleaned daily" },
  { src: "mat-w", at: "45% 50%", alt: "Mat being unrolled beside a kettlebell", cap: "Studio, before the 7:15 class" },
  { src: "plate-red", at: "50% 50%", alt: "Red 25 kg plate", cap: "Calibrated plate, 25 kg" },
] as const;
const SHUT = ["", "inset(0% 0% 0% 100%)", "inset(100% 0% 0% 0%)", "inset(0% 100% 0% 0%)"];

/** Pinned on large screens: each picture cuts over the last. A swipe row on phones. */
export function Slides() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone, root }) => {
    if (phone) {
      gsap.fromTo(".mi-slide div", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", stagger: 0.12, duration: 0.8, ease: "power4.inOut", scrollTrigger: { trigger: root, start: "top 65%" } });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: "power1.inOut" }, scrollTrigger: { trigger: root, start: "top top+=44", end: "bottom bottom", scrub: 0.3 } });
    gsap.utils.toArray<HTMLElement>(".mi-slide").forEach((s, i, all) => {
      if (!i) return;
      tl.fromTo(s.querySelector("div"), { clipPath: SHUT[i] }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, i * 1.4 - 1)
        .fromTo(s.querySelector("img"), { scale: 1.35 }, { scale: 1, duration: 1 }, "<")
        .to(all[i - 1].querySelector("figcaption"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.4 }, "<")
        .fromTo(s.querySelector("figcaption"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4 }, "<0.4");
    });
    tl.to({}, { duration: 0.4 });
  });
  return (
    <section ref={ref} id="gallery" className="mi-slides" aria-label="Pictures of the gym">
      <h2 className="sr-only">Pictures</h2>
      <div className="mi-slides-pin" tabIndex={0} role="group" aria-label="Gallery">
        {PICS.map((p) => <figure key={p.src} className="mi-slide"><div><Image src={`/images/minimal/${p.src}.webp`} alt={p.alt} fill sizes="(max-width: 820px) 82vw, 100vw" style={{ objectPosition: p.at }} /></div><figcaption>{p.cap}</figcaption></figure>)}
      </div>
    </section>
  );
}
