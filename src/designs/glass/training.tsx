"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useMotion } from "@/lib/gsap";
import { Panel, Title } from "./panel";

const WAYS = [
  { img: "rack", alt: "Squat rack with a loaded bar and a coral bench", name: "Strength", text: "Racks, benches and a coach who fixes your form before adding weight.", has: ["4 racks", "Plates to 25 kg", "Coach on the floor"] },
  { img: "cardio", alt: "Row of treadmills facing the city", name: "Cardio", text: "Treadmills that face the sunset, not a wall. Walk, run or follow an interval plan.", has: ["8 treadmills", "4 bikes", "2 rowers"] },
  { img: "dumb", alt: "Three shelves of black dumbbells in front of the skyline", name: "Free weights", text: "Every pair in the right place, so you spend your hour lifting and not looking.", has: ["2.5 to 40 kg", "6 benches", "Mirrors on one side only"] },
  { img: "kettle", alt: "Black, coral and blue kettlebells on the floor", name: "Group classes", text: "HIIT, boxing, yoga and Zumba. All of them come free with every plan.", has: ["6 kinds of class", "Up to 16 people", "Free with every plan"] },
] as const;

export function Training() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone }) => {
    const cards = gsap.utils.toArray<HTMLElement>(".gl-way");
    cards.forEach((card, i) => {
      const inner = card.querySelector(".gl-way-in");
      gsap.fromTo(card.querySelector("img"), { scale: 1.3, yPercent: -6 }, { scale: 1.05, yPercent: 4, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: true } });
      gsap.from(card.querySelector(".gl-way-text"), { x: phone ? 0 : 140, y: phone ? 70 : 0, ease: "power2.out", scrollTrigger: { trigger: card, start: "top 80%", end: "top 25%", scrub: 0.5 } });
      const next = cards[i + 1];
      if (!next) return;
      const st = { trigger: next, start: "top bottom", end: "top 20%", scrub: true };
      gsap.to(inner, { scale: 0.88 + i * 0.025, rotationX: -5, transformPerspective: 1200, ease: "none", scrollTrigger: st });
      gsap.to(card.querySelector(".gl-way-dim"), { opacity: 0.6, ease: "none", scrollTrigger: { ...st } });
    });
  });
  return (
    <section ref={ref} id="training" className="wrap gl-sec">
      <div className="gl-head"><Title>Four ways to train</Title><p>One room, one membership. Move between them as you like, or ask a coach to pick for you.</p></div>
      <div className="gl-ways">
        {WAYS.map((w, i) => (
          <article key={w.name} className="gl-way" style={{ "--i": i } as React.CSSProperties}>
            <div className="gl-way-in">
              <Image src={`/images/glass/${w.img}.webp`} alt={w.alt} fill sizes="(max-width: 820px) 130vw, 1240px" />
              <Panel className="gl-way-text">
                <h3>{w.name}</h3>
                <p>{w.text}</p>
                <ul>{w.has.map((h) => <li key={h}>{h}</li>)}</ul>
              </Panel>
              <span className="gl-way-dim" aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
