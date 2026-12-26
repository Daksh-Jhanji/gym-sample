"use client";

import { useRef } from "react";
import { GOALS, TIMES } from "@/content/gym";
import { gsap, SplitText, useMotion } from "@/lib/gsap";
import { FieldError, SentPreview } from "@/shared/form-parts";
import { useTrialForm } from "@/shared/use-trial-form";
import { Heading } from "./parts";

export function Letter({ gym }: { gym: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const form = useTrialForm(gym);
  useMotion(ref, () => {
    gsap.from(".cl-blank", { clipPath: "inset(0% 100% 0% 0%)", stagger: 0.18, ease: "none", clearProps: "clipPath", scrollTrigger: { trigger: ".cl-letter-form", start: "top 78%", end: "top 25%", scrub: 0.8 } });
    const split = SplitText.create(".cl-letter-intro", { type: "words", aria: "none" });
    gsap.from(split.words, { opacity: 0.2, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".cl-letter-intro", start: "top 85%", end: "top 50%", scrub: true } });
    return () => split.revert();
  });
  return (
    <div ref={ref} className="wrap cl-letter-wrap">
      <Heading>Write to us</Heading>
      <p className="cl-letter-intro">Fill in the blanks and we will arrange a free first visit, with a coach and an hour set aside for you.</p>
      <form className="cl-letter-form" onSubmit={form.submit} noValidate>
        <p>
          <label htmlFor={form.field("name").id}>Dear team, my name is</label>{" "}
          <span className="cl-blank"><input {...form.field("name")} placeholder="your name" /></span>{" "}
          <label htmlFor={form.field("goal").id}>and I would like help with</label>{" "}
          <span className="cl-blank"><select {...form.field("goal")}>{GOALS.map((g) => <option key={g} value={g}>{g.toLowerCase()}</option>)}</select></span>.{" "}
          <label htmlFor={form.field("time").id}>The best time for me is the</label>{" "}
          <span className="cl-blank"><select {...form.field("time")}>{TIMES.map((t) => <option key={t} value={t}>{t.toLowerCase()}</option>)}</select></span>.{" "}
          <label htmlFor={form.field("phone").id}>Please message me on WhatsApp at</label>{" "}
          <span className="cl-blank"><input {...form.field("phone")} placeholder="98765 43210" /></span>.
        </p>
        <div className="cl-errs"><FieldError form={form} name="name" /><FieldError form={form} name="phone" /></div>
        <button className="cl-btn dark">Send my request</button>
        <SentPreview form={form} className="cl-sent" bubble="cl-bubble" />
      </form>
    </div>
  );
}
