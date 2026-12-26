"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { Button, Section } from "./parts";

const GOALS = [
  { pick: "Lose weight", img: "tread", w: 538, h: 642, name: "The sweat plan", list: ["3 circuits a week", "2 easy treadmill days", "A food chat with your coach"] },
  { pick: "Get strong", img: "rack", w: 533, h: 704, name: "The heavy plan", list: ["Strength basics, 3 days", "Barbell club from week 5", "A new personal best to chase"] },
  { pick: "Hit something", img: "bag", w: 152, h: 718, name: "The punch plan", list: ["Boxing, 3 evenings a week", "Gloves and wraps to borrow", "No sparring unless you ask"] },
  { pick: "Fix my stiff back", img: "mat", w: 583, h: 271, name: "The bendy plan", list: ["Yoga and mobility, 4 mornings", "Gentle strength work", "Desk stretches to take home"] },
] as const;

export function Goals() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(1);
  const touched = useRef(false);
  const g = GOALS[i];
  useGSAP(
    () => {
      if (!touched.current || reducedMotion()) return;
      gsap.fromTo(".bd-plan-img img", { scale: 0.3, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.8, ease: "elastic.out(1,0.5)" });
      gsap.fromTo(".bd-plan li, .bd-plan h3", { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: "back.out(1.8)" });
    },
    { dependencies: [i], scope: ref },
  );
  return (
    <Section id="goal" color="blue" from="yellow" title="What do you want?" slot={{ rot: 372, dir: "right" }}>
      <div ref={ref} className="bd-goals">
        <div className="bd-picks" role="group" aria-label="Pick a goal">
          {GOALS.map((x, j) => <button key={x.pick} className="bd-btn" aria-pressed={i === j} onClick={() => { touched.current = true; setI(j); }}><span>{x.pick}</span></button>)}
        </div>
        <div className="bd-box bd-plan" aria-live="polite">
          <div className="bd-plan-img"><Image key={g.img} src={`/images/bold/${g.img}.webp`} alt="" width={g.w} height={g.h} sizes="(max-width: 820px) 60vw, 380px" style={{ width: "auto", height: "auto" }} /></div>
          <div><h3>{g.name}</h3><ul>{g.list.map((x) => <li key={x}>{x}</li>)}</ul><Button href="#join" tone="yellow">Start this week</Button></div>
        </div>
      </div>
    </Section>
  );
}
