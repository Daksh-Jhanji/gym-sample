"use client";

import { useRef, useState } from "react";
import { ADD_ONS, PLANS } from "@/content/gym";
import { inr } from "@/lib/gym";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { Button, Section } from "./parts";

export function Price() {
  const ref = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const shown = useRef({ v: 3999 });
  const [plan, setPlan] = useState(1);
  const [extra, setExtra] = useState<readonly string[]>([]);
  const { months, total: base } = PLANS[plan];
  const total = base + months * ADD_ONS.filter((a) => extra.includes(a.id)).reduce((n, a) => n + a.monthly, 0);
  useGSAP(
    () => {
      if (shown.current.v === total) return;
      if (reducedMotion()) shown.current.v = total;
      gsap.to(shown.current, { v: total, duration: reducedMotion() ? 0 : 0.6, ease: "power2.out", overwrite: true, onUpdate: () => { if (num.current) num.current.textContent = inr(shown.current.v); } });
      if (!reducedMotion()) gsap.fromTo(".bd-total", { scale: 1.16, rotation: -3 }, { scale: 1, rotation: 0, duration: 0.8, ease: "elastic.out(1.2,0.4)" });
    },
    { dependencies: [total], scope: ref },
  );
  return (
    <Section id="price" color="yellow" from="white" title="Work out your price" slot={{ rot: 1420, dir: "right" }}>
      <div ref={ref} className="bd-box bd-price">
        <div>
          <fieldset><legend>How long?</legend><div className="bd-ops">
            {PLANS.map((p, i) => <button type="button" key={p.months} className="bd-btn" aria-pressed={i === plan} onClick={() => setPlan(i)}><span>{p.name}</span></button>)}
          </div></fieldset>
          <fieldset><legend>Anything extra?</legend>
            {ADD_ONS.map((a) => (
              <label key={a.id} className="bd-check"><input type="checkbox" checked={extra.includes(a.id)} onChange={(e) => setExtra((x) => (e.target.checked ? [...x, a.id] : x.filter((y) => y !== a.id)))} /><span>{a.name}, {inr(a.monthly)} a month</span></label>
            ))}
          </fieldset>
          <p>Classes, shower and a day locker are always included. {PLANS[plan].note}</p>
        </div>
        <div className="bd-pay">
          <p>You pay</p>
          <p className="bd-total"><span className="sr-only" aria-live="polite">{inr(total)}</span><span ref={num} aria-hidden="true">{inr(3999)}</span></p>
          <p>{months === 1 ? "for one month" : `for ${months} months, which is ${inr(total / months)} a month`}</p>
          <Button href="#join">Try it free first</Button>
        </div>
      </div>
    </Section>
  );
}
