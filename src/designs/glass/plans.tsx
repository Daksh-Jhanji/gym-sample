"use client";

import { useRef, useState } from "react";
import { INCLUDED, PLANS } from "@/content/gym";
import { inr } from "@/lib/gym";
import { gsap, useMotion } from "@/lib/gsap";
import { useFlipPill } from "@/shared/use-flip-pill";
import { Panel, Title } from "./panel";

/** Each digit is a strip of 0 to 9 that rolls to its value. */
function RollingPrice({ value }: { value: number }) {
  const text = inr(value);
  return (
    <span className="gl-roll">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((ch, i) => {
          const key = text.length - i;
          return /\d/.test(ch) ? (
            <span key={key} className="gl-roll-cell"><span style={{ transform: `translateY(${-Number(ch) * 10}%)`, transitionDelay: `${key * 45}ms` }}>{"0123456789".split("").map((d) => <i key={d}>{d}</i>)}</span></span>
          ) : <span key={key}>{ch}</span>;
        })}
      </span>
    </span>
  );
}

export function Plans() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(3);
  const plan = PLANS[i];
  const mark = useFlipPill(ref, i);
  useMotion(ref, ({ phone }) => {
    if (phone) return;
    gsap.fromTo(".gl-plan-list", { y: 120 }, { y: -30, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
  });
  return (
    <section ref={ref} id="plans" className="wrap gl-sec gl-plans">
      <Panel className="gl-plan-main">
        <Title>One membership, everything in it</Title>
        <div className="gl-seg" role="group" aria-label="Choose a duration">
          {PLANS.map((p, j) => (
            <button key={p.months} aria-pressed={i === j} onClick={() => { mark(); setI(j); }}>
              {i === j && <span className="gl-pill" data-flip-id="plan" aria-hidden="true" />}
              <span>{p.name}</span>
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <p className="gl-price"><RollingPrice value={plan.total / plan.months} /> <span>a month</span></p>
          <p>{plan.months === 1 ? "Paid month by month." : `Paid once as ${inr(plan.total)} for ${plan.months} months.`} {plan.note}</p>
        </div>
        <a className="gl-btn coral" href="#trial">Try a free day first</a>
      </Panel>
      <Panel className="gl-plan-list">
        <h3>What you get</h3>
        <ul>{INCLUDED.map((x) => <li key={x}>{x}</li>)}<li>No joining fee</li></ul>
      </Panel>
    </section>
  );
}
