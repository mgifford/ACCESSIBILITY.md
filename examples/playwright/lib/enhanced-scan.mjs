import { writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';

/**
 * Runs axe-core baseline and enhanced (Level AAA) rule scans against a small
 * set of rendered pages and writes a structured enhanced-results.json.
 *
 * This is a report-only check. It does not fail on findings, and it does not
 * establish WCAG AA or AAA conformance. A separate baseline gate is still
 * required. See examples/BEYOND_AA_BEST_PRACTICES.md.
 *
 * Usage:
 *   SITE_BASE_URL=http://127.0.0.1:4000/ACCESSIBILITY.md node lib/enhanced-scan.mjs
 *
 * PAGE_PATHS can be overridden with a comma-separated list.
 */

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');

const baseUrl = (process.env.SITE_BASE_URL ?? 'http://127.0.0.1:4000/ACCESSIBILITY.md').replace(/\/$/, '');
const pagePaths = (process.env.PAGE_PATHS ?? '/,/examples/BEYOND_AA_BEST_PRACTICES.html,/examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.html,/examples/KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.html,/docs/DEFINITION_OF_DONE.html,/search.html')
  .split(',')
  .map((path) => path.trim())
  .filter(Boolean);

// Include wcag21a: WCAG 2.1 Level A criteria are not covered by wcag2a.
const baselineTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// These three Level AAA rules are disabled by default in axe-core 4.11.
const enhancedRules = [
  'color-contrast-enhanced',
  'identical-links-same-purpose',
  'meta-refresh-no-exceptions',
];

function summariseRun(run) {
  return {
    violations: run.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.length,
      targets: violation.nodes.slice(0, 5).map((node) => node.target.join(' ')),
    })),
    incomplete: run.incomplete.map((item) => ({
      id: item.id,
      impact: item.impact,
      help: item.help,
      nodes: item.nodes.length,
      targets: item.nodes.slice(0, 5).map((node) => node.target.join(' ')),
    })),
  };
}

async function scanPage(browser, path) {
  const url = `${baseUrl}${path}`;
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    const response = await page.goto(url, { waitUntil: 'load' });
    if (!response || !response.ok()) {
      throw new Error(`HTTP ${response ? response.status() : 'no response'} for ${url}`);
    }

    await page.addScriptTag({ path: axePath });

    const { axeVersion, baseline, enhanced } = await page.evaluate(
      async ({ baselineTags, enhancedRules }) => {
        const baseline = await window.axe.run(document, {
          runOnly: { type: 'tag', values: baselineTags },
        });
        const enhanced = await window.axe.run(document, {
          runOnly: { type: 'rule', values: enhancedRules },
        });
        return { axeVersion: window.axe.version, baseline, enhanced };
      },
      { baselineTags, enhancedRules },
    );

    return { path, url, axeVersion, baseline: summariseRun(baseline), enhanced: summariseRun(enhanced) };
  } finally {
    await page.close();
  }
}

async function main() {
  const browser = await chromium.launch();
  const results = {
    generatedAt: new Date().toISOString(),
    baseUrl,
    baselineTags,
    enhancedRules,
    pages: [],
    errors: [],
    notes: [
      'Report-only enhanced scan. Findings do not fail the check.',
      'A clean result is not WCAG AA or AAA conformance.',
      'Enhanced rules do not fully evaluate the criteria they map to; incomplete results need review.',
    ],
  };

  try {
    for (const path of pagePaths) {
      try {
        const result = await scanPage(browser, path);
        results.pages.push(result);
      } catch (error) {
        results.errors.push({ path, message: error.message });
      }
    }
  } finally {
    await browser.close();
  }

  const summary = {
    pagesRequested: pagePaths.length,
    pagesScanned: results.pages.length,
    scanErrors: results.errors.length,
    baselineViolations: results.pages.reduce((total, page) => total + page.baseline.violations.reduce((sum, item) => sum + item.nodes, 0), 0),
    enhancedViolations: results.pages.reduce((total, page) => total + page.enhanced.violations.reduce((sum, item) => sum + item.nodes, 0), 0),
    baselineIncomplete: results.pages.reduce((total, page) => total + page.baseline.incomplete.reduce((sum, item) => sum + item.nodes, 0), 0),
    enhancedIncomplete: results.pages.reduce((total, page) => total + page.enhanced.incomplete.reduce((sum, item) => sum + item.nodes, 0), 0),
  };
  results.summary = summary;

  const outputPath = new URL('../enhanced-results.json', import.meta.url).pathname;
  await writeFile(outputPath, `${JSON.stringify(results, null, 2)}\n`, 'utf8');

  console.log('## Enhanced accessibility scan (report only)');
  console.log('');
  console.log(`- axe-core: ${results.pages[0]?.axeVersion ?? 'unknown'}`);
  console.log(`- Pages scanned: ${summary.pagesScanned} of ${summary.pagesRequested}`);
  console.log(`- Scan errors: ${summary.scanErrors}`);
  console.log(`- Baseline violation nodes: ${summary.baselineViolations}`);
  console.log(`- Enhanced violation nodes: ${summary.enhancedViolations}`);
  console.log(`- Baseline incomplete nodes: ${summary.baselineIncomplete}`);
  console.log(`- Enhanced incomplete nodes: ${summary.enhancedIncomplete}`);
  console.log('');
  console.log('Findings do not fail this check. A clean result is not conformance.');

  for (const page of results.pages) {
    const enhancedViolations = page.enhanced.violations.map((item) => `${item.id} (${item.nodes})`).join(', ') || 'none';
    const enhancedIncomplete = page.enhanced.incomplete.map((item) => `${item.id} (${item.nodes})`).join(', ') || 'none';
    console.log(`- ${page.path}: enhanced violations ${enhancedViolations}; enhanced incomplete ${enhancedIncomplete}`);
  }

  if (results.errors.length > 0) {
    console.error('Scan errors:');
    for (const error of results.errors) {
      console.error(`- ${error.path}: ${error.message}`);
    }
    process.exitCode = 1;
  }
}

await main();
