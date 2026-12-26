"use client";

import { useRef } from "react";
import Image from "next/image";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { gsap, useMotion } from "@/lib/gsap";
import { Section } from "./parts";

gsap.registerPlugin(Draggable, InertiaPlugin);

const PICS = [
  { img: "bag", w: 152, h: 718, alt: "Pink punching bag", cap: "Bag corner" },
  { img: "dumb", w: 493, h: 289, alt: "Pair of pink dumbbells", cap: "Dumbbells, 2 to 40 kg" },
  { img: "rack", w: 533, h: 704, alt: "Pink rack and blue bench", cap: "Rack two" },
  { img: "kettle", w: 288, h: 400, alt: "Pink kettlebell", cap: "The 16 kg one" },
  { img: "mat", w: 583, h: 271, alt: "Blue mat and kettlebell", cap: "Studio floor" },
  { img: "tread", w: 538, h: 642, alt: "Pink treadmill", cap: "Treadmill six" },
] as const;
const WORDS = ["Leg day", "One more rep", "Drink water"];

export function Stickers() {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, ({ root }) => {
    const all = gsap.utils.toArray<HTMLElement>(".bd-sticker");
    let top = all.length;
    const made = Draggable.create(all, {
      type: "x,y", bounds: root, inertia: true, edgeResistance: 0.7, throwResistance: 900, allowContextMenu: true,
      onPress() { gsap.set(this.target, { zIndex: ++top }); gsap.to(this.target.firstElementChild, { scale: 1.09, duration: 0.2, ease: "back.out(3)" }); },
      onRelease() { gsap.to(this.target.firstElementChild, { scale: 1, rotation: gsap.utils.random(-12, 12), duration: 0.8, ease: "elastic.out(1,0.4)" }); },
    });
    gsap.from(all.map((a) => a.firstElementChild), { scale: 0, rotation: 60, stagger: 0.07, duration: 0.6, ease: "back.out(2)", scrollTrigger: { trigger: root, start: "top 65%" } });
    return () => made.forEach((d) => d.kill());
  });
  return (
    <Section id="gallery" color="pink" from="sky" title="Make a mess of this wall" slot={{ rot: 1770, dir: "left" }}>
      <p className="bd-lead">Grab a picture. Throw it. That is the gallery.</p>
      <div ref={ref} className="bd-wall">
        {PICS.map((p) => (
          <div key={p.img} className={`bd-sticker s-${p.img}`}><figure className="bd-box"><Image src={`/images/bold/${p.img}.webp`} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 820px) 40vw, 300px" draggable={false} /><figcaption>{p.cap}</figcaption></figure></div>
        ))}
        {WORDS.map((w, i) => <div key={w} className={`bd-sticker w-${i}`}><p>{w}</p></div>)}
      </div>
    </Section>
  );
}
