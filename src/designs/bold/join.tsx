"use client";

import Image from "next/image";
import { GOALS, TIMES } from "@/content/gym";
import { FieldError, SentPreview } from "@/shared/form-parts";
import { useTrialForm } from "@/shared/use-trial-form";
import { Button, Slam } from "./parts";

export function Join({ gym }: { gym: string }) {
  const form = useTrialForm(gym);
  return (
    <section id="join" className="bd-join">
      <div className="bd-land wrap">
        <div>
          <Slam>Your first go is free</Slam>
          <p className="bd-lead">Bring shoes, water and a towel. We bring everything else, including the encouragement.</p>
          <div className="bd-pad" aria-hidden="true">
            <span className="bd-slot big" data-slot data-rot="2192"><Image src="/images/bold/hero.webp" alt="" width={648} height={648} sizes="470px" style={{ rotate: "32deg" }} /></span>
            <span className="bd-dust">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</span>
          </div>
        </div>
        <form className="bd-box" onSubmit={form.submit} noValidate>
          <label>Your name<input {...form.field("name")} /><FieldError form={form} name="name" className="bd-err" /></label>
          <label>WhatsApp number<input {...form.field("phone")} placeholder="98765 43210" /><FieldError form={form} name="phone" className="bd-err" /></label>
          <label>What are you after?<select {...form.field("goal")}>{GOALS.map((g) => <option key={g}>{g}</option>)}</select></label>
          <label>When suits you?<select {...form.field("time")}>{TIMES.map((t) => <option key={t}>{t}</option>)}</select></label>
          <Button>Save my spot</Button>
          <SentPreview form={form} className="bd-sent" bubble="bd-msg" />
        </form>
      </div>
    </section>
  );
}
