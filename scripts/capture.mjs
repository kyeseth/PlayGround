// FRENZY evidence capture: render the exact CAPTURE_URL and save desktop/mobile PNGs.
// Exit 75 means a transient navigation/browser-infrastructure failure; exit 1 means
// a script or rendering defect. The capture browser is always closed before exit.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';

const EXIT_DEFECT = 1;
const EXIT_TRANSIENT = 75;
const VIEWS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
];
const TIMEOUTS = { launch: 30000, navigation: 45000, readiness: 20000, start: 10000, screenshot: 30000 };
const startTime = performance.now();

class CaptureFailure extends Error {
  constructor(message, exitCode, options) {
    super(message, options);
    this.name = 'CaptureFailure';
    this.exitCode = exitCode;
  }
}

const defect = (message, options) => new CaptureFailure(message, EXIT_DEFECT, options);
const transient = (error, context) => {
  if (error instanceof CaptureFailure) return error;
  const detail = error && error.message ? error.message : String(error);
  return new CaptureFailure(context ? `${context}: ${detail}` : detail, EXIT_TRANSIENT, { cause: error });
};
const log = (message) => console.log(`[capture +${((performance.now() - startTime) / 1000).toFixed(2)}s] ${message}`);

async function step(label, fn) {
  const started = performance.now();
  try {
    return await fn();
  } finally {
    log(`${label} (${((performance.now() - started) / 1000).toFixed(2)}s)`);
  }
}

function requirePlaywright() {
  const runtime = join(process.env.HOME || '', '.local/share/omgithub-playwright');
  try {
    const require = createRequire(join(runtime, 'package.json'));
    const { chromium } = require('playwright');
    if (!chromium) throw new Error('playwright did not export chromium');
    return chromium;
  } catch (error) {
    throw defect(`Playwright runtime is unavailable at ${runtime}: ${error.message}`, { cause: error });
  }
}

function validateOptions() {
  const url = process.env.CAPTURE_URL;
  const output = process.env.CAPTURE_DIR;
  if (!url || !output) throw defect('CAPTURE_URL and CAPTURE_DIR are required.');
  let parsed;
  try {
    parsed = new URL(url);
  } catch (error) {
    throw defect(`CAPTURE_URL is not a valid URL: ${url}`, { cause: error });
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw defect(`CAPTURE_URL must use http or https: ${url}`);
  }
  const captureDir = resolve(output);
  try {
    mkdirSync(captureDir, { recursive: true });
  } catch (error) {
    throw defect(`Could not create CAPTURE_DIR ${captureDir}: ${error.message}`, { cause: error });
  }
  return { url, captureDir };
}

function validatePng(buffer, width, height, label) {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!Buffer.isBuffer(buffer) || buffer.length < 1024 || !buffer.subarray(0, 8).equals(signature)) {
    throw defect(`${label}: screenshot is not a valid PNG`);
  }
  const actualWidth = buffer.readUInt32BE(16);
  const actualHeight = buffer.readUInt32BE(20);
  if (actualWidth !== width || actualHeight !== height) {
    throw defect(`${label}: screenshot is ${actualWidth}x${actualHeight}, expected ${width}x${height}`);
  }
}

