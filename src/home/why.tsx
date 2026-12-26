"use client";

import { useRef } from "react";
import Image from "next/image";
import { CONTACT, DISCLAIMER } from "@/content/gym";
import { DEFAULT_GYM } from "@/lib/gym";
import { gsap, useMotion } from "@/lib/gsap";

const STEPS = [
  ["They find you", "Someone nearby searches for a gym on their phone. A Google profile puts you on the map with the right address."],
  ["They look around", "Your website shows the equipment, the timings and the prices, so they know what to expect."],
  ["They message you", "One tap opens WhatsApp with their name and goal already written."],
] as const;

function Map({ found }: { found: boolean }) {
  return (
    <svg viewBox="0 0 400 170" className="hm-map" aria-hidden="true">
      <rect width="400" height="170" fill="#dfe2e5" />
      <path d="M-10 60 L170 40 L410 92 M90 -10 L120 180 M250 -10 L230 180 M-10 132 L410 142 M330 -10 L350 180" stroke="#fff" strokeWidth="11" fill="none" />
      <path d="M150 65 h62 v52 h-58z M268 105 h48 v26 h-50z" fill="#cbd0d4" />
      <circle cx="58" cy="98" r="7" fill="#7b838a" /><circle cx="368" cy="50" r="7" fill="#7b838a" />
      {found && <g className="hm-pin"><path d="M200 34c-17 0-29 12-29 28 0 21 29 44 29 44s29-23 29-44c0-16-12-28-29-28z" fill="#17191c" /><circle cx="200" cy="62" r="10" fill="#fff" /></g>}
    </svg>
  );
}

export function Why({ gym, whatsapp }: { gym: string; whatsapp: string }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ phone }) => {
    gsap.from(".hm-step", { x: phone ? 60 : 120, opacity: 0, stagger: 0.2, ease: "power2.out", scrollTrigger: { trigger: ".hm-steps", start: "top 85%", end: "top 45%", scrub: 0.4 } });
    gsap.from(".hm-pin", { y: -150, opacity: 0, duration: 0.9, ease: "bounce.out", scrollTrigger: { trigger: ".hm-with", start: "top 60%" } });
    gsap.from(".hm-with .hm-rise", { y: 34, opacity: 0, stagger: 0.09, duration: 0.7, delay: 0.35, ease: "power3.out", scrollTrigger: { trigger: ".hm-with", start: "top 60%" } });
  });
  const ask = `Hi, I saw the gym website designs${gym === DEFAULT_GYM ? "" : ` for ${gym}`}. I'd like to talk.`;
  return (
    <section ref={ref} className="hm-why" aria-labelledby="why">
      <h2 id="why">Why a gym needs this</h2>
      <ol className="hm-steps">{STEPS.map(([t, x]) => <li key={t} className="hm-step"><h3>{t}</h3><p>{x}</p></li>)}</ol>
      <div className="hm-compare">
        <figure>
          <figcaption>Without a profile and website</figcaption>
          <div className="hm-result">
            <p className="hm-query">gym near me</p>
            <Map found={false} />
            <div className="hm-item"><b>Another gym</b><span>Photos, timings, website</span></div>
            <div className="hm-item"><b>Another gym</b><span>Photos, timings, directions</span></div>
            <p className="hm-missing">{gym === DEFAULT_GYM ? "Your gym" : gym} is open, but this search does not show it.</p>
          </div>
        </figure>
        <figure className="hm-with">
          <figcaption>With a profile and website</figcaption>
          <div className="hm-result">
            <p className="hm-query">gym near me</p>
            <Map found />
            <div className="hm-item hm-you hm-rise">
              <b>{gym}</b><span>Open today, {CONTACT.weekdays}</span>
              <div className="hm-pics">{["rack", "cardio", "dumb"].map((p) => <span key={p}><Image src={`/images/glass/${p}.webp`} alt="" fill sizes="180px" /></span>)}</div>
              <ul><li>Website</li><li>Directions</li><li>Message</li></ul>
            </div>
            <div className="hm-item hm-rise"><b>Another gym</b><span>Photos, timings, website</span></div>
          </div>
        </figure>
      </div>
      <p className="hm-small">Drawings, not real search results. Where a gym appears in a search depends on many things, and nobody can promise a position.</p>
      {whatsapp && <a className="hm-open" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(ask)}`} target="_blank" rel="noreferrer">Talk to me on WhatsApp</a>}
      <p className="hm-small">{DISCLAIMER}</p>
    </section>
  );
}
