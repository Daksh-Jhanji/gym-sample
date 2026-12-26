"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DESIGNS, type DesignSlug } from "@/lib/designs";
import { cleanGymName, DEFAULT_GYM, MAX_NAME, withGym } from "@/lib/gym";
import { gsap, useMotion } from "@/lib/gsap";
import { growInto } from "@/shared/page-transition";
import { Shot } from "./shot";
import { Why } from "./why";

export function Home({ initial, whatsapp }: { initial: string; whatsapp: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [typed, setTyped] = useState(initial === DEFAULT_GYM ? "" : initial);
  const [status, setStatus] = useState("");
  const gym = cleanGymName(typed);

  useEffect(() => {
    const id = window.setTimeout(() => {
      window.history.replaceState(null, "", withGym("/", gym));
      document.title = gym === DEFAULT_GYM ? "Gym website demos" : `${gym} | Website designs`;
    }, 250);
    return () => window.clearTimeout(id);
  }, [gym]);

  const copy = async () => {
    const link = window.location.origin + withGym("/", gym);
    try {
      await navigator.clipboard.writeText(link);
      setStatus("Link copied");
    } catch {
      window.prompt("Copy this link", link);
    }
    window.setTimeout(() => setStatus(""), 2600);
  };

  const open = (e: MouseEvent<HTMLAnchorElement>, slug: DesignSlug) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const shots = e.currentTarget.closest(".hm-panel")?.querySelectorAll<HTMLElement>(".shot");
    const source = [...(shots ?? [])].find((s) => s.offsetWidth > 0);
    if (!source) return;
    e.preventDefault();
    growInto(source, () => router.push(withGym(`/${slug}`, gym)));
  };

  // Each panel settles back as the next one slides over it.
  useMotion(ref, ({ phone }) => {
    const panels = gsap.utils.toArray<HTMLElement>(".hm-panel");
    panels.forEach((panel, i) => {
      const inner = panel.querySelector(".hm-inner");
      const next = panels[i + 1];
      if (next) {
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } })
          .to(inner, { scale: 0.93, yPercent: -5 }, 0)
          .to(panel.querySelector(".hm-shade"), { opacity: 0.5 }, 0);
      }
      if (i) gsap.from(panel.querySelector(".hm-shots"), { y: phone ? 90 : 170, rotationX: phone ? 0 : 16, transformPerspective: 1400, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: true } });
      gsap.from(panel.querySelector(".shot-phone"), { yPercent: phone ? 0 : 26, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: true } });
    });
  });

  // Stacked panels stay put, so a keyboard user needs the page moved to the panel they tab into.
  const reveal = (i: number, target: HTMLElement) => {
    const first = ref.current?.querySelector<HTMLElement>(".hm-intro");
    const panel = target.closest<HTMLElement>(".hm-panel");
    if (!first || !panel || !target.matches(":focus-visible") || !document.documentElement.classList.contains("motion")) return;
    window.scrollTo({ top: first.offsetHeight + i * panel.offsetHeight });
  };

  return (
    <div ref={ref} className="hm-root">
      <header className="hm-bar">
        <form onSubmit={(e) => { e.preventDefault(); if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); }}>
          <label htmlFor="gym">Type your gym&apos;s name</label>
          <input id="gym" value={typed} onChange={(e) => setTyped(e.target.value)} maxLength={MAX_NAME} placeholder={DEFAULT_GYM} autoComplete="organization" enterKeyHint="done" />
          <button type="button" onClick={copy}>{status || "Copy link"}</button>
        </form>
        <span className="sr-only" role="status">{status}</span>
      </header>
      <main id="main">
        <section className="hm-intro">
          <h1>{gym === DEFAULT_GYM ? "Five websites for your gym" : `Five websites for ${gym}`}</h1>
          <p>Type your name at the top and see it in every design. Then open one and scroll.</p>
        </section>
        {DESIGNS.map((d, i) => (
          <section key={d.slug} className="hm-panel" aria-labelledby={`d-${d.slug}`}>
            <div className="hm-inner">
              <div className="hm-text">
                <h2 id={`d-${d.slug}`}>{d.name}</h2>
                <p>{d.suits}</p>
                <Link href={withGym(`/${d.slug}`, gym)} className="hm-open" onFocus={(e) => reveal(i, e.currentTarget)} onClick={(e) => open(e, d.slug)}>Open website<span className="sr-only">: {d.name}</span></Link>
              </div>
              <Link href={withGym(`/${d.slug}`, gym)} className="hm-shots" tabIndex={-1} aria-hidden="true" onClick={(e) => open(e, d.slug)}>
                <Shot slug={d.slug} device="desktop" gym={gym} first={i === 0} />
                <Shot slug={d.slug} device="phone" gym={gym} first={i === 0} />
              </Link>
            </div>
            <span className="hm-shade" aria-hidden="true" />
          </section>
        ))}
        <Why gym={gym} whatsapp={whatsapp} />
      </main>
    </div>
  );
}
