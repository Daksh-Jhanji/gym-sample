/* eslint-disable @next/next/no-img-element -- drawn by ImageResponse, not a page */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import type { CSSProperties } from "react";
import sharp from "sharp";
import { cleanGymName, longest, nameLines } from "@/lib/gym";

const W = 1200;
const H = 630;
const root = process.cwd();
const font = (file: string) => readFile(join(root, "src/assets/og", file));

async function art(path: string, width: number, height?: number): Promise<string> {
  const img = sharp(await readFile(join(root, "public/images", path))).resize(width, height, { fit: "cover" });
  const { hasAlpha } = await sharp(await readFile(join(root, "public/images", path))).metadata();
  const buf = hasAlpha ? await img.png().toBuffer() : await img.jpeg({ quality: 88 }).toBuffer();
  return `data:image/${hasAlpha ? "png" : "jpeg"};base64,${buf.toString("base64")}`;
}

const full: CSSProperties = { width: W, height: H, display: "flex", position: "relative", overflow: "hidden" };
const abs = (s: CSSProperties): CSSProperties => ({ position: "absolute", ...s });

function Name({ lines, max, width, ratio, style }: { lines: string[]; max: number; width: number; ratio: number; style: CSSProperties }) {
  const size = Math.min(max, width / (longest(lines) * ratio));
  return (
    <div style={{ display: "flex", flexDirection: "column", fontSize: size, lineHeight: 1.04, ...style }}>
      {lines.map((l) => <div key={l} style={{ display: "flex", whiteSpace: "nowrap" }}>{l}</div>)}
    </div>
  );
}

const line: CSSProperties = { display: "flex", fontSize: 32, marginTop: 18 };

const CARDS: Record<string, { font: string; draw: (gym: string) => Promise<React.ReactElement> }> = {
  glass: {
    font: "onest.ttf",
    draw: async (gym) => (
      <div style={{ ...full, color: "#fff" }}>
        <img alt="" src={await art("glass/hero.webp", W, H)} width={W} height={H} style={abs({ left: 0, top: 0 })} />
        <div style={abs({ left: 0, top: 0, width: W, height: H, background: "linear-gradient(0deg, rgba(14,19,38,.88), rgba(14,19,38,.1) 75%)", display: "flex" })} />
        <div style={abs({ left: 60, bottom: 52, display: "flex", flexDirection: "column" })}>
          <Name lines={nameLines(gym, 12)} max={150} width={1060} ratio={0.58} style={{ letterSpacing: "-0.045em" }} />
          <div style={line}>Class timings, coaches, prices and a free day</div>
        </div>
      </div>
    ),
  },
  classy: {
    font: "bodoni.ttf",
    draw: async (gym) => (
      <div style={{ ...full, background: "#f3e2dc", color: "#3a0a13" }}>
        <img alt="" src={await art("classy/hero.webp", 380, 560)} width={380} height={560} style={abs({ right: 60, top: 70, borderRadius: "190px 190px 0 0", border: "9px solid #d9ae62" })} />
        <div style={abs({ left: 60, top: 0, height: H, display: "flex", flexDirection: "column", justifyContent: "center" })}>
          <Name lines={nameLines(gym, 7)} max={150} width={670} ratio={0.52} style={{ letterSpacing: "-0.02em" }} />
          <div style={line}>A private place to get strong</div>
        </div>
      </div>
    ),
  },
  bold: {
    font: "bowlby.ttf",
    draw: async (gym) => (
      <div style={{ ...full, background: "#ffd21f", color: "#000" }}>
        <div style={abs({ right: -30, top: 85, width: 460, height: 460, borderRadius: 230, background: "#1f49ff", border: "6px solid #000", display: "flex" })} />
        <img alt="" src={await art("bold/hero.webp", 540)} width={540} height={540} style={abs({ right: -70, top: 45 })} />
        <div style={abs({ left: 54, top: 0, height: H, display: "flex", flexDirection: "column", justifyContent: "center" })}>
          <Name lines={nameLines(gym, 6)} max={140} width={690} ratio={0.71} style={{}} />
          <div style={{ ...line, background: "#ff5fa8", border: "5px solid #000", padding: "10px 20px", alignSelf: "flex-start", marginTop: 30, fontSize: 28 }}>First visit is on us</div>
        </div>
      </div>
    ),
  },
  minimal: {
    font: "archivo.ttf",
    draw: async (gym) => (
      <div style={{ ...full, background: "#fff", color: "#000" }}>
        <img alt="" src={await art("minimal/plate-red.webp", 560)} width={560} height={560} style={abs({ right: -190, top: 35 })} />
        <div style={abs({ left: 48, top: 0, height: H, display: "flex", flexDirection: "column", justifyContent: "center" })}>
          <Name lines={nameLines(gym, 8)} max={170} width={760} ratio={0.62} style={{ letterSpacing: "-0.05em" }} />
          <div style={{ ...line, borderTop: "3px solid #000", paddingTop: 18, marginTop: 26 }}>Good equipment. Clear prices.</div>
        </div>
      </div>
    ),
  },
  cinematic: {
    font: "unbounded.ttf",
    draw: async (gym) => (
      <div style={{ ...full, background: "#1b1c1e", color: "#f1f2f3" }}>
        <img alt="" src={await art("cinematic/dumb-wide.webp", W, 749)} width={W} height={749} style={abs({ left: 0, top: -170 })} />
        <div style={abs({ left: 0, top: 0, width: W, height: H, background: "linear-gradient(0deg, rgba(13,15,18,.96) 12%, rgba(13,15,18,0) 72%)", display: "flex" })} />
        <div style={abs({ left: 0, bottom: 44, width: W, display: "flex", flexDirection: "column", alignItems: "center" })}>
          <Name lines={nameLines(gym, 14)} max={124} width={1080} ratio={0.68} style={{ letterSpacing: "-0.05em", alignItems: "center" }} />
          <div style={{ ...line, color: "#a9d8ff", fontSize: 28 }}>Coaching, classes, equipment</div>
        </div>
      </div>
    ),
  },
  home: {
    font: "onest.ttf",
    draw: async (gym) => {
      const pics = await Promise.all(["glass/hero", "classy/hero", "bold/hero", "minimal/plate-yellow", "cinematic/kettle"].map((p) => art(`${p}.webp`, 240, 270)));
      const back = ["#141a30", "#4a0f19", "#1f49ff", "#fff", "#1b1c1e"];
      return (
        <div style={{ ...full, background: "#e4e6e8", color: "#17191c", flexDirection: "column" }}>
          <div style={{ display: "flex", height: 270 }}>{pics.map((p, i) => <div key={i} style={{ display: "flex", background: back[i] }}><img alt="" src={p} width={240} height={270} /></div>)}</div>
          <div style={{ display: "flex", flexDirection: "column", padding: "44px 56px" }}>
            <Name lines={nameLines(gym, 16)} max={104} width={1070} ratio={0.58} style={{ letterSpacing: "-0.045em" }} />
            <div style={line}>Five website designs to choose from</div>
          </div>
        </div>
      );
    },
  },
};

/** Share image with the gym's name. JPEG, because WhatsApp skips large files. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ design: string }> }) {
  const card = CARDS[(await params).design];
  if (!card) return new Response("Not found", { status: 404 });
  const gym = cleanGymName(request.nextUrl.searchParams.get("gym"));
  const data = await font(card.font);
  const png = new ImageResponse(await card.draw(gym), { width: W, height: H, fonts: [{ name: "Display", data, weight: 400, style: "normal" }] });
  const jpg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=604800" } });
}
