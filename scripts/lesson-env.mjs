#!/usr/bin/env node
/* Checks the tools the aula-interativa skill needs to generate lessons
   (Node.js, Playwright, Sharp and a browser). See HOW-TO-STUDY.md.

   npm run check:lessons              full check: opens the browser and takes a screenshot
   node scripts/lesson-env.mjs --hook quick check for the Claude Code SessionStart hook;
                                      silent when everything is ready, never installs anything */
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(join(ROOT, 'package.json'));
const hook = process.argv.includes('--hook');
const problems = [];
const fixes = [];

const major = Number(process.versions.node.split('.')[0]);
if (major < 18) {
  problems.push(`Node.js ${process.version} is too old; 18 or newer is needed.`);
  fixes.push('install Node.js 18 or newer (https://nodejs.org)');
}

const load = name => { try { return require(name); } catch { return null; } };
const playwright = load('playwright');
const sharp = load('sharp');
const missing = [!playwright && 'playwright', !sharp && 'sharp'].filter(Boolean);
if (missing.length) {
  problems.push(`missing npm packages: ${missing.join(', ')}.`);
  fixes.push('run `npm install` in the repository root');
}

// Installed Google Chrome (used with --channel chrome) or Playwright's own Chromium.
const env = process.env;
const chromePaths = {
  win32: [env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA]
    .filter(Boolean).map(base => join(base, 'Google', 'Chrome', 'Application', 'chrome.exe')),
  darwin: ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'],
  linux: ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/opt/google/chrome/chrome'],
}[process.platform] || [];
const chrome = chromePaths.find(p => existsSync(p));
let bundled = null;
if (playwright) {
  try { const p = playwright.chromium.executablePath(); if (p && existsSync(p)) bundled = p; } catch { /* not installed */ }
}
if (playwright && !chrome && !bundled) {
  problems.push('no browser for the screen captures (Google Chrome or Playwright Chromium).');
  fixes.push('install Google Chrome, or run `npx playwright install chromium`');
}

if (hook) {
  if (problems.length) {
    const text = `Interactive lessons (aula-interativa): the tools are not ready: ${problems.join(' ')} `
      + `To fix: ${fixes.join('; ')}; then run \`npm run check:lessons\`. See HOW-TO-STUDY.md.`;
    console.log(JSON.stringify({
      systemMessage: text,
      hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text },
    }));
  }
  process.exit(0);
}

const report = ok => console.log([
  `Node.js     ${process.version}`,
  `Playwright  ${playwright ? 'ok' : 'missing'}`,
  `Sharp       ${sharp ? `ok (libvips ${sharp.versions?.vips ?? '?'})` : 'missing'}`,
  `Browser     ${chrome ? `Google Chrome (${chrome})` : bundled ? `Playwright Chromium (${bundled})` : 'not found'}`,
  '',
  ok ? 'Ready to generate lessons.' : 'Not ready.',
].join('\n'));

if (problems.length) {
  report(false);
  console.error(`\nProblems:\n${problems.map(p => `- ${p}`).join('\n')}\nTo fix:\n${fixes.map(f => `- ${f}`).join('\n')}`);
  process.exit(1);
}

// Launch the browser the skill will use and take a screenshot, as the skill's check_env does.
let browser;
try {
  browser = await playwright.chromium.launch(chrome ? { channel: 'chrome' } : {});
  const page = await browser.newPage();
  await page.setContent('<p>Browser ready</p>');
  await page.screenshot();
  report(true);
  console.log(chrome
    ? 'The skill will run its scripts with `--channel chrome`.'
    : 'No Google Chrome found: the skill will use Playwright Chromium (run its scripts without `--channel`).');
} catch (error) {
  report(false);
  console.error(`\nThe browser did not start: ${error.message.split('\n')[0]}`);
  console.error('Try `npx playwright install chromium`, or reinstall Google Chrome.');
  process.exitCode = 1;
} finally {
  await browser?.close();
}
