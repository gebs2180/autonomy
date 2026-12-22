/* global window */
/**
 * Opens the film's stage in a headless browser. The page is served from memory under a made-up address, so there is
 * no web server, no port and no network. `open()` gives a page whose picture is set by `window.seek(seconds)`.
 */
import { readFileSync } from "node:fs";
import { extname } from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "playwright";

import { ADDRESS } from "./script.mjs";

const ORIGIN = "http://stage.local/";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
/** Draws with the graphics card on Windows; elsewhere the browser picks, down to its slower software renderer. */
const GPU = process.platform === "win32" ? ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] : [];

export async function openStage() {
  const browser = await chromium.launch({ args: GPU });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  await context.route(`${ORIGIN}**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = pathname.startsWith("/node_modules/") ? `.${pathname}` : `./stage${pathname}`;
    const body = readFileSync(fileURLToPath(new URL(file, import.meta.url)));
    return route.fulfill({ body, contentType: TYPES[extname(pathname)] ?? "application/octet-stream" });
  });
  return {
    close: () => browser.close(),
    async open(scenes, options = {}) {
      const page = await context.newPage();
      page.on("pageerror", (error) => console.error(error));
      page.on("console", (message) => {
        if (message.type() === "error") console.error(message.text());
      });
      await page.goto(`${ORIGIN}index.html`);
      await page.waitForFunction(() => window.start);
      await page.evaluate((data) => window.start(data), { scenes, address: ADDRESS, ...options });
      return page;
    },
  };
}
