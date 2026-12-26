"use client";

import { useEffect, useRef, useState } from "react";
import { ADD_ONS, INCLUDED, PLANS } from "@/content/gym";
import { inr } from "@/lib/gym";
import { gsap, reducedMotion, useGSAP, useMotion } from "@/lib/gsap";
import { useFlipPill } from "@/shared/use-flip-pill";
import { Title } from "./parts";

const [coach, diet] = ADD_ONS;
const SLABS = [
  { name: "The gym", extra: 0, list: INCLUDED },
  { name: "With a coach", extra: coach.monthly, list: ["Everything in The gym", "Your own coach, three sessions a week", "A new plan each month"] },
  { name: "Coach and food", extra: coach.monthly + diet.monthly, list: ["Everything in With a coach", "A diet plan around home food", "A weekly check on WhatsApp"] },
] as const;

/** Polished slabs. They lean towards the pointer, or with the scroll on a phone. */
export function Plans() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(1);
  const first = useRef(true);
  const plan = PLANS[i];
  const mark = useFlipPill(ref, i, { duration: 0.6, ease: "expo.out" });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const undo = [...(ref.current?.querySelectorAll<HTMLElement>(".ci-slab") ?? [])].map((slab) => {
      const face = slab.querySelector<HTMLElement>(".ci-face");
      const shine = slab.querySelector<HTMLElement>(".ci-shine");
      if (!face || !shine) return () => {};
      gsap.set(face, { transformPerspective: 1000 });
      const rx = gsap.quickTo(face, "rotationX", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(face, "rotationY", { duration: 0.6, ease: "power3" });
      const sx = gsap.quickTo(shine, "xPercent", { duration: 0.6, ease: "power3" });
      const move = (e: PointerEvent) => {
        const b = slab.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width - 0.5;
        const py = (e.clientY - b.top) / b.height - 0.5;
        rx(py * -13); ry(px * 17); sx(px * 70);
      };
      const out = () => { rx(0); ry(0); sx(0); };
      slab.addEventListener("pointermove", move);
      slab.addEventListener("pointerleave", out);
      return () => { slab.removeEventListener("pointermove", move); slab.removeEventListener("pointerleave", out); };
    });
    return () => undo.forEach((u) => u());
  }, []);
  useMotion(ref, ({ phone }) => {
    gsap.utils.toArray<HTMLElement>(".ci-slab").forEach((s, k) => {
      gsap.from(s, { rotationX: phone ? 40 : 58, y: 130, transformPerspective: 1100, transformOrigin: "50% 100%", ease: "power2.out", scrollTrigger: { trigger: phone ? s : ".ci-slabs", start: `top ${102 - (phone ? 0 : k * 7)}%`, end: `top ${58 - (phone ? 0 : k * 7)}%`, scrub: 0.5 } });
      if (phone) gsap.fromTo(s.querySelector(".ci-shine"), { xPercent: -50 }, { xPercent: 50, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });
  useGSAP(
    () => {
      if (first.current) { first.current = false; return; }
      if (!reducedMotion()) gsap.from(".ci-cost b", { yPercent: 105, duration: 0.8, stagger: 0.08, ease: "expo.out" });
    },
    { dependencies: [i], scope: ref },
  );
  return (
    <div ref={ref} className="wrap">
      <div className="ci-plans-head">
        <Title>Membership</Title>
        <div className="ci-choice" role="group" aria-label="Choose a duration">
          {PLANS.map((p, k) => <button key={p.months} aria-pressed={k === i} onClick={() => { mark(); setI(k); }}>{k === i && <i data-flip-id="ci-plan" aria-hidden="true" />}<span>{p.name}</span></button>)}
        </div>
      </div>
      <div className="ci-slabs">
        {SLABS.map((s) => {
          const total = plan.total + s.extra * plan.months;
          return (
            <article key={s.name} className="ci-slab"><div className="ci-face">
              <span className="ci-metal" aria-hidden="true"><i className="ci-shine" /></span>
              <h3>{s.name}</h3>
              <p className="ci-cost"><b key={i}>{inr(total)}</b></p>
              <p>{plan.months > 1 ? `${inr(total / plan.months)} a month, paid once for ${plan.name}` : "Paid month by month"}</p>
              <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className="ci-btn" href="#trial" aria-label={`${s.name}: try it free first`}>Try it free first</a>
            </div></article>
          );
        })}
      </div>
      <p className="ci-note">{plan.note}</p>
    </div>
  );
}
