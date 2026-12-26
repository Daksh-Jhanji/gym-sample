"use client";

import { useRef, useState } from "react";
import { CLUB_PLANS } from "@/content/gym";
import { inr } from "@/lib/gym";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";
import { SmoothDetails } from "@/shared/smooth-details";
import { useFlipPill } from "@/shared/use-flip-pill";
import { Heading } from "./parts";

const TERMS = [["month", "By the month"], ["season", "By the season"], ["year", "By the year"]] as const;
type Term = (typeof TERMS)[number][0];

export function Membership() {
  const ref = useRef<HTMLDivElement>(null);
  const [term, setTerm] = useState<Term>("season");
  const first = useRef(true);
  const mark = useFlipPill(ref, term, { duration: 0.8, ease: "power3.inOut" });
  useGSAP(
    () => {
      if (first.current) { first.current = false; return; }
      if (!reducedMotion()) gsap.from(".cl-amount b", { yPercent: 115, duration: 0.9, stagger: 0.09, ease: "power3.out" });
    },
    { dependencies: [term], scope: ref },
  );
  return (
    <div ref={ref} className="wrap cl-two">
      <div>
        <Heading>Membership</Heading>
        <p className="cl-lead">Every membership includes your coach, all classes, towels and a locker. Open a row to read more.</p>
        <a className="cl-btn" href="#visit">Arrange a visit</a>
      </div>
      <div>
        <div className="cl-tabs three" role="group" aria-label="Choose a duration">
          {TERMS.map(([id, label]) => (
            <button key={id} aria-pressed={id === term} onClick={() => { mark(); setTerm(id); }}>
              {label}{id === term && <i data-flip-id="cl-term" aria-hidden="true" />}
            </button>
          ))}
        </div>
        <SmoothDetails
          className="cl-rows cl-plans" ease="power2.inOut" duration={0.8}
          rows={CLUB_PLANS[term].map((p) => ({ id: p.name, head: <><span>{p.name}</span><span className="cl-amount"><b key={term}>{inr(p.total)}</b></span></>, body: <p>{p.note}</p> }))}
        />
      </div>
    </div>
  );
}
