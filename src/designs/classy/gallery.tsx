"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { Heading } from "./parts";

const PICS = [
  { src: "hero", at: "50% 70%", zoom: 1.2, cap: "The long room, set for the evening", alt: "The panelled room with arched mirrors and lamps" },
  { src: "hero", at: "66% 92%", zoom: 2.3, cap: "A brass kettlebell, polished every Sunday", alt: "Brass kettlebell on a wooden floor" },
  { src: "hero", at: "50% 62%", zoom: 2.1, cap: "Three shelves, every pair in its place", alt: "Wall rack of dumbbells between brass lamps" },
  { src: "dumb", at: "50% 45%", zoom: 1.25, cap: "Brass handles that warm to the hand", alt: "Pair of dumbbells with brass handles" },
] as const;

/** One wide arched window. Each picture opens from the middle like a pair of doors. */
export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const [now, setNow] = useState(0);
  const [prev, setPrev] = useState(0);
  const go = (step: number) => { setPrev(now); setNow((now + step + PICS.length) % PICS.length); };
  useGSAP(
    () => {
      if (now === prev || reducedMotion()) return;
      gsap.fromTo(".cl-pic.now", { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut" });
      gsap.fromTo(".cl-pic.now .cl-pic-in", { scale: 1.18 }, { scale: 1, duration: 1.7, ease: "power3.out" });
      gsap.from(".cl-cap span", { yPercent: 110, duration: 1, delay: 0.4, ease: "power3.out" });
    },
    { dependencies: [now], scope: ref },
  );
  return (
    <section ref={ref} id="gallery" className="cl-dark cl-sec">
      <div className="wrap">
        <Heading>Details worth noticing</Heading>
        <div className="cl-window">
          {PICS.map((p, i) => (
            <div key={p.cap} className={`cl-pic ${i === now ? "now" : i === prev ? "prev" : ""}`} aria-hidden={i !== now}>
              <div className="cl-pic-in">
                <Image src={`/images/classy/${p.src}.webp`} alt={p.alt} fill sizes={p.zoom > 2 ? "200vw" : "100vw"} style={{ objectPosition: p.at, transform: `scale(${p.zoom})`, transformOrigin: p.at }} />
              </div>
            </div>
          ))}
        </div>
        <div className="cl-window-row">
          <p className="cl-cap" aria-live="polite"><span key={now}>{PICS[now].cap}</span></p>
          <div><button onClick={() => go(-1)}>Previous</button><button onClick={() => go(1)}>Next picture</button></div>
        </div>
      </div>
    </section>
  );
}
