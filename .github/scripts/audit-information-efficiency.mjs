#!/usr/bin/env node
/**
 * Deterministic information-efficiency audit for ACCESSIBILITY.md.
 *
 * Measures canonical documentation, generated documentation, agent-facing
 * instructions, structured data, duplicate paragraph candidates, repeated
 * source URLs, and representative repair-catalogue retrieval payloads.
 *
 * It does not call an LLM, install a tokenizer, or claim exact token counts.
 * Word and UTF-8 byte counts are reported separately because token counts vary
 * by model and tokenizer.
 *
 * Usage:
 *   node .github/scripts/audit-information-efficiency.mjs [--out PATH] [--measured-on YYYY-MM-DD]
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..');
const CATALOGUE = path.join(REPO, 'examples', 'repair-catalogue');

const args = process.argv.slice(2);
const outIndex = args.indexOf('--out');
const OUT = outIndex === -1 ? path.join(REPO, 'docs', 'information-efficiency-audit.json') : path.resolve(args[outIndex + 1]);
const measuredIndex = args.indexOf('--measured-on');
const MEASURED_ON = measuredIndex === -1 ? new Date().toISOString().slice(0, 10) : args[measuredIndex + 1];

const EXCLUDED_DIRS = new Set([
  '.git',
  '_site',
  '.jekyll-cache',
  '.repair-research',
  '.bundle',
  'node_modules',
  'vendor',
  'screenshots',
  'coverage',
]);

const CANONICAL_EXCLUDES = [
  'examples/repair-catalogue/patterns/',
  'examples/playwright/node_modules/',
  'examples/fingerprints/node_modules/',
  'examples/schemas/node_modules/',
];

const GENERATED_DOC_PATHS = new Set([
  'examples/repair-catalogue/browse.md',
  'examples/repair-catalogue/patterns/index.md',
]);

const AGENT_FACING = new Set([
  'AGENTS.md',
  '.github/copilot-instructions.md',
  'examples/ACCESSIBILITY_PROMPT_STARTER.md',
]);

const AGENT_TASK_BRIEFS = new Set([
  'examples/repair-catalogue/AGENT_BRIEF.md',
]);

function walk(directory, files = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name)) continue;
      walk(path.join(directory, entry.name), files);
      continue;
    }
    if (!entry.isFile()) continue;
    files.push(path.join(directory, entry.name));
  }
  return files;
}

function relative(file) {
  return path.relative(REPO, file).split(path.sep).join('/');
}

function wordsOf(text) {
  return (text.match(/[A-Za-z0-9][A-Za-z0-9'’._/-]*/g) ?? []).length;
}

function isGeneratedDoc(rel) {
  return GENERATED_DOC_PATHS.has(rel) || rel.startsWith('examples/repair-catalogue/patterns/');
}

function normalizeParagraph(text) {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_>#|:-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function paragraphs(text) {
  return text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length >= 120 && !/^\|/.test(paragraph));
}

function hash(text) {
  return crypto.createHash('sha256').update(text).digest('hex').slice(0, 16);
}

