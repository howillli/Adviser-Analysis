import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { startStaticServer } from './static-server.mjs';

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 4173);
const pagePath = process.env.PAGE || 'index.html';
const outputPath = resolve(process.env.OUTPUT || 'artifacts/problem-analysis-playground.png');
const viewport = {
  width: Number(process.env.VIEWPORT_WIDTH || 1440),
  height: Number(process.env.VIEWPORT_HEIGHT || 2200)
};

let playwright;
try {
  playwright = await import('playwright');
} catch (error) {
  console.error('Playwright is not installed. Run `npm install` and then `npx playwright install chromium` before taking screenshots.');
  process.exit(1);
}

const server = await startStaticServer({ host, port, rootDir: process.cwd() });
const url = `http://${server.host}:${server.port}/${pagePath.replace(/^\//, '')}`;

try {
  await mkdir(dirname(outputPath), { recursive: true });
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage({ viewport });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: outputPath, fullPage: true });
  await browser.close();
  console.log(`Saved screenshot to ${outputPath}`);
} finally {
  await server.close();
}
