"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { startScroll, stopScroll } from "./smooth-scroll";

/** Open state, scroll lock, focus trap and Escape for a full mobile menu. */
export function useDialogMenu() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const trigger = button.current;
    stopScroll();
    const items = () => [trigger, ...(panel.current?.querySelectorAll<HTMLElement>("a,button") ?? [])].filter((x): x is HTMLElement => Boolean(x));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger?.focus();
      }
      if (e.key !== "Tab") return;
      const list = items();
      const i = list.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : (i + 1) % list.length;
      e.preventDefault();
      list[next]?.focus();
    };
    const wide = window.matchMedia("(min-width: 1025px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      startScroll();
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return { open, setOpen, close, panel, button };
}
