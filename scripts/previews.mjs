// Takes the home page previews from the running site and notes where the gym's name sits in each one.
// Start the site first (pnpm build, pnpm start), then: pnpm previews [--base=http://localhost:3000]
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";

const base = process.argv.find((a) => a.startsWith("--base="))?.slice(7) ?? "http://localhost:3000";
const NAME = "Your Gym";
const DESIGNS = { glass: [".gl-nav-name", ".gl-hero-copy p"], classy: [".cl-name"], bold: [".bd-name", ".bd-hero p"], minimal: [".mi-name", ".mi-hero p"], cinematic: [".ci-brand"] };
const SIZES = { desktop: { width: 1440, height: 856, scale: 1 }, phone: { width: 390, height: 800, scale: 2 } };
mkdirSync("public/previews", { recursive: true });

const browser = await chromium.launch({ channel: "chrome", args: ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist"] });
const out = {};
for (const [slug, selectors] of Object.entries(DESIGNS)) {
  out[slug] = {};
  for (const [device, s] of Object.entries(SIZES)) {
    const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: s.scale, isMobile: device === "phone", hasTouch: device === "phone" });
    await page.addInitScript(() => addEventListener("DOMContentLoaded", () => {
      const css = document.createElement("style");
      css.textContent = ":root{--bar:0px!important}.design-bar,nextjs-portal{display:none!important}";
      document.head.append(css);
    }));
    await page.goto(`${base}/${slug}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(3200);
    out[slug][device] = await page.evaluate(({ selectors, NAME }) => selectors.flatMap((sel) => {
      const el = [...document.querySelectorAll(sel)].find((e) => e.textContent.includes(NAME));
      if (!el) return [];
      const c = getComputedStyle(el);
      const range = document.createRange();
      range.selectNodeContents(el);
      const lead = el.textContent.trim() !== NAME;
      const r = lead ? el.getBoundingClientRect() : range.getBoundingClientRect();
      const w = innerWidth / 100;
      const n = (v) => +(v / w).toFixed(3);
      const note = {
        text: el.textContent.trim().replace(NAME, "{gym}"), x: n(r.left), y: n(r.top), w: n(r.width), h: n(r.height), size: n(parseFloat(c.fontSize)),
        line: lead ? +(parseFloat(c.lineHeight) / parseFloat(c.fontSize)).toFixed(3) : 1.2, weight: c.fontWeight, spacing: +((parseFloat(c.letterSpacing) || 0) / parseFloat(c.fontSize)).toFixed(3),
        color: el.className === "ci-brand" ? "#fff" : c.color, center: !lead && Math.abs(r.left + r.width / 2 - innerWidth / 2) < 12, lead,
      };
      el.style.setProperty("color", "transparent", "important");
      el.style.setProperty("text-shadow", "none", "important");
      return [note];
    }), { selectors, NAME });
    await page.waitForTimeout(400);
    await sharp(await page.screenshot()).webp({ quality: 84 }).toFile(`public/previews/${slug}-${device}.webp`);
    console.log(slug, device, out[slug][device].map((x) => x.text.slice(0, 20)));
    await page.close();
  }
}
await browser.close();
writeFileSync("src/home/names.json", `${JSON.stringify(out, null, 1)}\n`);
