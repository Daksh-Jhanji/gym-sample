// Checks ?gym= on every page, the page transition and links that carry the name. node scripts/names.mjs --base=http://localhost:3001
import { chromium } from "playwright";
import sharp from "sharp";
const base = process.argv.find((a) => a.startsWith("--base="))?.slice(7) ?? "http://localhost:3000";
const routes = ["", "glass", "classy", "bold", "minimal", "cinematic"];
const names = { short: "Fit", long: "Shree Balaji Fitness & Gym 1", script: "<script>alert(1)</script>" };
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist"] });
const tiles = [];
for (const [k, name] of Object.entries(names)) {
  const page = await browser.newPage({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true });
  const logs = [];
  let alerts = 0;
  page.on("dialog", (d) => { alerts++; d.dismiss(); });
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && logs.push(m.text().slice(0, 160)));
  page.on("pageerror", (e) => logs.push(`PAGEERROR ${e.message}`));
  for (const r of routes) {
    await page.goto(`${base}/${r}?gym=${encodeURIComponent(name)}`, { waitUntil: "load" });
    await page.waitForTimeout(900);
    const o = await page.evaluate(() => ({ title: document.title, wide: document.documentElement.scrollWidth - innerWidth, lost: [...document.querySelectorAll('a[href^="/"]')].filter((a) => !a.href.includes("gym=")).length }));
    console.log(k, r || "home", JSON.stringify(o));
    tiles.push(await sharp(await page.screenshot()).resize({ width: 220 }).toBuffer());
  }
  console.log(k, "alerts", alerts, [...new Set(logs)]);
  await page.close();
}
const th = Math.round((220 * 740) / 360);
await sharp({ create: { width: 6 * 226, height: 3 * (th + 6), channels: 3, background: "#0f0" } }).composite(tiles.map((input, i) => ({ input, left: (i % 6) * 226, top: Math.floor(i / 6) * (th + 6) }))).jpeg().toFile(".shots/names.jpg");

// Type a name, open a design, watch the preview grow, then move on through the bar.
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(base, { waitUntil: "load" });
await page.waitForTimeout(800);
await page.fill("#gym", "Iron House");
await page.waitForTimeout(500);
console.log("url after typing", page.url().replace(base, ""));
await page.evaluate(() => window.scrollTo(0, document.querySelector(".hm-intro").offsetHeight + document.querySelector(".hm-panel").offsetHeight));
await page.waitForTimeout(700);
await page.locator(".hm-panel .hm-open").nth(1).click();
const grow = [];
for (const t of [250, 180, 180, 200, 300, 900]) {
  await page.waitForTimeout(t);
  grow.push(await sharp(await page.screenshot()).resize({ width: 640 }).toBuffer());
}
console.log("opened", page.url().replace(base, ""), "scroll", await page.evaluate(() => scrollY));
await sharp({ create: { width: 1938, height: 812, channels: 3, background: "#0f0" } }).composite(grow.map((input, i) => ({ input, left: (i % 3) * 646, top: Math.floor(i / 3) * 406 }))).jpeg().toFile(".shots/grow.jpg");
await page.click("text=Next design");
await page.waitForURL("**/bold**");
console.log("next", page.url().replace(base, ""));
await page.click("text=All designs");
await page.waitForTimeout(1200);
console.log("home", page.url().replace(base, ""), await page.inputValue("#gym"));
await browser.close();
