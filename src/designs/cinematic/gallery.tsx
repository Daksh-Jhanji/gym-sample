"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useMotion } from "@/lib/gsap";

const KIT = [
  { img: "dumb-wide", alt: "Pair of dumbbells with chrome handles", name: "Dumbbells", note: "2.5 to 40 kg, in pairs" },
  { img: "rack", alt: "Power rack and bench", name: "Power racks", note: "Four, each with a bench" },
  { img: "kettle", alt: "Kettlebell", name: "Kettlebells", note: "4 to 32 kg" },
  { img: "bag", alt: "Hanging punching bag", name: "Heavy bags", note: "Two, with gloves to borrow" },
  { img: "tread", alt: "Treadmill", name: "Treadmills", note: "Eight, serviced monthly" },
] as const;

/** Sideways gallery. Frames turn and come forward as they cross the middle of the screen. */
export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone, root }) => {
    const track = root.querySelector<HTMLElement>(".ci-track");
    if (!track || phone) {
      if (phone) gsap.from(".ci-kit", { x: 140, rotationY: -35, transformPerspective: 900, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: root, start: "top 75%", end: "top 20%", scrub: 0.4 } });
      return;
    }
    const run = gsap.to(track, { x: () => -(track.scrollWidth - document.documentElement.clientWidth), ease: "none", scrollTrigger: { trigger: root, start: "top top+=44", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true } });
    gsap.utils.toArray<HTMLElement>(".ci-kit").forEach((k) => {
      const box = k.querySelector(".ci-kit-box");
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: k, containerAnimation: run, start: "left right", end: "right left", scrub: true } })
        .fromTo(box, { rotationY: -38, z: -340, transformPerspective: 1400 }, { rotationY: 0, z: 0, duration: 1 })
        .to(box, { rotationY: 38, z: -340, duration: 1 });
      gsap.fromTo(k.querySelector("img"), { xPercent: -10, scale: 1.24 }, { xPercent: 10, scale: 1.24, ease: "none", scrollTrigger: { trigger: k, containerAnimation: run, start: "left right", end: "right left", scrub: true } });
    });
  });
  return (
    <section ref={ref} id="equipment" className="ci-gallery ci-dark">
      <div className="ci-gallery-pin">
        <div className="ci-track" tabIndex={0} role="group" aria-label="Equipment pictures">
          <div className="ci-gallery-intro"><h2 className="ci-title">The equipment</h2><p>Bought new, cleaned daily and spaced so nobody waits long.</p></div>
          {KIT.map((k) => (
            <figure key={k.name} className={`ci-kit ${k.img === "dumb-wide" ? "wide" : ""}`}>
              <div className="ci-kit-box"><Image src={`/images/cinematic/${k.img}.webp`} alt={k.alt} fill sizes="(max-width: 820px) 80vw, 55vw" /></div>
              <figcaption><b>{k.name}</b><span>{k.note}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
