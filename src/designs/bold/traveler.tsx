"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, reducedMotion, ScrollTrigger, useMotion } from "@/lib/gsap";

interface Stop { x: number; y: number; size: number; rot: number; from: number; to: number }

const mix = gsap.utils.interpolate;
const clamp01 = gsap.utils.clamp(0, 1);

/**
 * The pink dumbbell. It parks in the empty slot beside each heading and rolls to the next one between them,
 * so it is always on screen without covering words. In the trial section it drops and lands.
 */
export function Traveler() {
  const ref = useRef<HTMLDivElement>(null);
  const spin = useRef<HTMLDivElement>(null);

  useMotion(ref, ({ root }) => {
    const site = root.closest<HTMLElement>(".bold");
    if (!site) return;
    const drop = root.querySelector<HTMLElement>(".bd-drop");
    const rotor = root.querySelector<HTMLElement>(".bd-rotor");
    const landing = site.querySelector<HTMLElement>("#join .bd-land");
    let stops: Stop[] = [];
    let landed = false;
    let hover = 0;

    const measure = () => {
      const top = site.getBoundingClientRect().top + window.scrollY;
      const vh = window.innerHeight;
      stops = [...site.querySelectorAll<HTMLElement>("[data-slot]")].map((el, i) => {
        const b = el.getBoundingClientRect();
        const y = b.top + window.scrollY - top + b.height / 2;
        return { x: b.left + b.width / 2, y, size: b.width, rot: Number(el.dataset.rot), from: i ? y - vh * 0.78 : -1, to: y - vh * 0.26 };
      });
      // Two parking spots can never overlap in time.
      for (let i = 1; i < stops.length; i++) if (stops[i].from <= stops[i - 1].to) stops[i - 1].to = stops[i].from - 1;
      if (stops.length) stops[stops.length - 1].to = Infinity;
    };

    const land = (on: boolean) => {
      if (on === landed || !drop) return;
      landed = on;
      gsap.killTweensOf(drop);
      if (!on) {
        gsap.to(drop, { y: -hover, scaleX: 1, scaleY: 1, duration: 0.35, ease: "power2.out" });
        return;
      }
      gsap.timeline()
        .to(drop, { y: 0, duration: 0.42, ease: "power3.in" })
        .to(drop, { scaleX: 1.22, scaleY: 0.66, duration: 0.09, ease: "power2.out" })
        .to(landing, { keyframes: { x: [0, -11, 9, -6, 4, 0], y: [0, 9, -5, 4, -2, 0] }, duration: 0.42, ease: "none" }, "<")
        .fromTo(site.querySelectorAll(".bd-dust i"), { scale: 0, opacity: 1, x: 0, y: 0 }, { scale: 1, opacity: 0, x: (i) => (i % 2 ? 1 : -1) * (70 + i * 26), y: (i) => -14 * (i % 4), duration: 0.8, ease: "power2.out" }, "<")
        .to(drop, { scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1.1,0.35)" }, "-=0.72");
    };

    const place = () => {
      if (!stops.length) return;
      const s = window.scrollY;
      const vh = window.innerHeight;
      const last = stops.length - 1;
      let i = 0;
      while (i < last && s >= stops[i + 1].from) i++;
      const a = stops[i];
      const b = stops[Math.min(i + 1, last)];
      let { x, y, size, rot } = a;
      if (s > a.to && i < last) {
        const t = clamp01((s - a.to) / (b.from - a.to));
        const e = t * t * (3 - 2 * t);
        const swing = Math.sin(Math.PI * t);
        x = mix(a.x, b.x, e);
        y = s + mix(a.y - a.to, b.y - b.from, e);
        size = mix(a.size, b.size, e) * (1 + swing * 0.35);
        rot = mix(a.rot + 14, b.rot - 14, e);
        if (i + 1 === last) hover = vh * 0.95 * clamp01((t - 0.35) / 0.4);
      } else {
        const span = Math.max(1, Math.min(a.to, a.y) - Math.max(a.from, 0));
        rot += i === last ? 0 : gsap.utils.clamp(-14, 14, ((s - Math.max(a.from, 0)) / span) * 28 - (i ? 14 : 0));
        if (i === last) hover = vh * 0.95;
        else hover = 0;
      }
      const scale = size / 500;
      hover /= scale;
      gsap.set(root, { x, y, scale });
      gsap.set(rotor, { rotation: rot });
      const goal = stops[last];
      if (s > goal.y - vh * 0.62) land(true);
      else {
        land(false);
        if (!gsap.isTweening(drop)) gsap.set(drop, { y: -hover });
      }
    };

    site.classList.add("traveling");
    ScrollTrigger.create({ trigger: document.documentElement, start: 0, end: "max", onUpdate: place, onRefresh: () => { measure(); place(); } });
    measure();
    place();
    return () => {
      site.classList.remove("traveling");
      if (drop) gsap.killTweensOf(drop);
    };
  });

  const lift = () => {
    if (!reducedMotion()) gsap.fromTo(spin.current, { rotation: 0 }, { keyframes: [{ rotation: 220, scale: 1.18, duration: 0.3, ease: "power2.out" }, { rotation: 360, scale: 1, duration: 0.7, ease: "elastic.out(1,0.45)" }], overwrite: true });
  };

  return (
    <div className="bd-drop-frame" ref={ref} onClick={lift} aria-hidden="true">
      <div className="bd-drop"><div className="bd-rotor"><div ref={spin}><Image src="/images/bold/hero.webp" alt="" width={648} height={648} sizes="520px" loading="eager" /></div></div></div>
    </div>
  );
}
