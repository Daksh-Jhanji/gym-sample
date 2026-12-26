"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, SplitText, useMotion } from "@/lib/gsap";
import { longest, nameLines } from "@/lib/gym";
import { film, openPose } from "./film";

const PARTS = [
  { part: "The handle", offer: "Coaching", text: "A coach sets your grip, your stance and your plan." },
  { part: "The collars", offer: "Classes", text: "Six kinds of class keep the week from falling apart." },
  { part: "The weights", offer: "Equipment", text: "Racks, machines and dumbbells from 2.5 to 40 kg." },
] as const;

export function Opening({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const lines = nameLines(gym, 7);

  useMotion(ref, ({ phone, root }) => {
    film.vertical = phone;
    film.labels = gsap.utils.toArray<HTMLElement>(".ci-label");
    const start = { ...openPose };
    const split = SplitText.create(".ci-name span", { type: "chars", aria: "none" });
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top+=44", end: "bottom bottom", scrub: 0.5 } });
    const far = phone ? 17.5 : 9.4;

    // 1. A line of light runs along the handle.
    tl.fromTo(openPose, { beam: -1.1 }, { beam: 1.1, duration: 17 }, 0)
      .fromTo(openPose, { env: 0.05 }, { env: 0.16, duration: 17 }, 0)
      .to(".ci-first", { opacity: 0, y: -40, duration: 5 }, 9)
      // 2. Pull back. The name stands behind it.
      .to(openPose, { z: far, env: 0.95, rx: 0.34, ry: 0.55, rz: -0.32, duration: 17, ease: "power2.inOut" }, 13)
      .to(openPose, { beamOn: 0, duration: 6 }, 16)
      .from(split.chars, { yPercent: 130, rotation: 5, stagger: { amount: 6 }, duration: 6, ease: "power3.out" }, 21)
      .to(openPose, { ry: 2.75, rz: 0.24, rx: 0.2, duration: 18, ease: "sine.inOut" }, 30)
      .to(".ci-name", { opacity: 0, scale: 0.94, duration: 5 }, 45)
      // 3. It comes apart.
      .to(openPose, { rx: phone ? 0.25 : 0.12, ry: phone ? Math.PI * 1.13 : Math.PI + 0.26, rz: phone ? Math.PI / 2 : 0.06, x: phone ? -1.12 : 0, z: phone ? 18.8 : 13.4, duration: 9, ease: "power2.inOut" }, 46)
      .to(openPose, { gap: 1, duration: 9, ease: "power3.inOut" }, 49);
    gsap.utils.toArray<HTMLElement>(".ci-label > div").forEach((l, i) => {
      tl.fromTo(l, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 3 }, 55 + i * 4).to(l, { opacity: 0, duration: 2 }, 76);
      tl.fromTo(l.parentElement?.querySelector("i") ?? l, { scaleY: 0 }, { scaleY: 1, duration: 3 }, 54 + i * 4).to(l.parentElement?.querySelector("i") ?? l, { scaleY: 0, duration: 2 }, 76);
    });
    // 4. It snaps back together and the lights come up.
    tl.to(openPose, { gap: -0.02, duration: 4, ease: "power4.in" }, 78)
      .to(openPose, { gap: 0, duration: 1.5 }, 82)
      .fromTo(".ci-pearl", { clipPath: "inset(50% 0% 50% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 5, ease: "power3.inOut" }, 81)
      .to(openPose, { x: 0, y: phone ? 1.5 : 0.75, z: phone ? 18.5 : 11, rx: 0.3, ry: Math.PI * 2 - 0.5, rz: phone ? 0.35 : -0.2, env: 1.15, duration: 12, ease: "power2.out" }, 82)
      .fromTo(".ci-open-end", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 6, ease: "power2.out" }, 87)
      .to({}, { duration: 3 }, 97);

    // Without WebGL the same beats play over still pictures.
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top+=44", end: "bottom bottom", scrub: 0.5 } })
      .to(".ci-still img", { scale: 1.12, duration: 78 }, 0)
      .fromTo(".ci-still.two", { opacity: 0 }, { opacity: 1, duration: 8 }, 46)
      .to(".ci-still", { opacity: 0, duration: 4 }, 80)
      .to({}, { duration: 16 }, 84);
    // The canvas is fixed, so carry it away with the scene when the pin lets go.
    const stage = root.closest(".cinematic")?.querySelector<HTMLElement>(".ci-stage");
    ScrollTrigger.create({ trigger: root, start: "bottom bottom", end: "bottom top", onUpdate: (t) => { if (stage) gsap.set(stage, { y: t.progress === 1 ? 0 : -t.progress * window.innerHeight }); } });
    return () => {
      split.revert();
      if (stage) gsap.set(stage, { clearProps: "transform" });
      Object.assign(openPose, start);
    };
  });

  return (
    <section ref={ref} id="top" className="ci-open" aria-label="Welcome" style={{ "--len": longest(lines) } as React.CSSProperties}>
      <div className="ci-open-pin">
        <div className="ci-still"><Image src="/images/cinematic/dumb-wide.webp" alt="Pair of dark dumbbells with chrome handles" fill sizes="(max-width: 820px) 170vw, 100vw" preload fetchPriority="high" /></div>
        <div className="ci-still two"><Image src="/images/cinematic/rack.webp" alt="" fill sizes="(max-width: 820px) 120vw, 60vw" /></div>
        <span className="ci-pearl" aria-hidden="true" />
        <h1 className="ci-name"><span className="sr-only">{gym}</span>{lines.map((l) => <span key={l} aria-hidden="true">{l}</span>)}</h1>
        <p className="ci-first">Everything here starts with your hand on the bar.</p>
        <div className="ci-labels">
          {PARTS.map((p) => (
            <div key={p.offer} className="ci-label"><i aria-hidden="true" /><div><p>{p.part}</p><h2>{p.offer}</h2><p>{p.text}</p></div></div>
          ))}
        </div>
        <div className="ci-open-end">
          <p>All in one room, open from 5:30 every morning.</p>
          <a className="ci-btn" href="#trial">Book a free trial</a>
        </div>
      </div>
    </section>
  );
}
