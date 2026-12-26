"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useDialogMenu } from "@/shared/use-dialog-menu";
import { Button } from "./parts";

const LINKS = [["#goal", "Goals"], ["#kit", "Kit"], ["#classes", "Classes"], ["#price", "Prices"], ["#find", "Find us"]] as const;

export function Menu({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const { open, setOpen, close, panel, button } = useDialogMenu();
  useGSAP(
    () => {
      if (!open) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".bd-menu a", { xPercent: (i: number) => (i % 2 ? 105 : -105), duration: 0.55, stagger: 0.05, ease: "back.out(1.1)" });
        gsap.from(".bd-menu a span", { scale: 1.7, rotation: -8, duration: 0.5, stagger: 0.05, delay: 0.2, ease: "back.out(2.4)" });
      });
    },
    { dependencies: [open], scope: ref },
  );
  return (
    <header ref={ref} className="bd-header">
      <div className="bd-nav wrap">
        <a className="bd-name" href="#top">{gym}</a>
        <nav aria-label="Main">{LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <Button href="#join">Free trial</Button>
        <button ref={button} className="bd-burger" aria-expanded={open} aria-controls="bd-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
      <div ref={panel} id="bd-menu" className="bd-menu" hidden={!open}>
        {LINKS.map(([h, t]) => <a key={h} href={h} onClick={close}><span>{t}</span></a>)}
        <a href="#join" onClick={close}><span>Free trial</span></a>
      </div>
    </header>
  );
}
