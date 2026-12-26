"use client";

import { useRef } from "react";
import { Flip, gsap, ScrollTrigger, useGSAP, useMotion } from "@/lib/gsap";
import { useDialogMenu } from "@/shared/use-dialog-menu";

const LINKS = [["#training", "Training"], ["#week", "Timetable"], ["#coaches", "Coaches"], ["#plans", "Membership"], ["#visit", "Visit"]] as const;

export function Nav({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const { open, setOpen, close, panel, button } = useDialogMenu();

  useMotion(ref, ({ root }) => {
    const nav = root.querySelector<HTMLElement>(".gl-nav");
    if (!nav) return;
    const set = (small: boolean) => {
      if (nav.classList.contains("small") === small) return;
      const parts = nav.querySelectorAll(".gl-nav-glass, .gl-nav-name, .gl-nav-links, .gl-nav-end");
      const state = Flip.getState(parts);
      nav.classList.toggle("small", small);
      Flip.from(state, { duration: 0.65, ease: "power3.inOut", scale: true });
    };
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: (t) => set(t.scroll() > 260), onRefresh: (t) => set(t.scroll() > 260) });
    return () => nav.classList.remove("small");
  });

  useGSAP(
    () => {
      if (!open) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".gl-menu", { clipPath: "circle(0% at calc(100% - 44px) 34px)" }, { clipPath: "circle(150% at calc(100% - 44px) 34px)", duration: 0.7, ease: "power3.inOut" });
        gsap.from(".gl-menu a", { x: 60, opacity: 0, stagger: 0.06, delay: 0.2, duration: 0.6, ease: "power3.out" });
      });
    },
    { dependencies: [open], scope: ref },
  );

  return (
    <header ref={ref} className="gl-header">
      <div className="gl-nav">
        <span className="gl-nav-glass" aria-hidden="true" />
        <a className="gl-nav-name" href="#top">{gym}</a>
        <nav className="gl-nav-links" aria-label="Main">
          {LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
        </nav>
        <div className="gl-nav-end">
          <a className="gl-btn coral" href="#trial">Free day</a>
          <button ref={button} className="gl-burger" aria-expanded={open} aria-controls="gl-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <i /><i />
          </button>
        </div>
      </div>
      <div ref={panel} id="gl-menu" className="gl-menu" hidden={!open}>
        {LINKS.map(([h, t]) => <a key={h} href={h} onClick={close}>{t}</a>)}
        <a href="#trial" onClick={close}>Book a free day</a>
      </div>
    </header>
  );
}
