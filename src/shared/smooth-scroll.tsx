"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let lenis: Lenis | null = null;

export const stopScroll = () => {
  lenis?.stop();
  document.documentElement.classList.add("locked");
};
export const startScroll = () => {
  lenis?.start();
  document.documentElement.classList.remove("locked");
};

export function scrollToTarget(target: HTMLElement) {
  const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar")) || 0;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  if (lenis) {
    // Long pages need a little longer, but never a slow ride.
    lenis.scrollTo(target, { offset: -Math.max(bar, 0) + (margin ? 0 : 1), duration: 1.4, force: true });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY - bar;
    window.scrollTo({ top });
  }
}

/** The single Lenis instance, driven by the GSAP ticker. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf: ((t: number) => void) | null = null;

    const start = () => {
      if (reduce.matches || lenis) return;
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      raf = (t) => lenis?.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    };
    const stop = () => {
      if (raf) gsap.ticker.remove(raf);
      raf = null;
      lenis?.destroy();
      lenis = null;
    };
    const onChange = () => {
      document.documentElement.classList.toggle("motion", !reduce.matches);
      stop();
      start();
      ScrollTrigger.refresh();
    };
    start();
    reduce.addEventListener("change", onChange);

    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || e.defaultPrevented) return;
      const link = e.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      startScroll();
      scrollToTarget(target);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    return () => {
      reduce.removeEventListener("change", onChange);
      document.removeEventListener("click", onClick);
      stop();
    };
  }, []);

  useEffect(() => {
    startScroll();
    lenis?.scrollTo(0, { immediate: true, force: true });
    let timer = 0;
    let height = document.body.scrollHeight;
    const refresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    };
    // Fonts, late images, open questions and form messages all change the page height.
    const observer = new ResizeObserver(() => {
      const next = document.body.scrollHeight;
      if (Math.abs(next - height) < 2) return;
      height = next;
      refresh();
    });
    observer.observe(document.body);
    document.fonts.ready.then(refresh);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
