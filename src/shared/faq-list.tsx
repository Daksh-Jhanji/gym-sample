import type { Faq } from "@/content/gym";
import { SmoothDetails } from "./smooth-details";

export function FaqList({ items, ...rest }: { items: readonly Faq[]; className: string; ease?: string; duration?: number }) {
  return <SmoothDetails {...rest} rows={items.map((f) => ({ id: f.q, head: <><span>{f.q}</span><i aria-hidden="true" /></>, body: <p>{f.a}</p> }))} />;
}
