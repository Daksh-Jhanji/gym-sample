"use client";

import { GOALS, TIMES } from "@/content/gym";
import { FieldError, SentPreview } from "@/shared/form-parts";
import { useTrialForm } from "@/shared/use-trial-form";
import { Panel, Title } from "./panel";

export function Trial({ gym }: { gym: string }) {
  const form = useTrialForm(gym);
  return (
    <section id="trial" className="wrap gl-sec gl-trial">
      <div>
        <Title>Your first day is free</Title>
        <p>Use the whole gym, join a class and talk to a coach. If it is not for you, that is fine too.</p>
      </div>
      <Panel>
        <form className="gl-form" onSubmit={form.submit} noValidate>
          <label>Name<input {...form.field("name")} placeholder="Rohan" /><FieldError form={form} name="name" className="gl-err" /></label>
          <label>WhatsApp number<input {...form.field("phone")} placeholder="98765 43210" /><FieldError form={form} name="phone" className="gl-err" /></label>
          <label>Goal<select {...form.field("goal")}>{GOALS.map((g) => <option key={g}>{g}</option>)}</select></label>
          <label>Best time<select {...form.field("time")}>{TIMES.map((t) => <option key={t}>{t}</option>)}</select></label>
          <button className="gl-btn coral">Book my free day</button>
          <SentPreview form={form} className="gl-sent" bubble="gl-bubble" />
        </form>
      </Panel>
    </section>
  );
}
