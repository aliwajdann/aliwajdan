import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium, devices, errors } from "playwright";
import sharp from "sharp";
import { projectCaptureSize, projectImagePath, projects } from "../src/app/lib/projects.mjs";

const variants = [
  { name: "desktop", maxWidth: 1600 },
  { name: "mobile", maxWidth: 800 },
];
const publicDirectory = new URL("../public/", import.meta.url);
const maxBytes = 200_000;
const timeout = 25_000;

async function dismissOverlays(page, waitForConsent = false) {
  const cookieChoice = page.getByRole("button", {
    name: /^(reject(?: all(?: cookies)?)?|decline(?: all)?|only (?:essential|necessary)(?: cookies)?|(?:alle )?ablehnen|nur notwendige(?: cookies)?|nur essenzielle(?: cookies)?|(?:alles )?weigeren)$/i,
  }).or(page.locator("#shopify-pc__banner__btn-decline"));
  const closePopup = page.getByRole("dialog").getByRole("button", {
    name: /^(close(?: dialog| popup| modal)?|dismiss|no thanks|schließen|nein, danke)$/i,
  }).or(page.locator("#taCloseBtnFrame"));

  if (waitForConsent) {
    try {
      await cookieChoice.filter({ visible: true }).first().waitFor({ timeout: 4_000 });
    } catch (error) {
      if (!(error instanceof errors.TimeoutError)) throw error;
    }
  }

  for (const control of [cookieChoice, closePopup]) {
    if (control === closePopup) {
      await page.locator(".Avada-CookiesBar__Overlay__middle").waitFor({ state: "hidden", timeout: 4_000 });
    }
    for (const candidate of await control.filter({ visible: true }).all()) {
      if (await candidate.isVisible()) await candidate.click({ timeout: 3_000 });
    }
  }
}

async function capture(browser, project, variant) {
  const context = await browser.newContext({
    ...(variant.name === "mobile" ? devices["Pixel 7"] : {}),
    viewport: projectCaptureSize(project, variant.name),
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
    serviceWorkers: "block",
  });

  try {
    const page = await context.newPage();
    // Block checkout prefetches and analytics beacons without disabling the browser cache.
    const session = await context.newCDPSession(page);
    await session.send("Network.enable");
    await session.send("Network.setBlockedURLs", { urls: [
      "*/cdn/shopifycloud/checkout-web/*",
      "*/.well-known/shopify/monorail/*",
      "https://www.googleadservices.com/ccm/*",
      "https://googleads.g.doubleclick.net/pagead/*",
    ] });
    const response = await page.goto(project.url, { waitUntil: "commit", timeout });
    if (!response?.ok()) {
      throw new Error(response ? `HTTP ${response.status()} ${response.statusText()} at ${response.url()}` : `No HTTP response from ${project.url}`);
    }
    await page.waitForLoadState("domcontentloaded", { timeout: 45_000 });

    const title = await page.title();
    const pathname = new URL(page.url()).pathname;
    if (/just a moment|access denied|verify (?:you are|that you are) human|attention required|password protected|^(?:log in|sign in)$/i.test(title)
      || /\/(?:login|sign-in|signin|password|captcha|challenge)(?:\/|$)/i.test(pathname)
      || await page.locator("#challenge-form:visible, #challenge-running:visible").count()) {
      throw new Error(`Public homepage blocked at ${page.url()} (page title: ${title})`);
    }

    try {
      await page.waitForLoadState("load", { timeout: 5_000 });
    } catch (error) {
      if (!(error instanceof errors.TimeoutError)) throw error;
    }
    await dismissOverlays(page, project.id === "leder-klaus");
    await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
    await page.waitForFunction(async () => {
      await document.fonts.ready;
      return [...document.images].every((image) => {
        const bounds = image.getBoundingClientRect();
        const inViewport = bounds.width > 0 && bounds.height > 0 && bounds.bottom > 0 && bounds.top < innerHeight;
        return !inViewport || image.complete;
      });
    }, undefined, { timeout });

    const screenshot = await page.screenshot({ animations: "disabled", scale: "css", timeout });
    const image = sharp(screenshot).resize({ width: variant.maxWidth, withoutEnlargement: true });
    for (const quality of [80, 75, 70, 65, 60, 55, 50, 45, 40, 35, 30]) {
      const buffer = await image.webp({ quality }).toBuffer();
      if (buffer.length < maxBytes) return buffer;
    }
    throw new Error(`WebP exceeds ${maxBytes} bytes at quality 30`);
  } finally {
    await context.close();
  }
}

const channel = process.env.PLAYWRIGHT_CHANNEL ?? (existsSync(chromium.executablePath()) ? "chromium" : "chrome");
const slug = process.argv[2];
const selectedProjects = slug ? projects.filter((project) => project.id === slug) : projects;
if (!selectedProjects.length) throw new Error(`Unknown project slug: ${slug}`);

const browser = await chromium.launch({ channel });
try {
  await mkdir(new URL("projects/", publicDirectory), { recursive: true });
  for (const project of selectedProjects) {
    const screenshots = [];
    for (const variant of variants) {
      try {
        const buffer = await capture(browser, project, variant);
        screenshots.push({ path: projectImagePath(project, variant.name), buffer });
      } catch (error) {
        console.error(`Skipped ${project.title} (${variant.name}): ${error.message ?? error}`);
        process.exitCode = 1;
      }
    }

    if (screenshots.length !== variants.length) continue;
    for (const { path, buffer } of screenshots) {
      await writeFile(new URL(path.slice(1), publicDirectory), buffer);
      console.log(`${path} (${buffer.length} bytes)`);
    }
  }
} finally {
  await browser.close();
}
