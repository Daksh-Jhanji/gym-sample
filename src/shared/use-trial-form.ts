"use client";

import { useCallback, useId, useState, type ChangeEvent, type FormEvent } from "react";
import { GOALS, TIMES } from "@/content/gym";

export type TrialField = "name" | "phone" | "goal" | "time";
type Values = Record<TrialField, string>;
type Errors = Partial<Record<TrialField, string>>;

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your name.";
  const digits = v.phone.replace(/\D/g, "").replace(/^(?:0|91)(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) errors.phone = "Enter a 10 digit mobile number.";
  return errors;
}

export const NOTHING_SENT = "Nothing was sent, because this is a demo.";

/** Checks the form and writes the WhatsApp message a gym would receive. Nothing leaves the page. */
export function useTrialForm(gym: string) {
  const id = useId();
  const [values, setValues] = useState<Values>({ name: "", phone: "", goal: GOALS[0], time: TIMES[0] });
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);

  const field = useCallback(
    (name: TrialField) => ({
      id: `${id}-${name}`,
      name,
      value: values[name],
      onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const value = e.target.value;
        setValues((v) => ({ ...v, [name]: value }));
        setErrors((x) => ({ ...x, [name]: undefined }));
        setMessage(null);
      },
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
      ...(name === "name" ? { autoComplete: "name", maxLength: 60 } : {}),
      ...(name === "phone" ? { type: "tel", inputMode: "tel" as const, autoComplete: "tel", maxLength: 16 } : {}),
    }),
    [errors, id, values],
  );

  const error = (name: TrialField) => ({ id: `${id}-${name}-error`, text: errors[name] });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (["name", "phone"] as const).find((k) => found[k]);
    if (first) {
      setMessage(null);
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setMessage(
      `Hi ${gym}, I'm ${values.name.trim()}. I'd like a free trial. Goal: ${values.goal.toLowerCase()}. Best time: ${values.time.toLowerCase()}. My number is ${values.phone.trim()}.`,
    );
  };

  return { field, error, submit, message, values };
}

export type TrialForm = ReturnType<typeof useTrialForm>;
