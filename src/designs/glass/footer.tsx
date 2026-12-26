"use client";

import { useRef } from "react";
import { CONTACT } from "@/content/gym";
import { longest, nameLines } from "@/lib/gym";
import { gsap, useMotion } from "@/lib/gsap";

/** The camera steps back to the full room and the name fills the windows. */
export function Footer({ gym, note }: { gym: string; note: string }) {
  const ref = useRef<HTMLElement>(null);
  const lines = nameLines(gym, 8);
  useMotion(ref, ({ root }) => {
    gsap.from(".gl-foot-name span", {
      yPercent: 115, rotationX: -70, transformPerspective: 900, transformOrigin: "50% 100%", stagger: 0.15, ease: "power2.out",
      scrollTrigger: { trigger: root, start: "top 75%", end: "bottom bottom", scrub: 0.8 },
    });
    gsap.fromTo(".gl-foot-sweep", { xPercent: -130 }, { xPercent: 230, ease: "none", scrollTrigger: { trigger: root, start: "top 40%", end: "bottom bottom", scrub: 1 } });
  });
  return (
    <footer ref={ref} className="gl-foot" style={{ "--len": longest(lines) } as React.CSSProperties}>
      <span className="gl-foot-sweep" aria-hidden="true" />
      <p className="gl-foot-name">{lines.map((l) => <span key={l}>{l}</span>)}</p>
      <div className="wrap gl-foot-row">
        <p>{CONTACT.address}</p>
        <p>Open {CONTACT.weekdays}, Sunday {CONTACT.sunday}</p>
        <a href="#top">Back to the top</a>
      </div>
      <p className="wrap gl-foot-note">{note}</p>
    </footer>
  );
}