function externalUrls(text) {
  return (text.match(/https?:\/\/[^\s)"'<>]+/g) ?? []).map((url) => url.replace(/[.,;]+$/, ''));
}

const files = walk(REPO);
const markdown = files.filter((file) => file.endsWith('.md'));
const structured = files.filter((file) => /\.(ya?ml|json)$/.test(file) && !/package-lock|Gemfile\.lock/.test(file));

const categories = {
  canonical_docs: [],
  generated_docs: [],
  agent_facing: [],
  agent_task_briefs: [],
  templates: [],
  structured: [],
};

for (const file of markdown) {
  const rel = relative(file);
  const text = fs.readFileSync(file, 'utf8');
  const record = { path: rel, bytes: Buffer.byteLength(text), words: wordsOf(text), lines: text.split('\n').length };
  if (isGeneratedDoc(rel)) categories.generated_docs.push(record);
  else if (rel === 'examples/ACCESSIBILITY-template.md') categories.templates.push(record);
  else if (AGENT_FACING.has(rel)) categories.agent_facing.push(record);
  else if (AGENT_TASK_BRIEFS.has(rel)) categories.agent_task_briefs.push(record);
  else if (!CANONICAL_EXCLUDES.some((prefix) => rel.startsWith(prefix))) categories.canonical_docs.push(record);
}

for (const file of structured) {
  const rel = relative(file);
  if (rel.startsWith('examples/playwright/') || rel.startsWith('examples/fingerprints/node_modules/') || rel.startsWith('examples/schemas/node_modules/')) continue;
  const text = fs.readFileSync(file, 'utf8');
  categories.structured.push({ path: rel, bytes: Buffer.byteLength(text), words: wordsOf(text) });
}

function totals(records) {
  return {
    files: records.length,
    bytes: records.reduce((sum, record) => sum + record.bytes, 0),
    words: records.reduce((sum, record) => sum + record.words, 0),
  };
}

// Duplicate paragraph candidates in canonical documentation only. Generated
// documentation is expected to share content with its source and is excluded.
const paragraphIndex = new Map();
for (const file of markdown) {
  const rel = relative(file);
  if (isGeneratedDoc(rel)) continue;
  if (CANONICAL_EXCLUDES.some((prefix) => rel.startsWith(prefix))) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const paragraph of paragraphs(text)) {
    const normalized = normalizeParagraph(paragraph);
    if (normalized.length < 120) continue;
    const key = hash(normalized);
    if (!paragraphIndex.has(key)) paragraphIndex.set(key, { hash: key, count: 0, files: new Set(), excerpt: paragraph.replace(/\s+/g, ' ').slice(0, 220) });
    const entry = paragraphIndex.get(key);
    entry.count += 1;
    entry.files.add(rel);
  }
}
const duplicates = [...paragraphIndex.values()]
  .filter((entry) => entry.files.size > 1)
  .map((entry) => ({ ...entry, files: [...entry.files].sort() }))
  .sort((a, b) => b.files.length - a.files.length || b.excerpt.length - a.excerpt.length)
  .slice(0, 25);

const urlIndex = new Map();
for (const file of markdown) {
  const rel = relative(file);
  if (isGeneratedDoc(rel)) continue;
  if (CANONICAL_EXCLUDES.some((prefix) => rel.startsWith(prefix))) continue;
  for (const url of externalUrls(fs.readFileSync(file, 'utf8'))) {
    if (!urlIndex.has(url)) urlIndex.set(url, new Set());
    urlIndex.get(url).add(rel);
  }
}
const repeatedUrls = [...urlIndex.entries()]
  .map(([url, files]) => ({ url, files: [...files].sort(), count: files.size }))
  .filter((entry) => entry.count > 2)
  .sort((a, b) => b.count - a.count || a.url.localeCompare(b.url))
  .slice(0, 30);

// Catalogue source duplication: same URL repeated across pattern records.
let catalogueSources = {
  total: 0,
  external_records: 0,
  project_internal_records: 0,
  unique_external_urls: 0,
  repeated_external_records: 0,
  duplicate_urls: [],
};
const catalogueFile = path.join(CATALOGUE, 'generated', 'repair-patterns', 'catalogue.json');
if (fs.existsSync(catalogueFile)) {
  const catalogue = JSON.parse(fs.readFileSync(catalogueFile, 'utf8'));
  const byUrl = new Map();
  for (const pattern of catalogue.patterns) {
    for (const source of pattern.sources) {
      catalogueSources.total += 1;
      if (!source.url) {
        catalogueSources.project_internal_records += 1;
        continue;
      }
      catalogueSources.external_records += 1;
      if (!byUrl.has(source.url)) byUrl.set(source.url, []);
      byUrl.get(source.url).push(`${pattern.id}:${source.id}`);
    }
  }
  catalogueSources.unique_external_urls = byUrl.size;
  catalogueSources.repeated_external_records = catalogueSources.external_records - byUrl.size;
  catalogueSources.duplicate_urls = [...byUrl.entries()]
    .filter(([, records]) => records.length > 1)
    .map(([url, records]) => ({ url, records: records.sort(), count: records.length }))
    .sort((a, b) => b.count - a.count || a.url.localeCompare(b.url))
    .slice(0, 20);
}

const TASKS = [
  ['unnamed-drupal-dialog', { component: 'dialog', ruleId: 'aria-dialog-name', engine: 'axe-core', context: { schema_version: '1.0', platform: 'web', completeness: 'partial', frameworks: [{ name: 'drupal', version: '11', version_status: 'declared' }] } }],
  ['react-form-validation', { component: 'form', wcag: '3.3.1', context: { schema_version: '1.0', platform: 'web', completeness: 'partial', frameworks: [{ name: 'react', version: '19', version_status: 'declared' }] } }],
  ['focus-appearance-aaa', { component: 'focus-indicator', aaa: true }],
  ['uswds-navigation', { component: 'navigation', designSystem: 'uswds', context: { schema_version: '1.0', platform: 'web', completeness: 'partial', design_systems: [{ name: 'uswds', version: '3', version_status: 'declared' }] } }],
  ['guidepup-status-message', { component: 'status-message' }],
  ['contrast-light-dark', { component: 'color-contrast' }],
  ['upstream-component-defect', { component: 'dialog', context: { schema_version: '1.0', platform: 'web', completeness: 'complete', frameworks: [{ name: 'drupal', version: '11', version_status: 'declared' }] } }],
  ['interpret-axe-finding', { ruleId: 'aria-dialog-name', engine: 'axe-core' }],
  ['native-html-component', { component: 'button' }],
  ['untested-requirements', { component: 'dialog', aaa: true }],
];

let retrieval = [];
try {
  const { findRepairPatterns } = await import(path.join(CATALOGUE, 'lib', 'retrieve.mjs'));
  const catalogue = JSON.parse(fs.readFileSync(catalogueFile, 'utf8'));
  retrieval = TASKS.map(([task, query]) => {
    const full = findRepairPatterns(catalogue, { ...query, profile: 'full' });
    const repair = findRepairPatterns(catalogue, { ...query, profile: 'repair' });
    const summary = findRepairPatterns(catalogue, { ...query, profile: 'summary' });
    return {
      task,
      patterns: full.length,
      options: full.reduce((sum, pattern) => sum + pattern.repair_options.length, 0),
      bytes: Buffer.byteLength(JSON.stringify(full)),
      full_bytes: Buffer.byteLength(JSON.stringify(full)),
      repair_bytes: Buffer.byteLength(JSON.stringify(repair)),
      summary_bytes: Buffer.byteLength(JSON.stringify(summary)),
    };
  });
} catch (error) {
  retrieval = [{ error: error.message }];
}

const result = {
  measured_on: MEASURED_ON,
  scope: {
    excludes: [...EXCLUDED_DIRS],
    note: 'Vendored dependencies, lockfiles, the built site, and third-party content are excluded. Generated catalogue documentation is reported separately from canonical source content.',
  },
  totals: {
    markdown_files: markdown.length,
    structured_files: categories.structured.length,
    canonical_docs: totals(categories.canonical_docs),
    generated_docs: totals(categories.generated_docs),
    agent_facing: totals(categories.agent_facing),
    agent_task_briefs: totals(categories.agent_task_briefs),
    templates: totals(categories.templates),
    structured: totals(categories.structured),
  },
  largest_canonical_docs: [...categories.canonical_docs].sort((a, b) => b.bytes - a.bytes).slice(0, 15),
  agent_facing_files: categories.agent_facing.sort((a, b) => b.bytes - a.bytes),
  agent_task_briefs: categories.agent_task_briefs.sort((a, b) => b.bytes - a.bytes),
  duplicate_paragraph_candidates: duplicates,
  repeated_source_urls: repeatedUrls,
  catalogue_sources: catalogueSources,
  representative_retrieval: retrieval,
  limitations: [
    'Token counts were not measured. Word and UTF-8 byte counts are reported separately; token counts vary by model and tokenizer.',
    'Duplicate paragraph detection is lexical after normalization. It does not detect paraphrased duplication or intentional repetition in different contexts.',
    'Retrieval payloads measure serialized JSON for the reference implementation. They are not model context sizes and do not include the prompt or tool schema.',
    'The audit does not evaluate correctness, accessibility, or source accuracy.',
  ],
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify(result, null, 2)}\n`);

console.log(`Measured on ${MEASURED_ON}`);
console.log(`Canonical docs: ${result.totals.canonical_docs.files} files, ${result.totals.canonical_docs.bytes} bytes, ${result.totals.canonical_docs.words} words`);
console.log(`Generated docs: ${result.totals.generated_docs.files} files, ${result.totals.generated_docs.bytes} bytes`);
console.log(`Agent-facing (default): ${result.totals.agent_facing.files} files, ${result.totals.agent_facing.bytes} bytes, ${result.totals.agent_facing.words} words`);
console.log(`Agent task briefs (optional): ${result.totals.agent_task_briefs.files} files, ${result.totals.agent_task_briefs.bytes} bytes`);
console.log(`Structured: ${result.totals.structured.files} files, ${result.totals.structured.bytes} bytes`);
console.log(`Duplicate paragraph candidates: ${duplicates.length}`);
console.log(`Catalogue source records: ${catalogueSources.total} (${catalogueSources.external_records} external, ${catalogueSources.unique_external_urls} unique URLs, ${catalogueSources.repeated_external_records} repeated; ${catalogueSources.project_internal_records} project-internal)`);
console.log(`Retrieval tasks: ${retrieval.length}`);
if (retrieval[0] && !retrieval[0].error) {
  const fullBytes = retrieval.map((task) => task.full_bytes).sort((a, b) => a - b);
  const repairBytes = retrieval.map((task) => task.repair_bytes).sort((a, b) => a - b);
  const summaryBytes = retrieval.map((task) => task.summary_bytes).sort((a, b) => a - b);
  const median = (values) => values[Math.floor(values.length / 2)];
  console.log(`Retrieval payload bytes (full): median ${median(fullBytes)}, max ${Math.max(...fullBytes)}`);
  console.log(`Retrieval payload bytes (repair): median ${median(repairBytes)}, max ${Math.max(...repairBytes)}`);
  console.log(`Retrieval payload bytes (summary): median ${median(summaryBytes)}, max ${Math.max(...summaryBytes)}`);
}
console.log(`Wrote ${relative(OUT)}`);
