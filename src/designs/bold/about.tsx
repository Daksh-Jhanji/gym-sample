"use client";

import { Section } from "./parts";

const YES = ["Asking what that machine does", "Turning up late", "Trackpants from college", "Going at your own speed"];
const NO = ["Shouting at beginners", "Hidden fees", "Staring", "Leaving plates on the bar"];

export function About({ gym }: { gym: string }) {
  return (
    <Section id="about" color="white" from="blue" title="House rules" slot={{ rot: 640, dir: "left" }}>
      <p className="bd-lead">{gym} has 4 racks, 8 treadmills, one big studio and three coaches who talk to everybody. The rules are short.</p>
      <div className="bd-rules">
        <div data-pop className="bd-box yes"><h3>Always fine</h3><ul>{YES.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div data-pop className="bd-box no"><h3>Never fine</h3><ul>{NO.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
    </Section>
  );
}
