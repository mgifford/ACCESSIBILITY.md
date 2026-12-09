#!/usr/bin/env node
/**
 * Build the repair catalogue's machine-readable artefacts and human-readable
 * documentation from the canonical YAML records in data/.
 *
 * Usage:
 *   node scripts/build.mjs           # write generated files
 *   node scripts/build.mjs --check   # fail if generated files are stale
 *
 * The build is deterministic: identical input produces byte-identical output.
 * No timestamps, network access, or environment-dependent values are written.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '..');
export const DATA_DIR = path.join(ROOT, 'data');
export const GENERATED_DIR = path.join(ROOT, 'generated', 'repair-patterns');
export const PATTERNS_DIR = path.join(ROOT, 'patterns');

const PATTERN_ORDER = [
  'buttons',
  'forms',
  'dialogs',
  'navigation',
  'focus-indicators',
  'color-contrast',
  'status-messages',
  'target-size',
  'responsive-layouts',
  'images-and-svg',
];

const STRATEGY = {
  'native-platform': { rank: 1, label: 'Native platform capability' },
  'existing-project-component': { rank: 2, label: 'Existing project component' },
  'existing-framework-component': { rank: 3, label: 'Installed framework or design system component' },
  'existing-platform-api': { rank: 3, label: 'Installed framework or platform API' },
  'upstream-fix': { rank: 4, label: 'Upstream fix or supported upgrade' },
  'established-upstream-pattern': { rank: 5, label: 'Established external pattern' },
  'new-implementation': { rank: 6, label: 'New implementation (requires justification)' },
};

const COMPATIBILITY = {
  confirmed: 'Confirmed compatibility',
  potential: 'Potential compatibility',
  unknown: 'Unknown compatibility',
  incompatible: 'Known incompatibility',
};

export function escapeMarkdown(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('|', '&#124;');
}

function esc(value) {
  return escapeMarkdown(value);
}

function frontMatter(title, description) {
  // The Jekyll layout emits the description inside an HTML attribute. Keep it
  // single-line and remove double quotes so generated metadata cannot break
  // the attribute.
  const cleanDescription = String(description).replaceAll('"', "'").replace(/\s+/g, ' ').trim();
  return [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(cleanDescription)}`,
    '---',
    '',
  ].join('\n');
}

function sortPatterns(patterns) {
  const byId = new Map(patterns.map((p) => [p.id, p]));
  const ordered = [];
  for (const id of PATTERN_ORDER) {
    if (byId.has(id)) {
      ordered.push(byId.get(id));
      byId.delete(id);
    }
  }
  ordered.push(...[...byId.values()].sort((a, b) => a.id.localeCompare(b.id)));
  return ordered;
}

export function loadPatterns() {
  const files = fs
    .readdirSync(DATA_DIR)
    .filter((name) => (name.endsWith('.yaml') || name.endsWith('.yml')) && name !== 'technology-context.example.yaml')
    .sort();
  if (files.length === 0) throw new Error('No repair-pattern YAML files found in data/');
  return sortPatterns(
    files.map((name) => {
      const raw = fs.readFileSync(path.join(DATA_DIR, name), 'utf8');
      const record = YAML.parse(raw);
      return { ...record, _file: name };
    }),
  );
}

export function loadWcag() {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'wcag-2.2.json'), 'utf8'));
}

export function loadEngines() {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'engines.json'), 'utf8'));
}

function sortedUnique(values) {
  return [...new Set(values.filter((v) => v !== undefined && v !== null && v !== ''))].sort();
}

function optionStrategies(pattern) {
  return sortedUnique(pattern.repair_options.map((option) => option.strategy));
}

function optionTechnologies(pattern) {
  const frameworks = [];
  const designSystems = [];
  for (const option of pattern.repair_options) {
    for (const framework of option.applies_to.frameworks ?? []) frameworks.push(framework.name);
    for (const designSystem of option.applies_to.design_systems ?? []) designSystems.push(designSystem.name);
  }
  return {
    frameworks: sortedUnique(frameworks),
    design_systems: sortedUnique(designSystems),
  };
}

function detectionSummary(pattern) {
  const rules = pattern.detection.automated_rules ?? [];
  return {
    engines: sortedUnique(rules.map((rule) => rule.engine)),
    rules: rules.map((rule) => ({ engine: rule.engine, rule_id: rule.rule_id })),
    behavioral: (pattern.detection.behavioral ?? []).map((check) => check.id),
    assistive_technology: (pattern.detection.assistive_technology ?? []).map((check) => check.id),
    manual: (pattern.detection.manual ?? []).length,
  };
}

function verificationCapabilities(pattern) {
  const capabilities = [];
  if ((pattern.verification.automated ?? []).length > 0) capabilities.push('automated');
  if ((pattern.verification.behavioral ?? []).length > 0) capabilities.push('behavioral');
  if ((pattern.verification.assistive_technology ?? []).length > 0) capabilities.push('assistive-technology');
  if ((pattern.verification.manual ?? []).length > 0) capabilities.push('manual');
  return capabilities;
}

function stripInternal(record) {
  const { _file, ...rest } = record;
  return rest;
}

export function buildCatalogue(patterns) {
  return {
    schema_version: '1.0',
    catalogue_version: '1.0',
    canonical_source: 'examples/repair-catalogue/data/*.yaml',
    generated_by: 'examples/repair-catalogue/scripts/build.mjs',
    note: 'This file is generated. Do not edit it directly; edit the YAML source and run the build.',
    count: patterns.length,
    patterns: patterns.map(stripInternal),
  };
}

export function buildIndex(patterns) {
  const facets = {
    component: {},
    wcag: {},
    engine: {},
    rule_id: {},
    framework: {},
    design_system: {},
    strategy: {},
    verification_capability: {},
    review_status: {},
    aaa: {},
    preferences: {},
  };
  const add = (facet, key, id) => {
    if (key === undefined || key === null || key === '') return;
    (facets[facet][key] ??= []).push(id);
  };

  const entries = patterns.map((pattern) => {
    const technologies = optionTechnologies(pattern);
    const detection = detectionSummary(pattern);
    const strategies = optionStrategies(pattern);
    const aaa = sortedUnique((pattern.enhancements ?? []).map((item) => item.wcag));
    add('component', pattern.component, pattern.id);
    for (const requirement of pattern.requirements.wcag) add('wcag', requirement.id, pattern.id);
    for (const rule of detection.rules) {
      add('engine', rule.engine, pattern.id);
      add('rule_id', rule.rule_id, pattern.id);
    }
    for (const framework of technologies.frameworks) add('framework', framework, pattern.id);
    for (const designSystem of technologies.design_systems) add('design_system', designSystem, pattern.id);
    for (const strategy of strategies) add('strategy', strategy, pattern.id);
    for (const capability of verificationCapabilities(pattern)) add('verification_capability', capability, pattern.id);
    add('review_status', pattern.review.status, pattern.id);
    for (const criterion of aaa) add('aaa', criterion, pattern.id);
    for (const feature of pattern.preferences?.mediaFeatures ?? []) add('preferences', feature, pattern.id);

    return {
      id: pattern.id,
      title: pattern.title,
      summary: pattern.summary,
      component: pattern.component,
      aliases: pattern.aliases ?? [],
      platforms: pattern.platform ?? [],
      barriers: pattern.barriers.map((barrier) => ({
        id: barrier.id,
        title: barrier.title,
        wcag: barrier.wcag,
      })),
      wcag: pattern.requirements.wcag.map((requirement) => ({
        id: requirement.id,
        relationship: requirement.relationship,
      })),
      detection,
      strategies,
      frameworks: technologies.frameworks,
      design_systems: technologies.design_systems,
      verification_capabilities: verificationCapabilities(pattern),
      enhancements: (pattern.enhancements ?? []).map((item) => ({
        wcag: item.wcag,
        level: item.level,
        status: item.status,
      })),
      review_status: pattern.review.status,
      last_verified: pattern.review.last_verified,
      preferences: pattern.preferences
        ? {
            status: pattern.preferences.status,
            media_features: pattern.preferences.mediaFeatures ?? [],
            semantic_tokens: pattern.preferences.semanticTokens ?? [],
            lab_reference: pattern.preferences.labReference ?? null,
          }
        : null,
      record_url: `patterns/${pattern.id}.html`,
      json_url: `generated/repair-patterns/catalogue.json#${pattern.id}`,
    };
  });

  for (const facet of Object.values(facets)) {
    for (const key of Object.keys(facet)) facet[key] = sortedUnique(facet[key]);
  }

  return {
    schema_version: '1.0',
    catalogue_version: '1.0',
    generated_by: 'examples/repair-catalogue/scripts/build.mjs',
    note: 'A compact index for deterministic filtering. The full records are in catalogue.json.',
    count: patterns.length,
    patterns: entries,
    facets,
  };
}

function wcagLink(id, wcagById) {
  const criterion = wcagById.get(id);
  if (!criterion) return `WCAG ${esc(id)}`;
  return `[${esc(id)} ${esc(criterion.title)}](${criterion.url}) (Level ${esc(criterion.level)})`;
}

function sourceLink(source, sourcesById) {
  const resolved = sourcesById.get(source);
  if (!resolved) return esc(source);
  return resolved.url ? `[${esc(resolved.title)}](${resolved.url})` : esc(resolved.title);
}

function applicabilityText(option) {
  const parts = [];
  if ((option.applies_to.platforms ?? []).length > 0) {
    parts.push(`Platforms: ${option.applies_to.platforms.map(esc).join(', ')}`);
  }
  for (const framework of option.applies_to.frameworks ?? []) {
    const versions = (framework.versions ?? []).length > 0 ? framework.versions.map(esc).join(', ') : 'version not specified';
    parts.push(`Framework: ${esc(framework.name)} (${versions})`);
  }
  for (const designSystem of option.applies_to.design_systems ?? []) {
    const versions = (designSystem.versions ?? []).length > 0 ? designSystem.versions.map(esc).join(', ') : 'version not specified';
    parts.push(`Design system: ${esc(designSystem.name)} (${versions})`);
  }
  for (const dependency of option.applies_to.dependencies ?? []) {
    parts.push(`Dependency: ${esc(dependency.name)} (${esc(dependency.scope ?? 'scope not specified')})`);
  }
  return parts.length === 0 ? 'Technology-agnostic; applicability is decided from project context.' : parts.join('; ');
}

function renderBarriers(pattern, wcagById) {
  const lines = ['## What users experience', ''];
  for (const barrier of pattern.barriers) {
    lines.push(`### ${esc(barrier.title)}`, '');
    lines.push(`**Barrier id:** \`${esc(barrier.id)}\``, '');
    lines.push(esc(barrier.description), '');
    lines.push(`**User impact:** ${esc(barrier.user_impact)}`, '');
    lines.push(
      `**Related WCAG:** ${barrier.wcag.map((id) => wcagLink(id, wcagById)).join('; ')}`,
      '',
    );
  }
  return lines;
}

function renderRequirements(pattern, wcagById) {
  const lines = ['## Requirements and detection', '', '### WCAG success criteria', ''];
  for (const requirement of pattern.requirements.wcag) {
    lines.push(
      `- ${wcagLink(requirement.id, wcagById)} — relationship: **${esc(requirement.relationship)}**.${requirement.note ? ` ${esc(requirement.note)}` : ''}`,
    );
  }
  lines.push('');

  if ((pattern.requirements.act_rules ?? []).length > 0) {
    lines.push('### ACT rules', '');
    for (const rule of pattern.requirements.act_rules) {
      lines.push(`- [${esc(rule.id)}](${rule.url})`);
    }
    lines.push('');
  }

  if ((pattern.requirements.techniques ?? []).length > 0) {
    lines.push('### W3C techniques', '');
    for (const technique of pattern.requirements.techniques) {
      lines.push(`- [${esc(technique.id)}: ${esc(technique.title)}](${technique.url})`);
    }
    lines.push('');
  }

  lines.push('### Automated rules', '');
  const rules = pattern.detection.automated_rules ?? [];
  if (rules.length === 0) {
    lines.push(
      'No automated rule is claimed for this pattern. That is not evidence that an engine cannot detect part of it; it means this catalogue does not rely on an automated mapping here.',
      '',
    );
  } else {
    for (const rule of rules) {
      lines.push(`- **${esc(rule.engine)} / \`${esc(rule.rule_id)}\`** — [rule documentation](${rule.url})`);
      if (rule.limitations) lines.push(`  - Limitation: ${esc(rule.limitations)}`);
      if ((rule.barrier_ids ?? []).length > 0) {
        lines.push(`  - Barriers this rule can detect: ${rule.barrier_ids.map((id) => `\`${esc(id)}\``).join(', ')}`);
      }
    }
    lines.push('');
    lines.push(
      '> A rule pass means only that the rule did not detect a violation in the tested state. It does not establish WCAG conformance.',
      '',
    );
  }

  const behavioral = pattern.detection.behavioral ?? [];
  if (behavioral.length > 0) {
    lines.push('### Behavioural checks', '');
    for (const check of behavioral) {
      const status = check.automation_status ? ` (${esc(check.automation_status)})` : '';
      lines.push(`- **${esc(check.id)}**${status} — ${esc(check.description)}`);
      if (check.assertion) lines.push(`  - Expected: ${esc(check.assertion)}`);
      if (check.fixture) lines.push(`  - Fixture: [${esc(check.fixture)}](${path.posix.join('..', check.fixture)})`);
    }
    lines.push('');
  }

  const at = pattern.detection.assistive_technology ?? [];
  if (at.length > 0) {
    lines.push('### Assistive technology checks', '');
    for (const check of at) {
      lines.push(
        `- **${esc(check.id)}** — ${esc(check.description)} (${check.screen_readers.map(esc).join(', ')})`,
      );
      if (check.expected) lines.push(`  - Expected: ${esc(check.expected)}`);
      if (check.environment_note) lines.push(`  - Environment: ${esc(check.environment_note)}`);
    }
    lines.push('');
  }

  if ((pattern.detection.manual ?? []).length > 0) {
    lines.push('### Manual checks', '');
    for (const check of pattern.detection.manual) lines.push(`- ${esc(check)}`);
    lines.push('');
  }

  return lines;
}

function renderRepairOptions(pattern, sourcesById) {
  const lines = ['## Recommended solutions', ''];
  lines.push(
    'Options are listed in the repository\'s preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.',
    '',
  );
  const options = [...pattern.repair_options].sort(
    (a, b) => STRATEGY[a.strategy].rank - STRATEGY[b.strategy].rank || a.id.localeCompare(b.id),
  );
  for (const option of options) {
    const strategy = STRATEGY[option.strategy];
    lines.push(`### ${esc(option.title)}`, '');
    lines.push(`**Strategy:** ${strategy.rank}. ${esc(strategy.label)} · **Option id:** \`${esc(option.id)}\``, '');
    lines.push(esc(option.summary), '');
    lines.push(`**Applies to:** ${applicabilityText(option)}`, '');
    lines.push(`**Compatibility:** ${esc(COMPATIBILITY[option.compatibility.status])}. ${esc(option.compatibility.basis)}`, '');
    if ((option.compatibility.verified_versions ?? []).length > 0) {
      lines.push(`**Verified versions:** ${option.compatibility.verified_versions.map(esc).join(', ')}`, '');
    }
    if ((option.compatibility.incompatible_versions ?? []).length > 0) {
      lines.push(`**Known incompatible versions:** ${option.compatibility.incompatible_versions.map(esc).join(', ')}`, '');
    }
    lines.push('**Guidance:**', '');
    for (const item of option.guidance) lines.push(`- ${esc(item)}`);
    lines.push('');
    lines.push(
      `**Sources:** ${option.sources.map((sourceId) => sourceLink(sourceId, sourcesById)).join('; ')}`,
      '',
    );
    if ((option.required_dependencies ?? []).length > 0) {
      lines.push('**Required dependencies (not installed automatically):**', '');
      for (const dependency of option.required_dependencies) {
        lines.push(`- \`${esc(dependency.name)}\` (${esc(dependency.scope)})${dependency.note ? ` — ${esc(dependency.note)}` : ''}`);
      }
      lines.push('');
    }
    if ((option.known_limitations ?? []).length > 0) {
      lines.push('**Known limitations:**', '');
      for (const limitation of option.known_limitations) lines.push(`- ${esc(limitation)}`);
      lines.push('');
    }
    lines.push(
      `**Option evidence:** ${esc(option.verification_status)}${option.last_verified ? `; last verified ${esc(option.last_verified)}` : '; no verification date recorded'}${option.licence ? `; licence ${esc(option.licence)}` : ''}.`,
      '',
    );
    if (option.deprecation && option.deprecation.status === 'deprecated') {
      lines.push(
        `> **Deprecated.**${option.deprecation.replaced_by ? ` Replaced by \`${esc(option.deprecation.replaced_by)}\`.` : ''} ${esc(option.deprecation.note ?? '')}`,
        '',
      );
    }
    if ((option.upstream ?? []).length > 0) {
      lines.push('**Upstream references:**', '');
      for (const upstream of option.upstream) {
        lines.push(`- [${esc(upstream.reference ?? upstream.url)}](${upstream.url}) — status: ${esc(upstream.status)}${upstream.note ? `; ${esc(upstream.note)}` : ''}`);
      }
      lines.push('');
    }
  }
  return lines;
}

function renderVerification(pattern) {
  const lines = ['## How to verify a repair', ''];
  lines.push(
    'Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.',
    '',
  );
  const sections = [
    ['Automated', pattern.verification.automated ?? []],
    ['Behavioural', pattern.verification.behavioral ?? []],
    ['Assistive technology', pattern.verification.assistive_technology ?? []],
    ['Manual', pattern.verification.manual ?? []],
  ];
  for (const [title, items] of sections) {
    lines.push(`### ${title}`, '');
    if (items.length === 0) {
      lines.push('No check is claimed in this layer for this pattern.', '');
      continue;
    }
    for (const item of items) {
      if (typeof item === 'string') {
        lines.push(`- ${esc(item)}`);
      } else {
        lines.push(`- ${esc(item.engine)} / \`${esc(item.rule_id)}\`${item.note ? ` — ${esc(item.note)}` : ''}`);
      }
    }
    lines.push('');
  }
  if ((pattern.verification.evidence ?? []).length > 0) {
    lines.push('### Evidence to record', '');
    for (const item of pattern.verification.evidence) lines.push(`- ${esc(item)}`);
    lines.push('');
  }
  return lines;
}

function renderEnhancements(pattern, wcagById) {
  const lines = ['## Going beyond AA', ''];
  lines.push(
    'WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.',
    '',
  );
  if ((pattern.enhancements ?? []).length === 0) {
    lines.push('No specific AAA opportunity is recorded for this pattern.', '');
    return lines;
  }
  for (const enhancement of pattern.enhancements) {
    lines.push(`### ${esc(enhancement.wcag)} — ${esc(wcagById.get(enhancement.wcag)?.title ?? 'Level AAA criterion')}`, '');
    lines.push(esc(enhancement.recommendation), '');
    lines.push(
      `**Assessment:** automated ${esc(enhancement.assessment.automated)}; manual ${esc(enhancement.assessment.manual)}. **Status:** ${esc(enhancement.status)}.`,
      '',
    );
    if (enhancement.note) lines.push(esc(enhancement.note), '');
  }
  return lines;
}

function renderUpstream(pattern) {
  if ((pattern.upstream ?? []).length === 0) return [];
  const lines = ['## Upstream contribution opportunities', ''];
  lines.push(
    'A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.',
    '',
  );
  for (const item of pattern.upstream) {
    lines.push(`- **${esc(item.id)}** — ${esc(item.opportunity)} (owner: ${esc(item.owner)}; status: ${esc(item.status)})`);
    for (const reference of item.references ?? []) lines.push(`  - ${reference}`);
  }
  lines.push('');
  return lines;
}

function renderSources(pattern) {
  const lines = ['## Evidence and sources', ''];
  lines.push(
    'Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.',
    '',
  );
  for (const source of pattern.sources) {
    const parts = [
      source.url ? `[${esc(source.title)}](${source.url})` : esc(source.title),
      `— ${esc(source.organization)}; type: ${esc(source.source_type)}; AI scraping: ${esc(source.ai_scraping)}; licence: ${source.license ? esc(source.license) : 'not recorded'}; last verified: ${source.last_verified ?? 'not verified'}`,
    ];
    lines.push(`- ${parts.join(' ')}`);
  }
  lines.push('');

  if ((pattern.relationships ?? []).length > 0) {
    lines.push('### Stable relationships', '');
    for (const relationship of pattern.relationships) {
      lines.push(`- \`${esc(relationship.type)}\` → \`${esc(relationship.target)}\` (${esc(relationship.strength ?? 'contextual')})`);
    }
    lines.push('');
  }

  lines.push('## Known assessment gaps', '');
  for (const gap of pattern.assessment_gaps) lines.push(`- ${esc(gap)}`);
  lines.push('');

  lines.push('<details markdown="1">', '<summary>Record metadata</summary>', '');
  lines.push(`- Record id: \`${esc(pattern.id)}\``);
  lines.push(`- Schema version: \`${esc(pattern.schema_version)}\``);
  lines.push(`- Review status: ${esc(pattern.review.status)}`);
  lines.push(`- Last verified: ${pattern.review.last_verified ?? 'not verified'}`);
  lines.push(`- Review notes: ${esc(pattern.review.notes)}`);
  lines.push(`- Canonical YAML: [${esc(pattern._file)}](../data/${esc(pattern._file)})`);
  lines.push(`- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)`);
  lines.push(`- Compact index: [index.json](../generated/repair-patterns/index.json)`);
  lines.push('', '</details>', '');
  return lines;
}

function renderPreferences(pattern) {
  const preferences = pattern.preferences;
  if (!preferences) return [];
  const lines = ['## Preference applicability', ''];
  lines.push(esc(preferences.summary), '');
  lines.push(`**Evidence level:** ${esc(preferences.status)}. This is not a conformance result.`, '');
  if ((preferences.mediaFeatures ?? []).length > 0) {
    lines.push(`**Media features and user mechanisms:** ${preferences.mediaFeatures.map((feature) => `\`${esc(feature)}\``).join(', ')}`, '');
  }
  if ((preferences.semanticTokens ?? []).length > 0) {
    lines.push(`**Semantic token relationships:** ${preferences.semanticTokens.map((token) => `\`${esc(token)}\``).join(', ')}`, '');
  }
  if ((preferences.policy ?? []).length > 0) {
    lines.push('### Project policy', '');
    for (const item of preferences.policy) lines.push(`- ${esc(item)}`);
    lines.push('');
  }
  if ((preferences.colourIndependentCues ?? []).length > 0) {
    lines.push('### Non-colour cues that must remain', '');
    for (const item of preferences.colourIndependentCues) lines.push(`- ${esc(item)}`);
    lines.push('');
  }
  if ((preferences.verification ?? []).length > 0) {
    lines.push('### Preference-specific verification', '');
    for (const item of preferences.verification) lines.push(`- ${esc(item)}`);
    lines.push('');
  }
  if ((preferences.aaaOpportunities ?? []).length > 0) {
    lines.push('### Applicable AAA opportunities (not AA requirements)', '');
    for (const item of preferences.aaaOpportunities) lines.push(`- ${esc(item)}`);
    lines.push('');
  }
  if ((preferences.limitations ?? []).length > 0) {
    lines.push('### Limitations', '');
    for (const item of preferences.limitations) lines.push(`- ${esc(item)}`);
    lines.push('');
  }
  if (preferences.labReference) {
    lines.push(`**Laboratory example:** [Preference laboratory](${preferences.labReference})`, '');
  }
  return lines;
}

export function buildPatternPage(pattern, wcagById, sourcesById) {
  const lines = [
    frontMatter(`Repair pattern: ${pattern.title}`, pattern.summary),
    `# ${esc(pattern.title)}`,
    '',
    `> **Review status:** ${esc(pattern.review.status)} · **Last verified:** ${pattern.review.last_verified ?? 'not verified'} · **Pattern id:** \`${esc(pattern.id)}\``,
    '',
    esc(pattern.summary),
    '',
    `**Scope:** ${esc(pattern.scope.includes.join(' '))}`,
    '',
    `**Out of scope:** ${esc(pattern.scope.excludes.join(' '))}`,
    '',
    ...renderBarriers(pattern, wcagById),
    ...renderRequirements(pattern, wcagById),
    ...renderRepairOptions(pattern, sourcesById),
    '## Approaches to avoid',
    '',
    ...pattern.avoid.map((item) => `- ${esc(item)}`),
    '',
    ...renderPreferences(pattern),
    ...renderVerification(pattern),
    ...renderEnhancements(pattern, wcagById),
    ...renderUpstream(pattern),
    ...renderSources(pattern),
  ];
  return lines.join('\n').replace(/\n{3,}/g, '\n\n');
}

function patternLinks(ids) {
  return ids.map((id) => `[${esc(id)}](patterns/${id}.md)`).join(', ');
}

export function buildBrowsePage(patterns, index, wcagById) {
  const titleByPattern = new Map(patterns.map((p) => [p.id, p.title]));
  const label = (id) => `${esc(titleByPattern.get(id) ?? id)}`;
  const lines = [
    frontMatter('Browse the accessibility repair catalogue', 'Browse repair patterns by component, WCAG criterion, testing rule, technology, repair strategy, review status, and AAA opportunity.'),
    '# Browse the repair catalogue',
    '',
    'Every repair pattern is a curated record connecting a user barrier to WCAG requirements, detection methods, established repair options, verification procedures, provenance, and AAA opportunities. Start from the situation that matches your work.',
    '',
    '## Start with your situation',
    '',
    '- **I am building a component.** Start with [Prevention and remediation workflows](../README.md#prevention-and-remediation) and then choose the component below.',
    '- **I have an accessibility test failure.** Find the engine and rule below, then open the matching pattern.',
    '- **I am working with a particular framework or design system.** Use the technology lists below; compatibility is evaluated against your own installed context.',
    '- **I need to verify a repair.** Read [Verification and evidence](verification.md) and use the pattern\'s verification section.',
    '- **I want to improve beyond WCAG AA.** Use the AAA list below. These are opportunities, not AA requirements.',
    '',
    '## By component',
    '',
    ...Object.keys(index.facets.component)
      .sort()
      .map((component) => `- **${esc(component)}** — ${patternLinks(index.facets.component[component])}`),
    '',
    '## By WCAG 2.2 success criterion',
    '',
  ];
  for (const criterion of Object.keys(index.facets.wcag).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
    const meta = wcagById.get(criterion);
    lines.push(
      `- **${esc(criterion)} ${esc(meta?.title ?? '')}** (Level ${esc(meta?.level ?? '?')}): ${index.facets.wcag[criterion].map(label).join(', ')}`,
    );
  }
  lines.push('', '## By automated engine and rule', '');
  for (const engine of Object.keys(index.facets.engine).sort()) {
    lines.push(`### ${esc(engine)}`, '');
    const ruleIds = sortedUnique(
      patterns
        .flatMap((pattern) => pattern.detection.automated_rules ?? [])
        .filter((rule) => rule.engine === engine)
        .map((rule) => rule.rule_id),
    );
    for (const ruleId of ruleIds) {
      lines.push(`- \`${esc(ruleId)}\`: ${index.facets.rule_id[ruleId].map(label).join(', ')}`);
    }
    lines.push('');
  }
  lines.push('A rule identifier is an engine-specific detection aid, not a WCAG criterion. Passing a rule does not establish conformance.', '');

  lines.push('## By framework, component library, or design system', '');
  const technologies = { ...index.facets.framework, ...index.facets.design_system };
  for (const name of Object.keys(technologies).sort()) {
    lines.push(`- **${esc(name)}**: ${technologies[name].map(label).join(', ')}`);
  }
  lines.push('');

  lines.push('## By repair strategy', '');
  for (const strategy of Object.keys(STRATEGY).sort((a, b) => STRATEGY[a].rank - STRATEGY[b].rank)) {
    const ids = index.facets.strategy[strategy] ?? [];
    if (ids.length === 0) continue;
    lines.push(`- **${STRATEGY[strategy].rank}. ${esc(STRATEGY[strategy].label)}**: ${ids.map(label).join(', ')}`);
  }
  lines.push('');

  lines.push('## By review status', '');
  for (const status of ['proposed', 'source-reviewed', 'fixture-tested', 'assistive-technology-tested', 'deprecated']) {
    const ids = index.facets.review_status[status] ?? [];
    if (ids.length === 0) continue;
    lines.push(`- **${esc(status)}**: ${ids.map(label).join(', ')}`);
  }
  lines.push('');
  lines.push('Review status is an evidence level. It is not an accessibility score, and `source-reviewed` does not mean independently tested.', '');

  lines.push('## Level AAA opportunities', '');
  for (const criterion of Object.keys(index.facets.aaa).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
    const meta = wcagById.get(criterion);
    lines.push(
      `- **${esc(criterion)} ${esc(meta?.title ?? '')}**: ${index.facets.aaa[criterion].map(label).join(', ')}`,
    );
  }
  lines.push('');

  lines.push('## By user preference or user mechanism', '');
  for (const feature of Object.keys(index.facets.preferences ?? {}).sort()) {
    lines.push(`- **${esc(feature)}**: ${index.facets.preferences[feature].map(label).join(', ')}`);
  }
  lines.push('');
  lines.push('Preference applicability is project guidance. It is not a conformance level and does not replace the normative requirement.', '');
  lines.push('## Machine-readable access', '');
  lines.push('- [Compact index](generated/repair-patterns/index.json) — patterns and facets for filtering.');
  lines.push('- [Full catalogue](generated/repair-patterns/catalogue.json) — complete canonical records as JSON.');
  lines.push('- [Repair-pattern JSON Schema](generated/repair-patterns/schema.json) — validation contract.');
  lines.push('- [Technology-context JSON Schema](generated/repair-patterns/technology-context.schema.json) — context contract.');
  lines.push('- [Deterministic retrieval](lib/retrieve.mjs) — reference implementation of applicability and ranking.');
  lines.push('');
  lines.push('These files are static. They do not require an LLM, an external API, or an MCP server.');
  lines.push('');
  return lines.join('\n').replace(/\n{3,}/g, '\n\n');
}

export function buildPatternsIndex(patterns) {
  const lines = [
    frontMatter('Repair pattern records', 'The first ten repair patterns in the ACCESSIBILITY.md catalogue.'),
    '# Repair pattern records',
    '',
    'Each page is generated from the canonical YAML record. Start with [Browse the repair catalogue](../browse.md) if you are choosing by component, WCAG criterion, rule, or technology.',
    '',
  ];
  for (const pattern of patterns) {
    lines.push(`- [${esc(pattern.title)}](${pattern.id}.md) — ${esc(pattern.summary)}`);
  }
  lines.push('');
  return lines.join('\n');
}

function schemaArtifacts() {
  return new Map([
    [
      'generated/repair-patterns/schema.json',
      fs.readFileSync(path.join(ROOT, 'schemas', 'repair-pattern.schema.json'), 'utf8'),
    ],
    [
      'generated/repair-patterns/technology-context.schema.json',
      fs.readFileSync(path.join(ROOT, 'schemas', 'technology-context.schema.json'), 'utf8'),
    ],
  ]);
}

export function buildArtifacts() {
  const patterns = loadPatterns();
  const wcag = loadWcag();
  const wcagById = new Map(wcag.criteria.map((criterion) => [criterion.id, criterion]));
  const index = buildIndex(patterns);
  const artefacts = new Map();

  artefacts.set(
    'generated/repair-patterns/catalogue.json',
    `${JSON.stringify(buildCatalogue(patterns), null, 2)}\n`,
  );
  artefacts.set(
    'generated/repair-patterns/index.json',
    `${JSON.stringify(index, null, 2)}\n`,
  );

  for (const pattern of patterns) {
    const sourcesById = new Map(pattern.sources.map((source) => [source.id, source]));
    artefacts.set(`patterns/${pattern.id}.md`, buildPatternPage(pattern, wcagById, sourcesById));
  }
  artefacts.set('browse.md', buildBrowsePage(patterns, index, wcagById));
  artefacts.set('patterns/index.md', buildPatternsIndex(patterns));

  for (const [file, content] of schemaArtifacts()) artefacts.set(file, content);
  return artefacts;
}

function main() {
  const check = process.argv.includes('--check');
  const artefacts = buildArtifacts();
  const stale = [];
  for (const [relative, content] of artefacts) {
    const absolute = path.join(ROOT, relative);
    const current = fs.existsSync(absolute) ? fs.readFileSync(absolute, 'utf8') : null;
    if (current === content) continue;
    if (check) {
      stale.push(relative);
    } else {
      fs.mkdirSync(path.dirname(absolute), { recursive: true });
      fs.writeFileSync(absolute, content);
      console.log(`wrote ${relative}`);
    }
  }
  if (check) {
    if (stale.length > 0) {
      console.error('Generated repair-catalogue files are stale:');
      for (const file of stale) console.error(`  - ${file}`);
      console.error('Run: npm run build');
      process.exitCode = 1;
      return;
    }
    console.log(`Generated repair-catalogue files are current (${artefacts.size} files).`);
    return;
  }
  console.log(`Built ${artefacts.size} files from ${loadPatterns().length} repair patterns.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
