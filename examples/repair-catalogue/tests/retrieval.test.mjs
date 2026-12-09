import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findRepairPatterns, isApplicable, projectPattern, rankOptions, versionMatches } from '../lib/retrieve.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const catalogue = JSON.parse(
  fs.readFileSync(path.join(HERE, '..', 'generated', 'repair-patterns', 'catalogue.json'), 'utf8'),
);

const completeWebContext = {
  schema_version: '1.0',
  platform: 'web',
  completeness: 'complete',
  frameworks: [{ name: 'drupal', version: '11', version_status: 'declared' }],
  design_systems: [],
  dependencies: [],
  constraints: { prefer_existing_dependencies: true, upstream_first: true },
  accessibility: { conformance_target: 'WCAG-2.2-AA', consider_applicable_aaa: true },
};

test('component query returns the dialog pattern', () => {
  const results = findRepairPatterns(catalogue, { component: 'dialog' });
  assert.deepEqual(results.map((result) => result.id), ['dialogs']);
});

test('component alias query returns the matching pattern', () => {
  const results = findRepairPatterns(catalogue, { component: 'modal' });
  assert.deepEqual(results.map((result) => result.id), ['dialogs']);
});

test('rule query filters by engine and rule id', () => {
  const results = findRepairPatterns(catalogue, { ruleId: 'aria-dialog-name', engine: 'axe-core' });
  assert.deepEqual(results.map((result) => result.id), ['dialogs']);
  assert.equal(findRepairPatterns(catalogue, { ruleId: 'aria-dialog-name', engine: 'alfa' }).length, 0);
});

test('WCAG query returns every pattern that maps the criterion', () => {
  const ids = findRepairPatterns(catalogue, { wcag: '4.1.2' }).map((result) => result.id).sort();
  assert.deepEqual(ids, ['buttons', 'dialogs', 'forms', 'images-and-svg', 'navigation']);
});

test('framework query returns patterns with that framework option', () => {
  const ids = findRepairPatterns(catalogue, { framework: 'drupal' }).map((result) => result.id).sort();
  assert.ok(ids.includes('forms'));
  assert.ok(ids.includes('dialogs'));
  assert.ok(ids.includes('status-messages'));
});

test('AAA filter returns only patterns with AAA opportunities', () => {
  const results = findRepairPatterns(catalogue, { aaa: true });
  assert.ok(results.length > 0);
  for (const result of results) assert.ok(result.enhancements.length > 0);
});

test('preference query returns records with that applicability', () => {
  const ids = findRepairPatterns(catalogue, { preference: 'prefers-contrast' })
    .map((result) => result.id)
    .sort();
  assert.deepEqual(ids, ['buttons', 'color-contrast', 'focus-indicators', 'status-messages']);
  assert.equal(findRepairPatterns(catalogue, { preference: 'prefers-reduced-data' }).length, 0);
});

test('complete context marks the native dialog option confirmed', () => {
  const [dialogs] = findRepairPatterns(catalogue, { component: 'dialog', context: completeWebContext });
  const native = dialogs.repair_options.find((option) => option.id === 'native-dialog-element');
  assert.equal(native.applicability.status, 'confirmed');
});

test('complete context marks an unused framework option incompatible but keeps it', () => {
  const [dialogs] = findRepairPatterns(catalogue, { component: 'dialog', context: completeWebContext });
  const react = dialogs.repair_options.find((option) => option.id === 'react-aria-dialog');
  assert.equal(react.applicability.status, 'incompatible');
  assert.ok(react.applicability.reasons.some((reason) => /react/i.test(reason)));
});

test('incomplete context does not discard framework options', () => {
  const context = {
    schema_version: '1.0',
    platform: 'web',
    completeness: 'minimal',
  };
  const [dialogs] = findRepairPatterns(catalogue, { component: 'dialog', context });
  assert.ok(dialogs.repair_options.some((option) => option.id === 'react-aria-dialog'));
  const react = dialogs.repair_options.find((option) => option.id === 'react-aria-dialog');
  assert.equal(react.applicability.status, 'unknown');
});

