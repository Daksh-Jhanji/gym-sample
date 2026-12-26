"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useDialogMenu } from "@/shared/use-dialog-menu";

const LINKS = [["#training", "Training"], ["#builder", "Build a session"], ["#coaches", "Coaches"], ["#classes", "Classes"], ["#plans", "Membership"], ["#trial", "Free trial"]] as const;

export function Menu({ gym }: { gym: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { open, setOpen, close, panel, button } = useDialogMenu();
  useGSAP(
    () => {
      if (!open) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ci-menu > i:first-child", { yPercent: -100, duration: 0.7, ease: "expo.inOut" });
        gsap.from(".ci-menu > i:nth-child(2)", { yPercent: 100, duration: 0.7, ease: "expo.inOut" });
        gsap.from(".ci-menu a", { opacity: 0, x: (i: number) => (i % 2 ? 40 : -40), stagger: 0.05, duration: 0.8, delay: 0.5, ease: "expo.out" });
      });
    },
    { dependencies: [open], scope: ref },
  );
  // Past the opening the bar steps aside on the way down and returns, solid, on the way up.
  useGSAP(
    () => {
      const bar = ref.current?.querySelector<HTMLElement>(".ci-header");
      const opening = document.getElementById("top");
      if (!bar || !opening) return;
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (t) => { bar.dataset.at = t.scroll() < opening.offsetHeight - window.innerHeight ? "open" : t.direction > 0 ? "away" : "solid"; } });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className="ci-menu-root">
      <div ref={panel} id="ci-menu" className="ci-menu" hidden={!open}>
        <i /><i />
        {LINKS.map(([h, t]) => <a key={h} href={h} onClick={close}>{t}</a>)}
      </div>
      <header className="ci-header">
        <div className="ci-nav wrap">
          <a className="ci-brand" href="#top">{gym}</a>
          <nav aria-label="Main">{LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
          <button ref={button} aria-expanded={open} aria-controls="ci-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
      </header>
    </div>
  );
}
