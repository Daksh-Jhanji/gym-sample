"use client";

import Image from "next/image";
import { Section } from "./parts";

const KIT = [
  { img: "rack", w: 533, h: 704, alt: "Pink power rack with a blue bench", name: "4 racks and benches", text: "Squat, press, pull. Chalk is fine, just wipe it." },
  { img: "tread", w: 538, h: 642, alt: "Pink treadmill", name: "8 treadmills", text: "Walk, jog, or do the interval thing Kabir likes." },
  { img: "kettle", w: 288, h: 400, alt: "Pink kettlebell", name: "Kettlebells to 32 kg", text: "Start at 4. Nobody is checking." },
  { img: "mat", w: 583, h: 271, alt: "Blue yoga mat and kettlebell", name: "A studio for classes", text: "Boxing, Zumba, yoga and HIIT live here." },
] as const;

export function Kit() {
  return (
    <Section id="kit" color="pink" from="white" title="All the toys" slot={{ rot: 1010, dir: "right" }}>
      <div className="bd-kit">
        {KIT.map((k) => (
          <figure key={k.img} className="bd-box" data-pop>
            <div><Image src={`/images/bold/${k.img}.webp`} alt={k.alt} width={k.w} height={k.h} sizes="(max-width: 820px) 45vw, 300px" style={{ width: "auto", height: "auto" }} /></div>
            <figcaption><h3>{k.name}</h3><p>{k.text}</p></figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
