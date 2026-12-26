// Scrolls a page and tiles screenshots, so pinned sections can be checked mid-way.
// node scripts/shots.mjs /glass --w=1440,390 --from=0 --to=1 --n=12 [--sel=#plans] [--reduce] [--gym=Name]
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const args = process.argv.slice(2);
const opt = (k, d) => args.find((a) => a.startsWith(`--${k}=`))?.split("=").slice(1).join("=") ?? d;
const route = (opt("route") ?? args.find((a) => !a.startsWith("--")) ?? "glass").replace(/^.*\//, "");
const widths = opt("w", "1440,390").split(",").map(Number);
const [from, to, n] = [Number(opt("from", 0)), Number(opt("to", 1)), Number(opt("n", 12))];
const sel = opt("sel");
const gym = opt("gym");
const base = opt("base", "http://localhost:3000");
mkdirSync(".shots", { recursive: true });

const browser = await chromium.launch({ channel: "chrome", args: args.includes("--no3d") ? ["--disable-gpu"] : ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist"] });
await Promise.all(
  widths.map(async (w) => {
    const phone = w < 821;
    const h = phone ? 844 : w >= 1440 ? 900 : 768;
    const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: phone, isMobile: phone, reducedMotion: args.includes("--reduce") ? "reduce" : "no-preference" });
    const logs = [];
    page.on("console", (m) => ["error", "warning"].includes(m.type()) && logs.push(m.text().slice(0, 300)));
    page.on("pageerror", (e) => logs.push(`PAGEERROR ${e.message}`));
    await page.goto(`${base}/${route === "home" ? "" : route}${gym ? `?gym=${encodeURIComponent(gym)}` : ""}`, { waitUntil: "load" });
    await page.waitForTimeout(1800);
    const range = await page.evaluate((s) => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (!s) return [0, max];
      const r = document.querySelector(s).getBoundingClientRect();
      return [Math.max(0, r.top + scrollY - innerHeight * 0.4), Math.min(max, r.bottom + scrollY - innerHeight * 0.6)];
    }, sel);
    const tiles = [];
    const tw = phone ? 260 : 640;
    const th = Math.round((tw * h) / w);
    for (let i = 0; i < n; i++) {
      const y = range[0] + (range[1] - range[0]) * (from + ((to - from) * i) / Math.max(1, n - 1));
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(Number(opt("wait", 750)));
      tiles.push(await sharp(await page.screenshot()).resize({ width: tw }).png().toBuffer());
    }
    const cols = phone ? 6 : 3;
    const file = `.shots/${route}-${w}${sel ? sel.replace(/\W/g, "_") : ""}.jpg`;
    await sharp({ create: { width: cols * (tw + 6), height: Math.ceil(n / cols) * (th + 6), channels: 3, background: "#0f0" } })
      .composite(tiles.map((input, i) => ({ input, left: (i % cols) * (tw + 6), top: Math.floor(i / cols) * (th + 6) })))
      .jpeg({ quality: 82 })
      .toFile(file);
    const wide = await page.evaluate(() => {
      const d = document.documentElement;
      return d.scrollWidth > innerWidth ? `OVERFLOW ${d.scrollWidth} > ${innerWidth}` : "no sideways scroll";
    });
    console.log(file, wide, "height", await page.evaluate(() => document.documentElement.scrollHeight), [...new Set(logs)]);
  }),
);
await browser.close();
