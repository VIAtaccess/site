import { chromium, devices } from 'playwright';
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const require = createRequire(import.meta.url);
const axeSource = require('axe-core').source;
const URL = process.env.AUDIT_URL || 'http://127.0.0.1:4173/';

async function runAxe(page, label) {
  await page.addScriptTag({ content: axeSource });
  const results = await page.evaluate(async () => {
    return await axe.run(document, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
    });
  });
  const contrast = results.violations.filter((v) => v.id === 'color-contrast');
  const contrastNodes = contrast.reduce((n, v) => n + v.nodes.length, 0);
  return {
    label,
    violations: results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.length,
      help: v.help,
    })),
    contrastNodes,
    totalViolations: results.violations.length,
    totalNodes: results.violations.reduce((n, v) => n + v.nodes.length, 0),
  };
}

async function axeSuite() {
  const browser = await chromium.launch({ headless: true });
  const out = [];

  const desktop = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  await desktop.goto(URL, { waitUntil: 'networkidle' });
  out.push(await runAxe(desktop, 'desktop'));
  await desktop.close();

  const mobile = await browser.newPage({ ...devices['iPhone 12'] });
  await mobile.goto(URL, { waitUntil: 'networkidle' });
  out.push(await runAxe(mobile, 'mobile'));
  await mobile.close();

  await browser.close();
  return out;
}

async function runLh(formFactor) {
  const chrome = await chromeLauncher.launch({
    chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'],
  });
  try {
    const options = {
      port: chrome.port,
      output: 'json',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      formFactor,
      screenEmulation:
        formFactor === 'mobile'
          ? undefined
          : { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false },
      throttlingMethod: 'simulate',
    };
    const runner = await lighthouse(URL, options);
    const cats = runner.lhr.categories;
    const audits = runner.lhr.audits;
    return {
      formFactor,
      performance: Math.round(cats.performance.score * 100),
      accessibility: Math.round(cats.accessibility.score * 100),
      bestPractices: Math.round(cats['best-practices'].score * 100),
      seo: Math.round(cats.seo.score * 100),
      lcp: audits['largest-contentful-paint']?.displayValue,
      lcpMs: audits['largest-contentful-paint']?.numericValue,
      cls: audits['cumulative-layout-shift']?.displayValue,
      tbt: audits['total-blocking-time']?.displayValue,
    };
  } finally {
    await chrome.kill();
  }
}

const axe = await axeSuite();
const lhMobile = await runLh('mobile');
const lhDesktop = await runLh('desktop');

const report = {
  url: URL,
  before: {
    note: 'Site no ar (SPA escura) — métricas informadas pelo pedido',
    axeContrastNodes: 34,
    lighthouseMobilePerf: 61,
    lcp: '9.9s',
  },
  after: { axe, lighthouse: { mobile: lhMobile, desktop: lhDesktop } },
};

mkdirSync('/opt/cursor/artifacts', { recursive: true });
writeFileSync('/opt/cursor/artifacts/taccess-audit.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
