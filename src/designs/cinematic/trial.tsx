"use client";

import { useRef } from "react";
import Image from "next/image";
import { GOALS, TIMES } from "@/content/gym";
import { gsap, ScrollTrigger, useMotion } from "@/lib/gsap";
import { FieldError, SentPreview } from "@/shared/form-parts";
import { useTrialForm } from "@/shared/use-trial-form";
import { lastPose } from "./film";

export function Trial({ gym }: { gym: string }) {
  const ref = useRef<HTMLElement>(null);
  const form = useTrialForm(gym);
  useMotion(ref, ({ phone, root }) => {
    const start = { ...lastPose };
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top bottom", end: "top top+=44", scrub: 0.5 } })
      .fromTo(lastPose, { y: phone ? 5.2 : 3.4, z: phone ? 17 : 13, rx: 0.7, ry: -2.6, rz: 0.5 }, { y: phone ? 1.9 : 1, z: phone ? 17 : 11.4, rx: 0.3, ry: 0.5, rz: -0.16, duration: 1, ease: "power2.out" }, 0)
      .fromTo(lastPose, { beam: -1.2, beamOn: 1 }, { beam: 1.2, beamOn: 1, duration: 0.5 }, 0.5);
    const stage = root.closest(".cinematic")?.querySelector<HTMLElement>(".ci-stage");
    ScrollTrigger.create({ trigger: root, start: "top top+=44", end: "bottom top", onUpdate: (t) => { if (stage) gsap.set(stage, { y: t.start - t.scroll() }); } , onLeaveBack: () => { if (stage) gsap.set(stage, { y: 0 }); } });
    gsap.from(".ci-trial-in > *", { y: 90, opacity: 0, stagger: 0.12, ease: "power2.out", scrollTrigger: { trigger: ".ci-trial-in", start: "top 95%", end: "top 55%", scrub: 0.4 } });
    return () => { Object.assign(lastPose, start); };
  });
  return (
    <section ref={ref} id="trial" className="ci-trial">
      <div className="ci-trial-still" aria-hidden="true"><Image src="/images/cinematic/dumb-wide.webp" alt="" fill sizes="(max-width: 820px) 140vw, 90vw" /></div>
      <div className="wrap ci-trial-in">
        <h2 className="ci-title">Now you pick it up</h2>
        <form onSubmit={form.submit} noValidate>
          <label>Name<input {...form.field("name")} /><FieldError form={form} name="name" className="ci-err" /></label>
          <label>WhatsApp number<input {...form.field("phone")} placeholder="98765 43210" /><FieldError form={form} name="phone" className="ci-err" /></label>
          <label>Goal<select {...form.field("goal")}>{GOALS.map((g) => <option key={g}>{g}</option>)}</select></label>
          <label>Best time<select {...form.field("time")}>{TIMES.map((t) => <option key={t}>{t}</option>)}</select></label>
          <button className="ci-btn">Book a free trial</button>
          <SentPreview form={form} className="ci-sent" bubble="ci-msg" />
        </form>
      </div>
    </section>
  );
}
