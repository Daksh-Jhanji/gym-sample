import Image from "next/image";
import type { DesignSlug } from "@/lib/designs";
import { previewFonts } from "./fonts";
import names from "./names.json";

interface Note { text: string; x: number; y: number; w: number; h: number; size: number; line: number; weight: string; spacing: number; color: string; center: boolean; lead: boolean }
const NOTES: Record<DesignSlug, Record<"desktop" | "phone", Note[]>> = names;
export const BAR_COLOR: Record<DesignSlug, string> = { glass: "#0e1326", classy: "#26070c", bold: "#000", minimal: "#fff", cinematic: "#000" };

/** A real screenshot of the design with the typed name set live on top, in the design's own font. */
export function Shot({ slug, device, gym, first }: { slug: DesignSlug; device: "desktop" | "phone"; gym: string; first: boolean }) {
  const f = previewFonts[slug];
  return (
    <span className={`shot shot-${device} ${f.vars}`} data-bar={BAR_COLOR[slug]}>
      <Image src={`/previews/${slug}-${device}.webp`} alt="" fill quality={85} sizes={device === "desktop" ? "(max-width: 820px) 1px, 64vw" : "(max-width: 820px) 62vw, 15vw"} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : "auto"} />
      {NOTES[slug][device].map((n) => (
        <span
          key={n.text}
          className="shot-name"
          style={{
            left: `${n.center ? 50 : n.x}cqw`, top: `${n.y}cqw`, width: n.lead ? `${n.w + 0.3}cqw` : undefined, transform: n.center ? "translateX(-50%)" : undefined, whiteSpace: n.lead ? "normal" : "nowrap",
            fontFamily: `var(${n.lead ? f.lead : f.name}), sans-serif`, fontSize: `${n.size * (device === "desktop" ? 1 : n.lead ? Math.min(1, 20 / gym.length + 0.16) : Math.min(1, 15 / gym.length))}cqw`, lineHeight: n.lead ? n.line : `${n.h}cqw`, fontWeight: n.weight, letterSpacing: `${n.spacing}em`, color: n.color,
          }}
        >
          {n.text.replace("{gym}", gym)}
        </span>
      ))}
    </span>
  );
}
