"use client";

import { useRef } from "react";
import { CONTACT, PLANS } from "@/content/gym";
import { classesOn, inr } from "@/lib/gym";
import { gsap, useMotion } from "@/lib/gsap";
import { useToday } from "@/shared/use-today";
import { Panel } from "./panel";

export function Hero({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const today = classesOn(useToday()).slice(0, 4);
  useMotion(ref, ({ phone, root }) => {
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
    tl.to(".gl-hero-copy", { yPercent: phone ? -12 : -30 }, 0)
      .to(".gl-hero-today", { yPercent: phone ? -10 : -75, rotationY: phone ? 0 : -14, transformPerspective: 900 }, 0);
    tl.to(".gl-facts", { yPercent: phone ? -10 : -50 }, 0);
  });
  return (
    <section ref={ref} id="top" className="gl-hero wrap" aria-label="Welcome">
      <div className="gl-hero-main">
        <div className="gl-hero-copy">
          <h1><span>Train above</span> <span>the city</span></h1>
          <p>{gym} is a bright, fully equipped gym with real coaches on the floor from 5:30 in the morning.</p>
          <div className="gl-hero-act">
            <a className="gl-btn coral" href="#trial">Book a free day</a>
            <a className="gl-btn" href="#training">See the gym</a>
          </div>
        </div>
        <div className="gl-hero-side"><Panel className="gl-hero-today">
          <h2>On the floor today</h2>
          <ul>
            {today.map((c) => <li key={c.time + c.name}><span>{c.time}</span><b>{c.name}</b></li>)}
          </ul>
          <a href="#week">Full timetable</a>
        </Panel></div>
      </div>
      <Panel className="gl-facts">
        <p><b>5:30 am</b>We open, Monday to Saturday</p>
        <p><b>10:30 pm</b>Last person out</p>
        <p><b>{CONTACT.sunday}</b>Sunday hours</p>
        <p><b>{inr(PLANS[3].total / 12)}</b>A month on the yearly plan</p>
      </Panel>
    </section>
  );
}
