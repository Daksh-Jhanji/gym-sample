"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, useMotion } from "@/lib/gsap";
import { useDialogMenu } from "@/shared/use-dialog-menu";

const LEFT = [["#house", "The house"], ["#coaches", "Coaches"], ["#week", "The week"]] as const;
const RIGHT = [["#membership", "Membership"], ["#find", "Find us"], ["#visit", "Arrange a visit"]] as const;

export function Menu({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const { open, setOpen, close, panel, button } = useDialogMenu();

  useMotion(ref, ({ root }) => {
    const bar = root.querySelector(".cl-nav");
    // Steps aside while you read, returns as soon as you scroll back up.
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (t) => {
        const away = t.direction === 1 && t.scroll() > 400;
        gsap.to(bar, { yPercent: away ? -105 : 0, duration: 0.7, ease: "power2.out", overwrite: true });
        root.dataset.solid = String(t.scroll() > 400);
      },
    });
  });
  useGSAP(
    () => {
      if (!open) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cl-door:first-child", { xPercent: -100, duration: 0.9, ease: "power3.inOut" });
        gsap.from(".cl-door:nth-child(2)", { xPercent: 100, duration: 0.9, ease: "power3.inOut" });
        gsap.from(".cl-menu a > span", { yPercent: 115, duration: 0.9, stagger: 0.07, delay: 0.55, ease: "power3.out" });
      });
    },
    { dependencies: [open], scope: ref },
  );

  return (
    <header ref={ref} className={`cl-header ${open ? "open" : ""}`}>
      <div className="cl-nav wrap">
        <nav aria-label="Main">{LEFT.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a className="cl-name" href="#top">{gym}</a>
        <nav aria-label="Membership and visits">{RIGHT.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <button ref={button} aria-expanded={open} aria-controls="cl-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <div ref={panel} id="cl-menu" className="cl-menu" hidden={!open}>
        <span className="cl-door" aria-hidden="true" /><span className="cl-door" aria-hidden="true" />
        {[...LEFT, ...RIGHT].map(([h, t]) => <a key={h} href={h} onClick={close}><span>{t}</span></a>)}
      </div>
    </header>
  );
}
