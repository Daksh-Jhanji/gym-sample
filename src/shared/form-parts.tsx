"use client";

import type { TrialField, TrialForm } from "./use-trial-form";
import { NOTHING_SENT } from "./use-trial-form";

export function FieldError({ form, name, className }: { form: TrialForm; name: TrialField; className?: string }) {
  const { id, text } = form.error(name);
  return text ? (
    <span id={id} className={className} role="alert">
      {text}
    </span>
  ) : null;
}

/** Message preview. Each design styles it through the class names it passes in. */
export function SentPreview({ form, className, bubble }: { form: TrialForm; className: string; bubble: string }) {
  return (
    <div aria-live="polite">
      {form.message && (
        <div className={className}>
          <p>The gym would get this on WhatsApp:</p>
          <p className={bubble}>{form.message}</p>
          <p>{NOTHING_SENT}</p>
        </div>
      )}
    </div>
  );
}
