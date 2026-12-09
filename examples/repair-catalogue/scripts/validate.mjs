#!/usr/bin/env node
/**
 * Validate the canonical repair-catalogue records and their generated output.
 *
 * Usage:
 *   node scripts/validate.mjs
 *   node scripts/validate.mjs --check-urls   # also fetch external source URLs
 *
 * A clean run does not establish WCAG conformance. It establishes that the
 * records match the schema and the repository's internal contracts.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import YAML from 'yaml';
import {
  ROOT,
  DATA_DIR,
  buildArtifacts,
  loadEngines,
  loadPatterns,
  loadWcag,
} from './build.mjs';

const require = createRequire(import.meta.url);
const REPO_ROOT = path.resolve(ROOT, '..', '..');
const errors = [];
const warnings = [];
const checked = {
  patterns: 0,
  options: 0,
  sources: 0,
  relationships: 0,
  generatedFiles: 0,
  urls: 0,
};

function fail(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function isDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

function assertNoFutureDate(value, where) {
  if (!value) return;
  if (!isDate(value)) {
    fail(`${where}: "${value}" is not a valid ISO date (YYYY-MM-DD).`);
    return;
  }
  if (value > todayIso()) fail(`${where}: verification date ${value} is in the future.`);
}

function loadTrustedSourceIds() {
  const file = path.join(REPO_ROOT, 'examples', 'TRUSTED_SOURCES.yaml');
  const doc = YAML.parse(fs.readFileSync(file, 'utf8'));
  return new Set((doc.sources ?? []).map((source) => source.id));
}

function axeRuleIds() {
  const axePath = path.join(REPO_ROOT, 'examples', 'playwright', 'node_modules', 'axe-core');
  if (!fs.existsSync(axePath)) {
    warn('axe-core is not installed at examples/playwright/node_modules/axe-core; axe rule identifiers were not checked.');
    return { ids: new Set(), version: 'not-installed' };
  }
  const axe = require(axePath);
  const version = require(path.join(axePath, 'package.json')).version;
  return { ids: new Set(axe.getRules().map((rule) => rule.ruleId)), version };
}

function collectLinks(markdown) {
  const links = [];
  const re = /\]\(([^)\s]+)\)/g;
  let match;
  while ((match = re.exec(markdown))) {
    const target = match[1];
    if (/^[a-z]+:/i.test(target) || target.startsWith('#')) continue;
    links.push(target.split('#')[0]);
  }
  return links;
}

function validateDocsLinks(artefacts) {
  for (const [relative, content] of artefacts) {
    if (!relative.endsWith('.md')) continue;
    const base = path.dirname(relative);
    for (const link of collectLinks(content)) {
      if (!link) continue;
      const resolved = path.normalize(path.join(base, link));
      if (resolved.startsWith('..')) continue; // repository-level link; checked separately by the Jekyll build
      if (resolved.endsWith('.md')) {
        const html = resolved.replace(/\.md$/, '.html');
        if (!artefacts.has(resolved) && !fs.existsSync(path.join(ROOT, resolved)) && !fs.existsSync(path.join(ROOT, html))) {
          fail(`${relative}: link target ${link} does not exist in the catalogue.`);
        }
        continue;
      }
      if (!fs.existsSync(path.join(ROOT, resolved))) {
        fail(`${relative}: link target ${link} does not exist on disk.`);
      }
    }
  }
}

function validatePattern(pattern, context) {
  const { wcagById, engineIds, trustedIds, axe } = context;
  checked.patterns += 1;
  const where = `pattern "${pattern.id}"`;

  if (!pattern.review || typeof pattern.review.status !== 'string') fail(`${where}: missing review status.`);
  if (pattern.review?.status !== 'proposed' && !pattern.review?.last_verified) {
    fail(`${where}: review status "${pattern.review?.status}" requires review.last_verified.`);
  }
  assertNoFutureDate(pattern.review?.last_verified, `${where}.review.last_verified`);

  const barrierIds = new Set();
  for (const barrier of pattern.barriers) {
    if (barrierIds.has(barrier.id)) fail(`${where}: duplicate barrier id "${barrier.id}".`);
    barrierIds.add(barrier.id);
    for (const id of barrier.wcag) {
      if (!wcagById.has(id)) fail(`${where}, barrier "${barrier.id}": unknown WCAG criterion "${id}".`);
    }
  }

  const requirementIds = new Set();
  for (const requirement of pattern.requirements.wcag) {
    if (requirementIds.has(requirement.id)) fail(`${where}: duplicate WCAG requirement "${requirement.id}".`);
    requirementIds.add(requirement.id);
    if (!wcagById.has(requirement.id)) fail(`${where}: unknown WCAG criterion "${requirement.id}".`);
  }
  for (const barrier of pattern.barriers) {
    for (const id of barrier.wcag) {
      if (!requirementIds.has(id)) {
        fail(`${where}, barrier "${barrier.id}": WCAG ${id} is not listed in requirements.wcag.`);
      }
    }
  }

  const techniqueIds = new Set((pattern.requirements.techniques ?? []).map((technique) => technique.id));
  const behavioralIds = new Set((pattern.detection.behavioral ?? []).map((check) => check.id));
  const optionIds = new Set();
  const sourceIds = new Set();

  for (const source of pattern.sources) {
    checked.sources += 1;
    if (sourceIds.has(source.id)) fail(`${where}: duplicate source id "${source.id}".`);
    sourceIds.add(source.id);
    if (source.source_type !== 'project-internal' && !source.url) {
      fail(`${where}, source "${source.id}": external sources require a URL.`);
    }
    if (source.url && !source.url.startsWith('https://')) {
      fail(`${where}, source "${source.id}": source URL must use HTTPS.`);
    }
    if (source.last_verified) assertNoFutureDate(source.last_verified, `${where}, source "${source.id}".last_verified`);
    if (source.trusted_source_id && !trustedIds.has(source.trusted_source_id)) {
      fail(`${where}, source "${source.id}": trusted_source_id "${source.trusted_source_id}" does not exist in examples/TRUSTED_SOURCES.yaml.`);
    }
    if (source.source_type === 'project-internal' && source.ai_scraping !== 'not-recorded') {
      warn(`${where}, source "${source.id}": project-internal sources should record ai_scraping as not-recorded.`);
    }
  }

  for (const option of pattern.repair_options) {
    checked.options += 1;
    if (optionIds.has(option.id)) fail(`${where}: duplicate repair-option id "${option.id}".`);
    optionIds.add(option.id);
    for (const sourceId of option.sources) {
      if (!sourceIds.has(sourceId)) fail(`${where}, option "${option.id}": unknown source id "${sourceId}".`);
    }
    if (option.verification_status !== 'proposed') {
      if (!option.last_verified) fail(`${where}, option "${option.id}": status "${option.verification_status}" requires last_verified.`);
      for (const sourceId of option.sources) {
        const source = pattern.sources.find((item) => item.id === sourceId);
        if (source && source.source_type !== 'project-internal' && !source.last_verified) {
          fail(`${where}, option "${option.id}": source "${sourceId}" has no last_verified date for a non-proposed option.`);
        }
      }
    }
    assertNoFutureDate(option.last_verified, `${where}, option "${option.id}".last_verified`);
    if (option.strategy === 'existing-framework-component') {
      const targets = (option.applies_to.frameworks ?? []).length + (option.applies_to.design_systems ?? []).length;
      if (targets === 0) fail(`${where}, option "${option.id}": framework/design-system strategy needs applicability metadata.`);
    }
    if (option.strategy === 'native-platform') {
      const platformScoped = (option.applies_to.dependencies ?? []).some((dependency) => dependency.scope === 'platform');
      if ((option.applies_to.platforms ?? []).length === 0 && !platformScoped) {
        warn(`${where}, option "${option.id}": native-platform option has no platform or platform dependency declared.`);
      }
    }
    if (option.deprecation?.status === 'deprecated') {
      if (option.verification_status !== 'deprecated') {
        fail(`${where}, option "${option.id}": deprecation.status is deprecated but verification_status is "${option.verification_status}".`);
      }
      if (!option.deprecation.replaced_by) {
        warn(`${where}, option "${option.id}": deprecated without replaced_by.`);
      }
    }
    if (option.deprecation?.replaced_by) {
      const target = option.deprecation.replaced_by;
      if (target !== pattern.id && !optionIds.has(target) && !patternsById(context.patterns).has(target)) {
        fail(`${where}, option "${option.id}": replaced_by "${target}" does not resolve to a pattern or option.`);
      }
    }
  }

  for (const rule of pattern.detection.automated_rules ?? []) {
    if (!engineIds.has(rule.engine)) fail(`${where}: unknown testing engine "${rule.engine}".`);
    if (rule.engine === 'axe-core' && axe.ids.size > 0 && !axe.ids.has(rule.rule_id)) {
      fail(`${where}: axe-core rule "${rule.rule_id}" does not exist in installed axe-core ${axe.version}.`);
    }
    if (rule.engine === 'axe-core' && !rule.url.endsWith(`/${rule.rule_id}`)) {
      fail(`${where}: axe-core rule URL for "${rule.rule_id}" does not end with the rule id.`);
    }
    for (const barrierId of rule.barrier_ids ?? []) {
      if (!barrierIds.has(barrierId)) fail(`${where}: rule "${rule.rule_id}" references unknown barrier "${barrierId}".`);
    }
  }
  for (const check of pattern.detection.behavioral ?? []) {
    if (check.fixture) {
      const fixturePath = path.resolve(ROOT, check.fixture);
      if (!fs.existsSync(fixturePath)) fail(`${where}: behavioral check "${check.id}" fixture ${check.fixture} does not exist.`);
    }
  }

  for (const enhancement of pattern.enhancements ?? []) {
    const criterion = wcagById.get(enhancement.wcag);
    if (!criterion) {
      fail(`${where}: enhancement references unknown WCAG criterion "${enhancement.wcag}".`);
    } else if (criterion.level !== 'AAA') {
      fail(`${where}: enhancement ${enhancement.wcag} is Level ${criterion.level}, not AAA.`);
    }
    for (const sourceId of enhancement.source_ids ?? []) {
      if (!sourceIds.has(sourceId)) fail(`${where}: enhancement source "${sourceId}" does not exist.`);
    }
  }

  for (const upstream of pattern.upstream ?? []) {
    if (!upstream.status) fail(`${where}: upstream "${upstream.id}" has no status.`);
  }

  for (const relationship of pattern.relationships ?? []) {
    checked.relationships += 1;
    const [prefix, ...rest] = relationship.target.split(':');
    const targetId = rest.join(':');
    if (prefix === 'wcag' && !wcagById.has(targetId)) fail(`${where}: relationship target "${relationship.target}" is not a WCAG 2.2 criterion.`);
    if (prefix === 'axe-core' && axe.ids.size > 0 && !axe.ids.has(targetId)) {
      fail(`${where}: relationship target "${relationship.target}" is not an installed axe-core rule.`);
    }
    if (prefix === 'w3c-technique' && !techniqueIds.has(targetId)) {
      fail(`${where}: relationship target "${relationship.target}" is not listed in requirements.techniques.`);
    }
    if (prefix === 'behavioral' && !behavioralIds.has(targetId)) {
      fail(`${where}: relationship target "${relationship.target}" is not a declared behavioral check.`);
    }
    if (prefix === 'pattern' && !context.patternIds.has(targetId)) {
      fail(`${where}: relationship target "${relationship.target}" is not a catalogue pattern.`);
    }
    if (prefix === 'upstream' && !(pattern.upstream ?? []).some((item) => item.id === targetId)) {
      fail(`${where}: relationship target "${relationship.target}" is not a declared upstream opportunity.`);
    }
    if (prefix === 'act') {
      const actIds = new Set((pattern.requirements.act_rules ?? []).map((rule) => rule.id));
      if (!actIds.has(targetId)) fail(`${where}: relationship target "${relationship.target}" is not listed in requirements.act_rules.`);
    }
    if (['alfa', 'ibm-equal-access', 'qualweb', 'accesslint'].includes(prefix)) {
      const known = (pattern.detection.automated_rules ?? []).some(
        (rule) => rule.engine === prefix && rule.rule_id === targetId,
      );
      if (!known) fail(`${where}: relationship target "${relationship.target}" is not a declared automated rule.`);
    }
  }

  const hasFixtureEvidence = (pattern.detection.behavioral ?? []).some(
    (check) => check.automation_status === 'implemented',
  );
  if (pattern.review.status === 'fixture-tested' && !hasFixtureEvidence) {
    fail(`${where}: review status fixture-tested requires at least one implemented behavioral check.`);
  }
  const claimsNoAt = pattern.assessment_gaps.some((gap) => /No assistive-technology testing/i.test(gap));
  if (pattern.review.status === 'assistive-technology-tested' && claimsNoAt) {
    fail(`${where}: review status assistive-technology-tested contradicts the recorded assessment gap.`);
  }
  if (pattern.review.status === 'source-reviewed' && pattern.review.last_verified && pattern.sources.some(
    (source) => source.source_type !== 'project-internal' && !source.last_verified,
  )) {
    fail(`${where}: source-reviewed requires a last_verified date on every external source.`);
  }
}

function patternsById(patterns) {
  return new Map(patterns.map((pattern) => [pattern.id, pattern]));
}

function validateArtefacts(patterns) {
  const artefacts = buildArtifacts();
  const expected = new Set(artefacts.keys());
  for (const [relative, content] of artefacts) {
    checked.generatedFiles += 1;
    const absolute = path.join(ROOT, relative);
    if (!fs.existsSync(absolute)) {
      fail(`Generated file is missing: ${relative}. Run npm run build.`);
      continue;
    }
    if (fs.readFileSync(absolute, 'utf8') !== content) {
      fail(`Generated file is stale: ${relative}. Run npm run build.`);
    }
  }
  for (const directory of ['generated/repair-patterns', 'patterns']) {
    const absolute = path.join(ROOT, directory);
    if (!fs.existsSync(absolute)) continue;
    for (const name of fs.readdirSync(absolute)) {
      const relative = path.posix.join(directory, name);
      if (!expected.has(relative) && name !== '.gitkeep') {
        warn(`Unexpected file in a generated directory: ${relative}. Remove it or add it to the build.`);
      }
    }
  }
  validateDocsLinks(artefacts);
  const index = JSON.parse(artefacts.get('generated/repair-patterns/index.json'));
  if (index.count !== patterns.length) fail('Generated index count does not match the number of patterns.');
  for (const pattern of patterns) {
    if (!index.patterns.some((entry) => entry.id === pattern.id)) fail(`Generated index is missing pattern "${pattern.id}".`);
  }
}

function validateFixtures(patterns, wcagById, patternIds) {
  const manifestPath = path.join(ROOT, 'fixtures', 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    fail('fixtures/manifest.json is missing.');
    return;
  }
  const manifest = readJson(manifestPath);
  const paths = new Set();
  const byPattern = new Map();
  for (const fixture of manifest.fixtures ?? []) {
    if (!fixture.path) {
      fail('Fixture manifest entry has no path.');
      continue;
    }
    if (paths.has(fixture.path)) fail(`Duplicate fixture manifest path: ${fixture.path}`);
    paths.add(fixture.path);
    if (!['failure', 'correction', 'ambiguous'].includes(fixture.verdict)) {
      fail(`Fixture ${fixture.path}: invalid verdict "${fixture.verdict}".`);
    }
    if (!fs.existsSync(path.resolve(ROOT, fixture.path))) {
      fail(`Fixture ${fixture.path}: file does not exist.`);
    }
    if (!patternIds.has(fixture.pattern_id)) {
      fail(`Fixture ${fixture.path}: unknown pattern id "${fixture.pattern_id}".`);
    }
    for (const id of fixture.wcag ?? []) {
      if (!wcagById.has(id)) fail(`Fixture ${fixture.path}: unknown WCAG criterion "${id}".`);
    }
    if (!byPattern.has(fixture.pattern_id)) byPattern.set(fixture.pattern_id, new Set());
    byPattern.get(fixture.pattern_id).add(fixture.verdict);
  }
  for (const pattern of patterns) {
    const verdicts = byPattern.get(pattern.id) ?? new Set();
    for (const required of ['failure', 'correction', 'ambiguous']) {
      if (!verdicts.has(required)) fail(`Pattern "${pattern.id}" has no ${required} fixture in fixtures/manifest.json.`);
    }
    for (const check of pattern.detection.behavioral ?? []) {
      if (check.fixture && !paths.has(check.fixture)) {
        fail(`Pattern "${pattern.id}" behavioral check "${check.id}" references ${check.fixture}, which is not in fixtures/manifest.json.`);
      }
    }
  }
}

function validateTechnologyContext() {
  const schema = readJson(path.join(ROOT, 'schemas', 'technology-context.schema.json'));
  const examplePath = path.join(DATA_DIR, 'technology-context.example.yaml');
  if (!fs.existsSync(examplePath)) {
    warn('data/technology-context.example.yaml is missing; technology-context schema was not exercised against an example.');
    return;
  }
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  const valid = ajv.validate(schema, YAML.parse(fs.readFileSync(examplePath, 'utf8')));
  if (!valid) {
    for (const error of ajv.errors ?? []) {
      fail(`technology-context.example.yaml${error.instancePath}: ${error.message}`);
    }
  }
}

async function checkUrls(patterns) {
  const targets = new Map();
  const add = (url, where) => {
    if (!url || !url.startsWith('https://')) return;
    if (!targets.has(url)) targets.set(url, new Set());
    targets.get(url).add(where);
  };
  for (const pattern of patterns) {
    for (const source of pattern.sources) {
      if (source.source_type === 'project-internal') continue;
      add(source.url, `${pattern.id} source ${source.id}`);
    }
    for (const rule of pattern.detection.automated_rules ?? []) add(rule.url, `${pattern.id} rule ${rule.rule_id}`);
    for (const technique of pattern.requirements.techniques ?? []) add(technique.url, `${pattern.id} technique ${technique.id}`);
    for (const actRule of pattern.requirements.act_rules ?? []) add(actRule.url, `${pattern.id} ACT ${actRule.id}`);
  }

  let broken = 0;
  let blocked = 0;
  let temporary = 0;
  for (const [url, whereSet] of [...targets].sort(([a], [b]) => a.localeCompare(b))) {
    checked.urls += 1;
    const where = [...whereSet].join('; ');
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      const response = await fetch(url, {
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          'user-agent': 'ACCESSIBILITY.md repair-catalogue validation (+https://mgifford.github.io/ACCESSIBILITY.md/)',
        },
      });
      clearTimeout(timer);
      if (response.status === 404 || response.status === 410) {
        broken += 1;
        fail(`Broken source reference (HTTP ${response.status}): ${url} [${where}]`);
        continue;
      }
      if (response.status === 401 || response.status === 403 || response.status === 429) {
        blocked += 1;
        warn(`Source blocked automated access (HTTP ${response.status}); verify manually: ${url} [${where}]`);
        continue;
      }
      if (response.status >= 500) {
        temporary += 1;
        warn(`Temporary server response (HTTP ${response.status}); do not delete the reference: ${url} [${where}]`);
        continue;
      }
      if (response.status >= 300) {
        warn(`Unexpected redirect status (HTTP ${response.status}): ${url} [${where}]`);
        continue;
      }
      const body = await response.text();
      const title = (body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '')
        .replace(/\s+/g, ' ')
        .trim();
      if (/client challenge|redirecting|just a moment|attention required/i.test(title)) {
        blocked += 1;
        warn(`Source returned a bot challenge or redirect page; verify manually: ${url} (title: ${title}) [${where}]`);
        continue;
      }
      if (/list of axe .* rules/i.test(title)) {
        broken += 1;
        fail(`Broken axe rule reference (documentation fell back to the rule list): ${url} [${where}]`);
        continue;
      }
      if (!title) warn(`Source returned no HTML title; verify manually: ${url} [${where}]`);
      process.stdout.write('.');
    } catch (error) {
      temporary += 1;
      warn(`Network or timeout failure; treat as unverified, not broken: ${url} (${error.message}) [${where}]`);
    }
  }
  process.stdout.write('\n');
  console.log(
    `URL check: ${checked.urls} URLs, ${broken} broken, ${blocked} blocked/bot-challenged, ${temporary} temporary/network failures.`,
  );
}

async function main() {
  const patterns = loadPatterns();
  const wcag = loadWcag();
  const wcagById = new Map(wcag.criteria.map((criterion) => [criterion.id, criterion]));
  const engines = loadEngines();
  const engineIds = new Set(engines.engines.map((engine) => engine.id));
  const trustedIds = loadTrustedSourceIds();
  const axe = axeRuleIds();
  const patternIds = new Set(patterns.map((pattern) => pattern.id));
  const context = { wcagById, engineIds, trustedIds, axe, patterns, patternIds };

  if (patternIds.size !== patterns.length) fail('Duplicate pattern ids detected.');
  for (const pattern of patterns) validatePattern(pattern, context);

  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  const schema = readJson(path.join(ROOT, 'schemas', 'repair-pattern.schema.json'));
  let validate;
  try {
    validate = ajv.compile(schema);
  } catch (error) {
    fail(`repair-pattern.schema.json does not compile: ${error.message}`);
  }
  if (validate) {
    for (const pattern of patterns) {
      const { _file, ...record } = pattern;
      if (!validate(record)) {
        for (const error of validate.errors ?? []) {
          fail(`${pattern.id}${error.instancePath}: ${error.message}`);
        }
      }
    }
  }

  validateFixtures(patterns, wcagById, patternIds);
  validateTechnologyContext();
  validateArtefacts(patterns);

  if (process.argv.includes('--check-urls')) await checkUrls(patterns);

  console.log(
    `Checked ${checked.patterns} patterns, ${checked.options} repair options, ${checked.sources} sources, ${checked.relationships} relationships, ${checked.generatedFiles} generated files.`,
  );
  console.log(`axe-core rule list: ${axe.version} (${axe.ids.size} rules).`);

  if (warnings.length > 0) {
    console.log(`\n${warnings.length} warning(s):`);
    for (const warning of warnings) console.log(`  warning: ${warning}`);
  }
  if (errors.length > 0) {
    console.error(`\n${errors.length} error(s):`);
    for (const error of errors) console.error(`  error: ${error}`);
    process.exitCode = 1;
    return;
  }
  console.log('\nRepair catalogue is schema-valid and internally consistent.');
  console.log('This is a data-quality result, not a WCAG conformance result.');
}

await main();
