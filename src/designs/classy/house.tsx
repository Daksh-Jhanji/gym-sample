"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useMotion } from "@/lib/gsap";

const ROOMS = [
  { img: "rack", alt: "Power rack with a leather bench and brass bar", name: "The rack room", text: "Four racks, each with its own bench and bar. Your coach has it ready before you arrive.", has: "Squat, press, deadlift" },
  { img: "dumb", alt: "Pair of dumbbells with brass handles", name: "The weights wall", text: "Matched pairs from 2 to 45 kg, wiped down and put back after every session.", has: "Free weights and cables" },
  { img: "bag", alt: "Punching bag hanging from a brass chain", name: "The boxing corner", text: "Two heavy bags and a coach who holds the pads. Gloves and wraps are here to borrow.", has: "Boxing and conditioning" },
  { img: "mat", alt: "Red yoga mat half unrolled beside a kettlebell", name: "The quiet studio", text: "Yoga and mobility with twelve mats at most. The door closes and phones stay outside.", has: "Yoga, mobility, breathing" },
] as const;

/** Pinned on large screens, where the page walks sideways. A swipe row on phones. */
export function House() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone, root }) => {
    const track = root.querySelector<HTMLElement>(".cl-track");
    if (!track) return;
    if (phone) {
      gsap.from(".cl-room", { x: 120, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: track, start: "top 95%", end: "top 45%", scrub: 1 } });
      return;
    }
    const walk = gsap.to(track, { x: () => -(track.scrollWidth - document.documentElement.clientWidth), ease: "none", scrollTrigger: { trigger: root, start: "top top+=44", end: "bottom bottom", scrub: 0.9, invalidateOnRefresh: true } });
    gsap.fromTo(".cl-house-line", { scaleX: 0 }, { scaleX: 1, transformOrigin: "0 50%", ease: "none", scrollTrigger: { trigger: root, start: "top top+=44", end: "bottom bottom", scrub: 0.9 } });
    gsap.utils.toArray<HTMLElement>(".cl-room").forEach((room) => {
      const st = { trigger: room, containerAnimation: walk, start: "left right", end: "right left", scrub: true } as const;
      gsap.fromTo(room.querySelector("img"), { xPercent: -9, scale: 1.22 }, { xPercent: 9, scale: 1.22, ease: "none", scrollTrigger: st });
      gsap.from(room.querySelector(".cl-room-text"), { x: 180, opacity: 0, ease: "power1.out", scrollTrigger: { ...st, start: "left 75%", end: "left 25%" } });
    });
  });
  return (
    <section ref={ref} id="house" className="cl-house cl-ox">
      <div className="cl-house-pin">
        <div className="cl-track" tabIndex={0} role="group" aria-label="Rooms of the house">
          <div className="cl-house-intro"><h2>A walk through the house</h2><p>Four rooms, one after another. Keep going and we will show you each of them.</p></div>
          {ROOMS.map((r) => (
            <article key={r.name} className="cl-room">
              <div className="cl-arch"><div><Image src={`/images/classy/${r.img}.webp`} alt={r.alt} fill sizes="(max-width: 820px) 76vw, 40vw" /></div></div>
              <div className="cl-room-text"><h3>{r.name}</h3><p>{r.text}</p><p className="cl-has">{r.has}</p></div>
            </article>
          ))}
        </div>
        <span className="cl-house-line" aria-hidden="true" />
      </div>
    </section>
  );
}
