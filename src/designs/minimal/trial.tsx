"use client";

import { GOALS, TIMES } from "@/content/gym";
import { FieldError, SentPreview } from "@/shared/form-parts";
import { useTrialForm } from "@/shared/use-trial-form";
import { Head } from "./parts";

export function Trial({ gym }: { gym: string }) {
  const form = useTrialForm(gym);
  return (
    <section id="trial" className="mi-trial mi-sec">
      <div className="wrap mi-grid">
        <div><Head lines={["Come once,", "free"]} /><p>One hour with a coach. Leave with a plan, whether you join or not.</p></div>
        <form onSubmit={form.submit} noValidate>
          <label>Name<input {...form.field("name")} /><FieldError form={form} name="name" className="mi-err" /></label>
          <label>WhatsApp number<input {...form.field("phone")} placeholder="98765 43210" /><FieldError form={form} name="phone" className="mi-err" /></label>
          <label>Goal<select {...form.field("goal")}>{GOALS.map((g) => <option key={g}>{g}</option>)}</select></label>
          <label>Best time<select {...form.field("time")}>{TIMES.map((t) => <option key={t}>{t}</option>)}</select></label>
          <button className="mi-btn white">Book my trial</button>
          <SentPreview form={form} className="mi-sent" bubble="mi-msg" />
        </form>
      </div>
    </section>
  );
}
