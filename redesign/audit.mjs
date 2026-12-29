// redesign/audit.mjs: measures every state in states.mjs instead of photographing it.
// Checks text contrast, sideways overflow, small tap targets, em dashes, headings and labels.
//
//   node redesign/audit.mjs [--base http://localhost:3100] [--only <substring>] [--width 390]
import { chromium } from "playwright";
import { FROZEN_NOW, respond } from "./fixtures.mjs";
import { STATES } from "./states.mjs";

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : fallback);
const BASE = opt("base", "http://localhost:3100");
const width = Number(opt("width", 390));
const states = STATES.filter((s) => s.id.includes(opt("only", "")));

const measure = () => {
  const rgb = (c) => {
    const x = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    x.fillStyle = c; x.fillRect(0, 0, 1, 1);
    const d = x.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };
  const lum = (c) => {
    const [r, g, b] = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const shown = (e) => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 1;
  const contrast = new Set();
  for (const e of document.querySelectorAll("body *")) {
    if (!shown(e) || e.disabled || e.closest("[disabled], svg")) continue;
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    // The bar lies over the road band rather than inside it, so its backdrop is the tarmac.
    const onRoad = e.closest('.r-nav[data-on-road][data-scrolled="false"][data-open="false"]');
    let bg = onRoad ? [35, 35, 35] : [255, 255, 255];
    for (let p = e; p && !(onRoad && p === onRoad); p = p.parentElement) {
      const c = rgb(getComputedStyle(p).backgroundColor);
      if (c[3] > 0.9) { bg = c.slice(0, 3); break; }
    }
    const s = getComputedStyle(e);
    const [a, b] = [lum(rgb(s.color).slice(0, 3)), lum(bg)].sort((x, y) => y - x);
    const ratio = (a + 0.05) / (b + 0.05);
    const size = parseFloat(s.fontSize);
    const need = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < need) contrast.add(`${ratio.toFixed(1)} "${e.textContent.trim().slice(0, 24)}"`);
  }
  const small = [...document.querySelectorAll("a, button, select, input, summary")]
    .filter((e) => shown(e) && !e.closest("p, .sr-only") && e.getBoundingClientRect().height < 44)
    .map((e) => (e.textContent.trim() || e.ariaLabel || e.type || "").slice(0, 24));
  const levels = [...document.querySelectorAll("h1, h2, h3, h4")].filter(shown).map((h) => Number(h.tagName[1]));
  return {
    contrast: [...contrast],
    overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
    small,
    dashes: (document.body.innerText.match(/\u2014/g) || []).length,
    h1: levels.filter((l) => l === 1).length,
    skipped: levels.some((l, i) => i > 0 && l - levels[i - 1] > 1),
    unlabelled: [...document.querySelectorAll("input, select, textarea")].filter((e) => shown(e) && !e.labels?.length && !e.ariaLabel).length,
  };
};

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
let bad = 0;
for (const state of states) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, locale: "en-IE", timezoneId: "Europe/Dublin", reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.clock.install({ time: FROZEN_NOW });
  await page.route("**/api/**", async (route) => {
    const [status, body] = respond(route.request().method(), new URL(route.request().url()), state.api);
    await route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
  });
  await page.route((u) => !u.href.startsWith(BASE), (r) => r.abort());
  await page.goto(BASE + state.path, { waitUntil: "networkidle" });
  const settle = async () => { await page.waitForLoadState("networkidle").catch(() => {}); };
  if (state.act) await state.act(page, { settle, tick: (ms) => page.clock.runFor(ms) });
  await page.clock.runFor(600);
  await page.waitForTimeout(250);
  const m = await page.evaluate(measure);
  const problems = Object.entries({ ...m, h1: m.h1 === 1 ? 0 : `${m.h1} h1s`, errors })
    .filter(([, v]) => (Array.isArray(v) ? v.length : v));
  if (problems.length) { bad++; console.log(state.id, JSON.stringify(Object.fromEntries(problems))); }
  await context.close();
}
await browser.close();
console.log(`${states.length - bad} of ${states.length} states clean at ${width}px`);
