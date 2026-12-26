import Link from "next/link";
import { getDesign, nextDesign, type DesignSlug } from "@/lib/designs";
import { DEFAULT_GYM, withGym } from "@/lib/gym";

/** The strip above every demo. It keeps its own space, so it never sits on the design. */
export function DesignBar({ slug, gym }: { slug: DesignSlug; gym: string }) {
  const design = getDesign(slug);
  const next = nextDesign(slug);
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  const text = `Hi, I want the ${design?.name} website design${gym === DEFAULT_GYM ? "" : ` for ${gym}`}.`;
  return (
    <aside className="design-bar" aria-label="Demo controls">
      <Link href={withGym("/", gym)}>All designs</Link>
      <span className="design-bar-name">{design?.name}</span>
      <Link href={withGym(`/${next.slug}`, gym)}>Next design</Link>
      {number && (
        <a className="design-bar-want" href={`https://wa.me/${number}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">
          I want this<span> design</span>
        </a>
      )}
    </aside>
  );
}
