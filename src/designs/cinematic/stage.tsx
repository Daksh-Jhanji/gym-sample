"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { film } from "./film";

const Scene = dynamic(() => import("./scene"), { ssr: false });

/** Real GPU, enough memory, no data saver, no reduced motion. Anything less gets the pictures. */
function canRender3D() {
  if (!document.documentElement.classList.contains("motion")) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4) return false;
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|software|basic render/i.test(name);
}

/** The one canvas. It sits still behind the page and only draws while the opening or the trial scene is on screen. */
export function Stage() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [active, setActive] = useState(true);
  const site = () => ref.current?.closest<HTMLElement>(".cinematic");

  useEffect(() => {
    if (!canRender3D()) return;
    // Text and the first picture go first.
    const start = () => setOn(true);
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 900 }) : window.setTimeout(start, 300);
    const seen = new Set<string>();
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target.id);
        else seen.delete(e.target.id);
      }
      film.scene = seen.has("top") || !seen.has("trial") ? "open" : "last";
      setActive(seen.size > 0);
    });
    ["top", "trial"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) watch.observe(el);
    });
    const quit = () => { if (document.documentElement.classList.contains("motion") === false) setOn(false); };
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", quit);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      watch.disconnect();
      media.removeEventListener("change", quit);
    };
  }, []);

  const ready = useCallback(() => site()?.classList.add("has3d"), []);
  const fail = useCallback(() => { site()?.classList.remove("has3d"); setOn(false); }, []);

  return <div ref={ref} className={`ci-stage ${active ? "" : "off"}`} aria-hidden="true">{on && <Scene active={active} onReady={ready} onFail={fail} />}</div>;
}