async function captureView(browser, url, captureDir, view) {
  const { name, width, height, mobile } = view;
  let context;
  let page;
  const pageErrors = [];
  const consoleErrors = [];
  const httpFailures = [];

  try {
    context = await step(`${name}: create browser context (${width}x${height})`, () =>
      browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: 1,
        isMobile: mobile,
        hasTouch: mobile,
        locale: 'en-US',
        colorScheme: 'dark',
      }).catch((error) => { throw transient(error, `${name}: could not create browser context`); }),
    );

    page = await step(`${name}: open page`, () =>
      context.newPage().catch((error) => { throw transient(error, `${name}: could not open page`); }),
    );
    page.setDefaultTimeout(TIMEOUTS.readiness);
    page.setDefaultNavigationTimeout(TIMEOUTS.navigation);

    page.on('pageerror', (error) => pageErrors.push(error && error.message ? error.message : String(error)));
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('response', (response) => {
      if (response.status() < 400) return;
      try {
        if (new URL(response.url()).origin === new URL(url).origin) {
          httpFailures.push(`HTTP ${response.status()} ${response.url()}`);
        }
      } catch {
        // Ignore malformed URLs from optional third-party responses.
      }
    });

    let response;
    await step(`${name}: navigate ${url}`, async () => {
      try {
        response = await page.goto(url, { waitUntil: 'load', timeout: TIMEOUTS.navigation });
      } catch (error) {
        throw transient(error, `${name}: navigation to ${url} failed`);
      }
    });
    if (!response) throw transient(new Error('navigation returned no response'), `${name}: loading ${url}`);
    const status = response.status();
    if (status < 200 || status >= 300) {
      const retryable = [408, 425, 429, 500, 502, 503, 504].includes(status);
      throw new CaptureFailure(
        `${name}: HTTP ${status} loading ${url}`,
        retryable ? EXIT_TRANSIENT : EXIT_DEFECT,
      );
    }

    await step(`${name}: wait for document and fonts`, async () => {
      try {
        await page.waitForFunction(
          () => document.readyState === 'complete' && !!document.fonts && document.fonts.status === 'loaded',
          null,
          { timeout: TIMEOUTS.readiness },
        );
      } catch (error) {
        if (!browser.isConnected()) throw transient(error, `${name}: browser disconnected while loading`);
        throw defect(`${name}: page did not finish loading content`, { cause: error });
      }
    });

    await step(`${name}: wait for rendered start screen`, async () => {
      try {
        await page.waitForFunction(() => {
          const start = document.getElementById('start-screen');
          const button = document.getElementById('btn-start');
          const canvas = document.getElementById('game');
          if (!start || !button || !canvas) return false;
          const style = getComputedStyle(start);
          const rect = button.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' &&
            rect.width > 0 && rect.height > 0 && canvas.width > 0 && canvas.height > 0;
        }, null, { timeout: TIMEOUTS.readiness });
      } catch (error) {
        if (!browser.isConnected()) throw transient(error, `${name}: browser disconnected while waiting for app`);
        const fatal = await page.evaluate(() => {
          const node = document.getElementById('fatal');
          return node && !node.classList.contains('is-hidden') ? node.textContent.trim() : '';
        }).catch(() => '');
        throw defect(`${name}: start screen did not render${fatal ? ` (fatal: ${fatal})` : ''}`, { cause: error });
      }
    });

    await step(`${name}: settle entrance animation`, async () => {
      try {
        await page.evaluate(() => new Promise((resolveFrame) => {
          requestAnimationFrame(() => requestAnimationFrame(resolveFrame));
        }));
      } catch (error) {
        if (!browser.isConnected()) throw transient(error, `${name}: browser disconnected before capture`);
        throw defect(`${name}: could not render the start screen`, { cause: error });
      }
      // The menu fade-in is 0.55s; let it finish before clicking so the capture is stable.
      await page.waitForTimeout(650);
    });

    await step(`${name}: start gameplay`, async () => {
      let clicked = false;
      try {
        clicked = await page.evaluate(() => {
          const button = document.getElementById('btn-start');
          if (!button) return false;
          // Invoke the real click handler directly: animated buttons can be rejected by
          // Playwright's actionability "stable" check even while perfectly interactive.
          button.click();
          return true;
        });
      } catch (error) {
        if (!browser.isConnected()) throw transient(error, `${name}: browser disconnected before start`);
        throw defect(`${name}: could not trigger the start control`, { cause: error });
      }
      if (!clicked) throw defect(`${name}: start control #btn-start is missing`);
      try {
        await page.waitForFunction(() => {
          const start = document.getElementById('start-screen');
          const hud = document.getElementById('hud');
          const fatal = document.getElementById('fatal');
          return document.body.classList.contains('is-playing') &&
            !!start && start.classList.contains('is-hidden') &&
            !!hud && !hud.classList.contains('is-hidden') &&
            (!fatal || fatal.classList.contains('is-hidden'));
        }, null, { timeout: TIMEOUTS.start });
      } catch (error) {
        if (!browser.isConnected()) throw transient(error, `${name}: browser disconnected during start`);
        const state = await page.evaluate(() => {
          const fatal = document.getElementById('fatal');
          return {
            bodyClass: document.body.className,
            startHidden: document.getElementById('start-screen')?.classList.contains('is-hidden') ?? false,
            hudHidden: document.getElementById('hud')?.classList.contains('is-hidden') ?? true,
            fatal: fatal && !fatal.classList.contains('is-hidden') ? fatal.textContent.trim() : '',
          };
        }).catch(() => ({}));
        throw defect(`${name}: gameplay did not start: ${JSON.stringify(state)}`, { cause: error });
      }
    });

    await step(`${name}: let arena render`, async () => {
      // Wave 01 begins after the 1.15s pre-wave beat and the 2.7s announcement;
      // 4.6s leaves enemies and the combat HUD on screen without the banner covering them.
      await page.waitForTimeout(4600);
      let state;
      try {
        state = await page.evaluate(() => {
          const fatal = document.getElementById('fatal');
          const hud = document.getElementById('hud');
          const start = document.getElementById('start-screen');
          const canvas = document.getElementById('game');
          return {
            fatal: fatal && !fatal.classList.contains('is-hidden') ? fatal.textContent.trim() : '',
            playing: document.body.classList.contains('is-playing'),
            hudVisible: !!hud && !hud.classList.contains('is-hidden'),
            startHidden: !!start && start.classList.contains('is-hidden'),
            canvasWidth: canvas ? canvas.width : 0,
            canvasHeight: canvas ? canvas.height : 0,
          };
        });
      } catch (error) {
        if (!browser.isConnected()) throw transient(error, `${name}: browser disconnected while rendering`);
        throw defect(`${name}: could not inspect rendered gameplay`, { cause: error });
      }
      if (state.fatal) throw defect(`${name}: fatal overlay appeared: ${state.fatal}`);
      if (!state.playing || !state.hudVisible || !state.startHidden || state.canvasWidth <= 0 || state.canvasHeight <= 0) {
        throw defect(`${name}: gameplay failed to render: ${JSON.stringify(state)}`);
      }
    });

    await step(`${name}: capture final-${name}.png`, async () => {
      let screenshot;
      try {
        screenshot = await page.screenshot({ type: 'png', timeout: TIMEOUTS.screenshot });
      } catch (error) {
        if (error && (error.name === 'TimeoutError' || !browser.isConnected() ||
          /target (closed|disconnected)|browser has disconnected/i.test(String(error.message)))) {
          throw transient(error, `${name}: screenshot failed`);
        }
        throw defect(`${name}: screenshot failed: ${error.message}`, { cause: error });
      }
      validatePng(screenshot, width, height, name);
      const outputPath = join(captureDir, `final-${name}.png`);
      try {
        writeFileSync(outputPath, screenshot);
      } catch (error) {
        throw defect(`${name}: could not write ${outputPath}: ${error.message}`, { cause: error });
      }
      log(`${name}: wrote ${outputPath} (${screenshot.length} bytes, ${width}x${height})`);
    });

    const problems = [];
    if (pageErrors.length) problems.push(`page errors: ${pageErrors.join(' | ')}`);
    if (httpFailures.length) problems.push(`HTTP failures: ${httpFailures.join(' | ')}`);
    if (consoleErrors.length) problems.push(`console errors: ${consoleErrors.join(' | ')}`);
    if (problems.length) throw defect(`${name}: rendered page reported problems: ${problems.join('; ')}`);
  } finally {
    if (context) await context.close().catch((error) => log(`${name}: context close warning: ${error.message}`));
  }
}