test('absent framework in a complete context is incompatible, not unknown', () => {
  const option = {
    id: 'x',
    strategy: 'existing-framework-component',
    applies_to: { frameworks: [{ name: 'react' }] },
  };
  const result = isApplicable(option, { platform: 'web', completeness: 'complete', frameworks: [] });
  assert.equal(result.status, 'incompatible');
});

test('platform mismatch is incompatible', () => {
  const option = { id: 'x', strategy: 'native-platform', applies_to: { platforms: ['ios'] } };
  assert.equal(isApplicable(option, { platform: 'web', completeness: 'complete' }).status, 'incompatible');
});

test('technology-agnostic options are confirmed without context', () => {
  const option = { id: 'x', strategy: 'established-upstream-pattern', applies_to: {} };
  assert.equal(isApplicable(option, {}).status, 'confirmed');
});

test('ranking places native options before framework options when both apply', () => {
  const options = [
    { option: { id: 'framework', strategy: 'existing-framework-component', verification_status: 'source-reviewed', required_dependencies: [] }, applicability: { status: 'confirmed' } },
    { option: { id: 'native', strategy: 'native-platform', verification_status: 'source-reviewed', required_dependencies: [] }, applicability: { status: 'confirmed' } },
  ];
  const ranked = rankOptions(options);
  assert.deepEqual(ranked.map((item) => item.option.id), ['native', 'framework']);
  assert.ok(ranked[0].ranking_reasons.some((reason) => reason.includes('repair hierarchy: 1')));
});

test('ranking prefers stronger evidence for the same strategy', () => {
  const options = [
    { option: { id: 'proposed', strategy: 'native-platform', verification_status: 'proposed', required_dependencies: [] }, applicability: { status: 'confirmed' } },
    { option: { id: 'tested', strategy: 'native-platform', verification_status: 'fixture-tested', required_dependencies: [] }, applicability: { status: 'confirmed' } },
  ];
  assert.deepEqual(rankOptions(options).map((item) => item.option.id), ['tested', 'proposed']);
});

test('versionMatches handles major ranges conservatively', () => {
  assert.equal(versionMatches('11.x', '11.2.4'), true);
  assert.equal(versionMatches('11.x', '10.4'), false);
  assert.equal(versionMatches('^18', '18.3.1'), true);
  assert.equal(versionMatches('^18', '19.0.0'), false);
  assert.equal(versionMatches('>=1.62.1', '1.65.0'), true);
  assert.equal(versionMatches('current Chromium', '120'), null);
});

test('retrieval does not mutate the catalogue', () => {
  const before = JSON.stringify(catalogue);
  findRepairPatterns(catalogue, { component: 'dialog', context: completeWebContext });
  assert.equal(JSON.stringify(catalogue), before);
});


test('summary profile is substantially smaller than the full record', () => {
  const full = findRepairPatterns(catalogue, { component: 'dialog' });
  const summary = findRepairPatterns(catalogue, { component: 'dialog', profile: 'summary' });
  assert.ok(Buffer.byteLength(JSON.stringify(summary)) < Buffer.byteLength(JSON.stringify(full)) * 0.15);
  assert.ok(summary[0].repair_options[0].rank >= 1);
  assert.equal(summary[0].sources, undefined);
});

test('repair profile includes guidance and verification but not the full source records', () => {
  const [dialog] = findRepairPatterns(catalogue, { component: 'dialog', profile: 'repair' });
  const native = dialog.repair_options.find((option) => option.id === 'native-dialog-element');
  assert.ok(native.guidance.length > 0);
  assert.ok(Array.isArray(native.sources));
  assert.equal(typeof native.sources[0], 'string');
  assert.ok(dialog.verification);
  assert.equal(dialog.sources, undefined);
});

test('evidence profile includes sources and relationships but not guidance', () => {
  const [dialog] = findRepairPatterns(catalogue, { component: 'dialog', profile: 'evidence' });
  assert.ok(dialog.sources.length > 0);
  assert.ok(dialog.relationships.length > 0);
  assert.equal(dialog.repair_options[0].guidance, undefined);
});

test('unknown profile is rejected', () => {
  assert.throws(() => projectPattern({}, 'tiny'), /Unknown response profile/);
});
