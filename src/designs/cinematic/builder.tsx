"use client";

import { useMemo, useRef, useState } from "react";
import { EXERCISES, type Level, type WorkoutGoal } from "@/content/gym";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { Title } from "./parts";

const GOALS: readonly WorkoutGoal[] = ["Strength", "Fat loss", "Mobility"];
const LEVELS: readonly Level[] = ["New", "Regular", "Strong"];
interface Step { name: string; dose: string; minutes: number; soft?: boolean }

/** Warm-up, a handful of exercises that fit the goal, and a cool-down. The minutes always add up. */
function build(goal: WorkoutGoal, level: Level, minutes: number): Step[] {
  const pool = EXERCISES.filter((e) => e.goals.includes(goal));
  const warm = minutes <= 30 ? 4 : 6;
  const cool = minutes <= 30 ? 3 : 5;
  const left = minutes - warm - cool;
  const count = Math.max(2, Math.min(pool.length, Math.round(left / 8)));
  const each = Math.floor(left / count);
  const spare = left - each * count;
  return [
    { name: "Warm-up", dose: goal === "Mobility" ? "Easy walk and breathing" : "Easy bike and light sets", minutes: warm, soft: true },
    ...pool.slice(0, count).map((e, i) => ({ name: e.name, dose: e.dose[level], minutes: each + (i < spare ? 1 : 0) })),
    { name: "Cool-down", dose: "Slow stretches", minutes: cool, soft: true },
  ];
}

function Choice<T extends string>({ label, options, value, onPick }: { label: string; options: readonly T[]; value: T; onPick: (v: T) => void }) {
  return (
    <fieldset><legend>{label}</legend><div className="ci-choice">
      {options.map((o) => <button type="button" key={o} aria-pressed={o === value} onClick={() => onPick(o)}>{o}</button>)}
    </div></fieldset>
  );
}

export function Builder() {
  const ref = useRef<HTMLDivElement>(null);
  const [goal, setGoal] = useState<WorkoutGoal>("Strength");
  const [level, setLevel] = useState<Level>("New");
  const [minutes, setMinutes] = useState(45);
  const steps = useMemo(() => build(goal, level, minutes), [goal, level, minutes]);
  const first = useRef(true);

  useGSAP(
    () => {
      const init = first.current;
      first.current = false;
      if (reducedMotion()) return;
      const tl = gsap.timeline(init ? { scrollTrigger: { trigger: ".ci-line", start: "top 80%" } } : {});
      tl.fromTo(".ci-seg i", { scaleX: 0 }, { scaleX: 1, transformOrigin: "0 50%", duration: 0.4, stagger: 0.07, ease: "power2.inOut" })
        .fromTo(".ci-head-dot", { xPercent: 0 }, { xPercent: 100, duration: 0.4 + (steps.length - 1) * 0.07, ease: "none" }, 0)
        .fromTo(".ci-step", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.07, ease: "expo.out" }, 0.08);
    },
    { dependencies: [goal, level, minutes], scope: ref, revertOnUpdate: true },
  );

  return (
    <div ref={ref} className="wrap ci-builder">
      <div className="ci-builder-side">
        <Title>Build a session</Title>
        <form onSubmit={(e) => e.preventDefault()}>
          <Choice label="Goal" options={GOALS} value={goal} onPick={setGoal} />
          <Choice label="Level" options={LEVELS} value={level} onPick={setLevel} />
          <label className="ci-range"><span>Time you have <b>{minutes} minutes</b></span><input type="range" min={20} max={75} step={5} value={minutes} onChange={(e) => setMinutes(+e.target.value)} /></label>
        </form>
      </div>
      <div className="ci-out">
        <div className="ci-line" aria-hidden="true">
          {steps.map((s) => <span key={s.name} className={`ci-seg ${s.soft ? "soft" : ""}`} style={{ flexGrow: s.minutes }}><i /></span>)}
          <span className="ci-head-dot" />
        </div>
        <p className="sr-only" aria-live="polite">{goal} session, {minutes} minutes, {steps.length} parts</p>
        <ol>
          {steps.map((s, i) => <li key={s.name} className="ci-step"><span>{steps.slice(0, i).reduce((n, x) => n + x.minutes, 0)} min</span><b>{s.name}</b><span>{s.dose}</span><span>{s.minutes} min</span></li>)}
        </ol>
        <p className="ci-note">A starting point only. Your coach adjusts it on the day.</p>
      </div>
    </div>
  );
}