async function main() {
  let browser;
  let exitCode = 0;
  try {
    const { url, captureDir } = validateOptions();
    const chromium = requirePlaywright();

    browser = await step('launch Chromium', () =>
      chromium.launch({
        headless: true,
        timeout: TIMEOUTS.launch,
        args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
      }).catch((error) => { throw transient(error, 'Chromium launch failed'); }),
    );

    for (const view of VIEWS) {
      if (!browser.isConnected()) throw transient(new Error('Chromium disconnected'), `${view.name}: browser unavailable`);
      await captureView(browser, url, captureDir, view);
    }
    log(`captured desktop and mobile successfully in ${((performance.now() - startTime) / 1000).toFixed(2)}s`);
  } catch (error) {
    const failure = error instanceof CaptureFailure
      ? error
      : new CaptureFailure(error && error.message ? error.message : String(error), EXIT_DEFECT, { cause: error });
    console.error(`[capture] ${failure.exitCode === EXIT_TRANSIENT ? 'TRANSIENT' : 'DEFECT'}: ${failure.message}`);
    exitCode = failure.exitCode;
  } finally {
    if (browser) {
      try {
        await browser.close();
        log('closed capture browser');
      } catch (error) {
        console.error(`[capture] failed to close capture browser: ${error.message}`);
        if (!exitCode) exitCode = EXIT_TRANSIENT;
      }
    }
  }
  process.exitCode = exitCode;
}

await main();
