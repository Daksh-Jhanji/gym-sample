"use client";

import { useRef, useState } from "react";
import { gsap, reducedMotion, useGSAP, useMotion } from "@/lib/gsap";
import { Panel, Title } from "./panel";

const MIN = 14;
const MAX = 38;
const angle = (bmi: number) => -90 + ((Math.min(MAX, Math.max(MIN, bmi)) - MIN) / (MAX - MIN)) * 180;
const point = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(160 + r * Math.cos(a)).toFixed(2)} ${(160 + r * Math.sin(a)).toFixed(2)}`;
};
const arc = (a: number, b: number) => `M ${point(angle(a), 132)} A 132 132 0 0 1 ${point(angle(b), 132)}`;

function advice(bmi: number) {
  if (bmi < 18.5) return ["Below the usual range", "A strength plan with enough food around it suits you. Ask for Strength basics."];
  if (bmi < 25) return ["In the usual range", "Keep it there and build strength. Two or three days a week is plenty."];
  if (bmi < 30) return ["A little above the usual range", "Start with weights twice a week and walk on the days between."];
  return ["Above the usual range", "Begin gently with walking and light weights. A coach will set the pace with you."];
}

export function Bmi() {
  const ref = useRef<HTMLElement>(null);
  const [h, setH] = useState(172);
  const [w, setW] = useState(70);
  const bmi = w / (h / 100) ** 2;
  const [head, text] = advice(bmi);

  useGSAP(
    () => {
      gsap.to(".gl-needle", { rotation: angle(bmi), svgOrigin: "160 160", duration: reducedMotion() ? 0 : 0.9, ease: "elastic.out(1,0.7)", overwrite: true });
    },
    { dependencies: [bmi], scope: ref },
  );
  useMotion(ref, ({ phone }) => {
    gsap.from(".gl-tick", { opacity: 0, stagger: 0.03, scrollTrigger: { trigger: ".gl-dial", start: "top 85%", end: "top 40%", scrub: 0.5 } });
    if (!phone) gsap.fromTo(".gl-bmi-side", { y: 110 }, { y: -40, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={ref} id="bmi" className="wrap gl-sec gl-bmi">
      <div className="gl-bmi-side">
        <Title>Check your BMI</Title>
        <p>Move the two sliders. It is a rough guide for adults, and your coach looks at much more than one number.</p>
      </div>
      <Panel className="gl-bmi-panel">
        <div className="gl-dial">
          <svg viewBox="0 0 320 178" aria-hidden="true">
            <path d={arc(MIN, 18.5)} stroke="#9ec8ff" />
            <path d={arc(18.5, 25)} stroke="#8fe0b8" />
            <path d={arc(25, 30)} stroke="#ffc98a" />
            <path d={arc(30, MAX)} stroke="#ff8a70" />
            {Array.from({ length: 25 }, (_, i) => {
              const a = -90 + i * 7.5;
              return <path key={i} className="gl-tick" d={`M ${point(a, 112)} L ${point(a, i % 4 ? 105 : 98)}`} />;
            })}
            <g className="gl-needle" transform={`rotate(${angle(23.7)} 160 160)`}><path className="gl-needle-in" d="M156 160 L160 46 L164 160 Z" /></g>
            <circle cx="160" cy="160" r="9" fill="#fff" />
          </svg>
          <p className="gl-bmi-num"><output aria-label="Your BMI">{bmi.toFixed(1)}</output></p>
        </div>
        <div className="gl-bmi-form">
          <label><span>Height <b>{h} cm</b></span><input type="range" min={140} max={205} value={h} onChange={(e) => setH(+e.target.value)} /></label>
          <label><span>Weight <b>{w} kg</b></span><input type="range" min={40} max={140} value={w} onChange={(e) => setW(+e.target.value)} /></label>
          <p aria-live="polite"><b>{head}.</b> {text}</p>
        </div>
      </Panel>
    </section>
  );
}
