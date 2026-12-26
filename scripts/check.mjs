// Behaviour checks for one design: overflow, menu, tool-free form, long names, reduced motion, no-JS, axe.
// node scripts/check.mjs --route=glass
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdirSync, readFileSync } from "node:fs";
const opt = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=").slice(1).join("=") ?? d;
const route = opt("route", "glass");
const base = opt("base", "http://localhost:3000");
const part = opt("part", "all"); // widths | flow | static | all
const LONG = "Shree Balaji Fitness & Gym 1";
const url = (gym) => `${base}/${route === "home" ? "" : route}?gym=${encodeURIComponent(gym)}`;
const axeSource = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
mkdirSync(".shots", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist"] });
const logs = new Set();
const open = async (w, h, o = {}, gym = LONG) => {
  const p = await browser.newPage({ viewport: { width: w, height: h }, ...o });
  p.on("console", (m) => ["error", "warning"].includes(m.type()) && logs.add(`${w}: ${m.text().slice(0, 260)}`));
  p.on("pageerror", (e) => logs.add(`${w}: PAGEERROR ${e.message}`));
  await p.goto(url(gym), { waitUntil: "load" });
  await p.waitForTimeout(1200);
  return p;
};
const tiles = [];
const snap = async (p, i) => { tiles[i] = await sharp(await p.screenshot()).resize({ height: 620 }).png().toBuffer({ resolveWithObject: true }); };
const jobs = [];
if (part === "all" || part === "widths") for (const w of [360, 768, 1024, 1920]) jobs.push(async () => {
  const p = await open(w, w === 360 ? 740 : 900, w < 800 ? { hasTouch: true, isMobile: true } : {});
  let bad = 0;
  for (let k = 0; k <= 6; k++) {
    await p.evaluate((f) => scrollTo(0, f * document.documentElement.scrollHeight), k / 6);
    await p.waitForTimeout(250);
    const over = await p.evaluate(() => { scrollBy(200, 0); const x = scrollX; scrollTo(0, scrollY); return Math.max(x, document.documentElement.scrollWidth - innerWidth); });
    if (over > bad) { bad = over; console.log(w, "wide at", k, await p.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 6).map((e) => e.tagName + "." + e.className))); }
  }
  console.log(w, "sideways overflow:", bad);
  // Text that spills past the screen edge or out of a button
  console.log(w, "clipped:", await p.evaluate(() => [...document.querySelectorAll("button, a, label, h1, h2, h3")].filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 3 && getComputedStyle(e).display !== "inline").slice(0, 8).map((e) => `${e.tagName}.${e.className}:${e.textContent.slice(0, 24)}`)));
  console.log(w, "small targets:", await p.evaluate(() => [...document.querySelectorAll("button, a:not(.skip), summary, input, select")].filter((e) => { const r = e.getBoundingClientRect(); return e.offsetParent && r.height && Math.max(r.height, e.offsetHeight) < 43.5 && e.type !== "checkbox" && e.type !== "radio"; }).slice(0, 8).map((e) => `${e.tagName}.${e.className}:${e.textContent.slice(0, 20)}:${Math.round(e.offsetHeight)}`)));
  await snap(p, { 360: 0, 768: 1, 1024: 2, 1920: 3 }[w]);
  await p.close();
});
if (part === "all" || part === "flow") jobs.push(async () => {
  const p = await open(360, 740, { hasTouch: true, isMobile: true });
  await snap(p, 4);
  const burger = p.locator('button[aria-expanded][aria-controls]').first();
  await burger.click();
  await p.waitForTimeout(1300);
  await snap(p, 5);
  await p.keyboard.press("Escape");
  await p.waitForTimeout(700);
  console.log("menu closes on Escape:", (await burger.getAttribute("aria-expanded")) === "false");
  const f = p.locator("form:has([name=phone])");
  await f.scrollIntoViewIfNeeded();
  await f.locator("button").last().click();
  await p.waitForTimeout(300);
  console.log("errors shown:", await p.locator('form [role="alert"]').allTextContents());
  await f.locator("[name=name]").fill("Rohan");
  await f.locator("[name=phone]").fill("98765 43210");
  await f.locator("button").last().click();
  await p.waitForTimeout(900);
  console.log("message:", (await p.getByText("The gym would get this").locator("..").innerText()).replace(/\n+/g, " | "));
  await snap(p, 6);
  await p.close();
});
if (part === "all" || part === "static") for (const [name, i, o] of [["reduced motion", 7, { reducedMotion: "reduce" }], ["no JS", 8, { javaScriptEnabled: false }]]) jobs.push(async () => {
  const p = await open(1440, 900, o);
  const png = await p.screenshot({ fullPage: true, timeout: 20000 });
  const m = await sharp(png).metadata();
  await sharp(png).resize({ width: 700 }).jpeg().toFile(`.shots/${route}-${i === 7 ? "reduced" : "nojs"}.jpg`);
  console.log(name, "page height", m.height);
  await p.close();
});
if (part === "all" || part === "static") jobs.push(async () => {
  const p = await open(1440, 900, { reducedMotion: "reduce" });
  await p.evaluate(axeSource);
  const r = await p.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"] }));
  for (const v of r.violations) console.log("AXE", v.impact, v.id, v.nodes.length, v.nodes.slice(0, 4).map((n) => `${n.target} ${n.any[0]?.message?.slice(0, 130) ?? ""}`));
  console.log("axe violations:", r.violations.length, "contrast to check by eye:", r.incomplete.find((x) => x.id === "color-contrast")?.nodes.length ?? 0);
  await p.close();
});
await Promise.all(jobs.map((j) => j().catch((e) => console.log("CHECK FAILED", e.message.slice(0, 300)))));
const done = tiles.filter(Boolean);
if (done.length) {
let x = 0;
const comps = done.map((t) => { const c = { input: t.data, left: x, top: 0 }; x += t.info.width + 6; return c; });
await sharp({ create: { width: x, height: 620, channels: 3, background: "#0f0" } }).composite(comps).jpeg({ quality: 80 }).toFile(`.shots/${route}-${part}.jpg`);
}
console.log("console:", [...logs]);
await browser.close();
