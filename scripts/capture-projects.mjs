import { mkdir, writeFile } from "node:fs/promises";
import { chromium, devices } from "playwright";
import sharp from "sharp";
import { captureViewports, featuredProjects, projectImagePath } from "../src/app/lib/projects.mjs";

const publicDirectory = new URL("../public/", import.meta.url);
const variants = Object.keys(captureViewports);

async function dismissOverlays(page) {
  const dismiss = page.locator([
    "#shopify-pc__banner__btn-decline",
    "#taCloseBtnFrame",
    "#onetrust-reject-all-handler",
    ".Avada-CookiesBar__RejectButton",
    ".Avada-CookiesBar__Button--decline",
    ".klaviyo-close-form",
    "button[aria-label='Close dialog']",
  ].join(",")).or(page.getByRole("button", {
    name: /^(reject all( cookies)?|decline( all)?|only (essential|necessary)( cookies)?|alle ablehnen|nur notwendige( cookies)?|nur essenzielle( cookies)?|continue without accepting)$/i,
  }));
  const controls = await dismiss.filter({ visible: true }).all();
  for (const button of controls) {
    await button.click({ timeout: 1_200 }).catch(() => {});
  }
}

async function settle(page) {
  await page.evaluate(async () => {
    const visible = [...document.images].filter((image) => {
      const box = image.getBoundingClientRect();
      return box.width && box.height && box.bottom > 0 && box.top < innerHeight;
    });
    await Promise.race([
      Promise.allSettled([document.fonts.ready, ...visible.map((image) => image.decode())]),
      new Promise((resolve) => setTimeout(resolve, 3800)),
    ]);
  });
}

async function save(project, variant, bytes, width, quality) {
  const path = projectImagePath(project, variant);
  const image = await sharp(bytes).resize({ width, withoutEnlargement: true }).webp({ quality, effort: 5 }).toBuffer();
  await writeFile(new URL(path.slice(1), publicDirectory), image);
  console.log(`${path} (${Math.round(image.length / 1024)} KB)`);
}

async function capture(browser, project, variant) {
  const viewport = captureViewports[variant];
  const context = await browser.newContext({
    ...(variant === "mobile" ? devices["Pixel 7"] : {}),
    viewport,
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
    serviceWorkers: "block",
  });

  try {
    const page = await context.newPage();
    const session = await context.newCDPSession(page);
    await session.send("Network.enable");
    await session.send("Network.setBlockedURLs", { urls: [
      "*/cdn/shopifycloud/checkout-web/*",
      "*/.well-known/shopify/monorail/*",
      "https://www.google-analytics.com/*",
      "https://www.googletagmanager.com/*",
      "https://connect.facebook.net/*",
    ] });
    const response = await page.goto(project.url, { waitUntil: "commit", timeout: 45_000 });
    if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? "unavailable"} at ${page.url()}`);
    await page.locator("body").waitFor({ state: "attached", timeout: 25_000 });
    await page.waitForFunction(() => {
      if ((document.body?.innerText.length ?? 0) < 150) return false;
      return [...document.images].some((image) => {
        const box = image.getBoundingClientRect();
        return image.complete && image.naturalWidth > 100 && box.width > 100
          && box.height > 85 && box.top < innerHeight && box.bottom > 0;
      });
    }, undefined, { timeout: 40_000 });
    const title = await page.title();
    if (/just a moment|access denied|verify .* human|attention required|password protected/i.test(title)
      || /\/(login|sign-in|password|captcha|challenge)(\/|$)/i.test(new URL(page.url()).pathname)
      || await page.locator("#challenge-form:visible, #challenge-running:visible").count()) {
      throw new Error(`Public page unavailable at ${page.url()} (${title})`);
    }
    await settle(page);
    await dismissOverlays(page);

    const limit = await page.evaluate(() => Math.min(document.documentElement.scrollHeight, innerHeight * 8));
    for (let top = viewport.height * 0.75; top < limit; top += viewport.height * 0.75) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), top);
      await page.waitForTimeout(165);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await dismissOverlays(page);
    await settle(page);
    await page.waitForTimeout(400);
    await dismissOverlays(page);

    // Keep the browser's scrollbar gutter out of the saved storefront.
    await page.addStyleTag({ content: "html { scrollbar-width: none !important; }" });
    await settle(page);
    const bytes = await page.screenshot({ animations: "disabled", timeout: 20_000 });
    if (bytes.length < 22_000) throw new Error("Capture looks blank or incomplete.");
    await save(project, variant, bytes, variant === "desktop" ? 2160 : 780, 83);

    // The flagship and the dedicated landing page benefit from a longer preview.
    if (variant === "desktop" && ["zellm", "tudae"].includes(project.id) && limit < viewport.height * 8) {
      const full = await page.screenshot({ fullPage: true, animations: "disabled", timeout: 25_000 });
      await save(project, "full", full, 1440, 75);
    }
  } finally {
    await context.close();
  }
}

const requested = process.argv.slice(2);
const selected = requested.length ? featuredProjects.filter(({ id }) => requested.includes(id)) : featuredProjects;
if (!selected.length) throw new Error("Supply a featured project slug.");

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL ?? "chrome", args: ["--disable-quic"] });
try {
  await Promise.all(selected.map(async (project) => {
    await mkdir(new URL(`projects/${project.id}/`, publicDirectory), { recursive: true });
    for (const variant of variants) {
      try {
        await capture(browser, project, variant);
      } catch (error) {
        console.error(`${project.title} (${variant}): ${error.message}`);
        process.exitCode = 1;
      }
    }
  }));
} finally {
  await browser.close();
}
