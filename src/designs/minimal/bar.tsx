import Image from "next/image";

/** Plate edges in the 1914px wide artwork, measured from the file. */
const W = 1914;
export const PLATES = [
  { id: "red", kg: 25, left: [325.5, 376], right: [1539, 1587.5] },
  { id: "blue", kg: 20, left: [280.5, 325.5], right: [1587.5, 1633] },
  { id: "yellow", kg: 15, left: [242, 280.5], right: [1633, 1671.5] },
  { id: "green", kg: 10, left: [208.5, 242], right: [1671.5, 1706] },
  { id: "collar", kg: 0, left: [171, 208.5], right: [1706, 1743] },
] as const;

const cut = (a: number, b: number) => ({ clipPath: `inset(0 ${(100 - (b / W) * 100).toFixed(3)}% 0 ${((a / W) * 100).toFixed(3)}%)` });

/** The barbell artwork, sliced so every plate can slide on by itself. */
export function Bar({ alt, className = "", eager = false }: { alt: string; className?: string; eager?: boolean }) {
  const img = (name: string, style: React.CSSProperties, label = "") => (
    <Image key={name} className={name} src="/images/minimal/bar.webp" alt={label} fill sizes="(max-width: 820px) 230vw, 110vw" style={style} loading={eager ? "eager" : "lazy"} />
  );
  return (
    <div className={`mi-bar ${className}`}>
      <span className="mi-sleeve l" aria-hidden="true" /><span className="mi-sleeve r" aria-hidden="true" />
      {img("shaft", cut(377, 1538), alt)}
      {PLATES.flatMap((p) => [img(`plate left ${p.id}`, cut(p.left[0], p.left[1])), img(`plate right ${p.id}`, cut(p.right[0], p.right[1]))])}
    </div>
  );
}
