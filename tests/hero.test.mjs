// Run against a local Next server. Override BASE_URL and BROWSER for other builds or engines.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium, firefox, webkit } from "playwright";

const url = process.env.BASE_URL || "http://127.0.0.1:3000";
const name = process.env.BROWSER || "chrome";
const engine = { webkit, firefox }[name] || chromium;
let browser;
before(async () => {
  const channel = ["chrome", "msedge"].includes(name) ? name : undefined;
  browser = await engine.launch({ channel });
});
after(async () => browser?.close());

async function open(t, width, height, reducedMotion, setup) {
  const page = await browser.newPage({
    viewport: { width, height }, reducedMotion, hasTouch: width < 1000,
    isMobile: width < 1000 && engine !== firefox,
  });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await setup?.(page);
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("main section[data-photo] [data-ready=true]");
  return page;
}

async function expectChapter(page, label) {
  const hero = page.getByRole("region", { name: "De la maqueta a tu hogar" });
  const button = hero.getByRole("button", { name: label, pressed: true, exact: true });
  await button.waitFor({ timeout: 4000 });
  const rect = await button.boundingBox();
  const { width, height } = page.viewportSize();
  assert.ok(rect && rect.x >= 0 && rect.y >= 0 &&
    rect.x + rect.width <= width + 1 && rect.y + rect.height <= height + 1, label);
}

for (const [width, height, motion] of [
  [1366, 690, "no-preference"], [1280, 600, "reduce"],
  [820, 1180, "no-preference"], [390, 844, "reduce"], [320, 568, "no-preference"],
  [320, 480, "reduce"], [760, 550, "no-preference"],
]) {
  test(`Scroll and controls at ${width}×${height} (${motion})`, async t => {
    const page = await open(t, width, height, motion);
    await expectChapter(page, "Maqueta");
    for (const [progress, label] of [[.42, "Día"], [.62, "Atardecer"], [.97, "Noche"]]) {
      await page.locator("main section").first().evaluate((section, progress) => {
        const travel = section.offsetHeight - section.firstElementChild.offsetHeight;
        window.scrollTo({ top: travel * progress, behavior: "instant" });
      }, progress);
      await expectChapter(page, label);
    }
    if (width < height) {
      await page.setViewportSize({ width: height, height: width });
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      await expectChapter(page, "Noche");
    }
    const model = page.getByRole("button", { name: "Maqueta", exact: true });
    if (width < height) await model.tap();
    else await model.click();
    await expectChapter(page, "Maqueta");
  });
}

test("Explicit playback with reduced motion, pause, resume and replay", async t => {
  const page = await open(t, 1366, 768, "reduce");
  await page.getByRole("button", { name: /Ver animación/i }).click();
  await page.waitForFunction(() => window.scrollY > 40);
  await page.getByRole("button", { name: /Pausar animación/i }).click();
  const paused = await page.evaluate(() => window.scrollY);
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate(() => window.scrollY), paused);
  await page.getByRole("button", { name: /Ver animación/i }).click();
  for (const chapter of ["Día", "Atardecer", "Noche"]) await expectChapter(page, chapter);
  await page.getByRole("button", { name: /Repetir animación/i }).click();
  await expectChapter(page, "Maqueta");
  await page.getByRole("button", { name: "Atardecer", exact: true }).click();
  await expectChapter(page, "Atardecer");
});

test("Original photo takes over if image optimization fails", async t => {
  const page = await open(t, 1280, 720, "no-preference", page =>
    page.route(/\/_next\/image\?.*residencia-oficial/, route => route.abort()));
  const image = page.locator("main section [data-ready=true] img").first();
  assert.ok(await image.evaluate(img => img.naturalWidth > 0 && !img.currentSrc.includes("/_next/image?")));
});
