"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useDialogMenu } from "@/shared/use-dialog-menu";

const LINKS = [["#rooms", "Rooms"], ["#week", "Week"], ["#plans", "Membership"], ["#coaches", "Coaches"], ["#trial", "Free trial"]] as const;

export function Menu({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const { open, setOpen, close, panel, button } = useDialogMenu();
  useGSAP(
    () => {
      if (!open) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".mi-menu > i", { scaleX: 0 }, { scaleX: 1, transformOrigin: "0 50%", duration: 0.45, stagger: 0.07, ease: "power4.inOut" });
        gsap.fromTo(".mi-menu a", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, stagger: 0.06, delay: 0.4, ease: "power4.out" });
      });
    },
    { dependencies: [open], scope: ref },
  );
  return (
    <header ref={ref} className="mi-header">
      <div className="wrap mi-nav">
        <a className="mi-name" href="#top">{gym}</a>
        <nav aria-label="Main">{LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <button ref={button} aria-expanded={open} aria-controls="mi-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <div ref={panel} id="mi-menu" className="mi-menu" hidden={!open}>
        <i /><i /><i /><i /><i />
        {LINKS.map(([h, t]) => <a key={h} href={h} onClick={close}>{t}</a>)}
      </div>
    </header>
  );
}
