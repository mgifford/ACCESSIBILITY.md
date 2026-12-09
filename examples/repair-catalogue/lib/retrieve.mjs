/**
 * Deterministic repair retrieval.
 *
 * No embeddings, vector database, external API, or LLM is required. The
 * functions are pure: they do not mutate the catalogue and do not install
 * dependencies.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const STRATEGY_RANK = {
  'native-platform': 1,
  'existing-project-component': 2,
  'existing-framework-component': 3,
  'existing-platform-api': 3,
  'upstream-fix': 4,
  'established-upstream-pattern': 5,
  'new-implementation': 6,
};

const COMPATIBILITY_RANK = {
  confirmed: 0,
  potential: 1,
  unknown: 2,
  incompatible: 3,
};

const EVIDENCE_RANK = {
  'assistive-technology-tested': 0,
  'fixture-tested': 1,
  'source-reviewed': 2,
  proposed: 3,
  deprecated: 4,
};

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function normalizeName(value) {
  return String(value ?? '').trim().toLowerCase();
}

function majorOf(version) {
  if (typeof version !== 'string') return null;
  const match = version.trim().match(/^[^\d]*(\d+)/);
  return match ? Number(match[1]) : null;
}

/**
 * Compare a declared version range with an observed version, conservatively.
 * Returns true, false, or null when the range cannot be interpreted safely.
 */
export function versionMatches(range, observed) {
  if (!range || range === '*') return true;
  if (!observed) return null;
  const observedMajor = majorOf(observed);
  if (observedMajor === null) return null;
  const text = String(range).trim();
  if (/^\d+\.x$/i.test(text)) return Number(text.split('.')[0]) === observedMajor;
  if (/^\d+$/.test(text)) return Number(text) === observedMajor;
  if (/^\^/.test(text)) {
    const major = majorOf(text.slice(1));
    return major === null ? null : major === observedMajor;
  }
  if (/^>=/.test(text)) {
    const major = majorOf(text.slice(2));
    return major === null ? null : observedMajor >= major;
  }
  if (/^\d+\.[\d.x]+$/.test(text)) {
    const major = majorOf(text);
    return major === null ? null : major === observedMajor;
  }
  return text === String(observed) ? true : null;
}

function technologyEntries(context) {
  return [
    ...asArray(context?.frameworks).map((item) => ({ ...item, kind: 'framework' })),
    ...asArray(context?.component_libraries).map((item) => ({ ...item, kind: 'component_library' })),
    ...asArray(context?.design_systems).map((item) => ({ ...item, kind: 'design_system' })),
    ...asArray(context?.dependencies).map((item) => ({ ...item, kind: 'dependency' })),
  ];
}

function findTechnology(context, name, dependency) {
  const wanted = new Set([normalizeName(name), normalizeName(dependency)].filter(Boolean));
  return technologyEntries(context).find((entry) => {
    if (wanted.has(normalizeName(entry.name))) return true;
    return asArray(entry.dependencies).some((item) => wanted.has(normalizeName(item)));
  });
}

function contextCompleteness(context) {
  const value = context?.completeness;
  return ['complete', 'partial', 'minimal', 'unknown'].includes(value) ? value : 'unknown';
}

function absenceStatus(completeness) {
  if (completeness === 'complete') return 'incompatible';
  return 'unknown';
}

/**
 * Evaluate one repair option against a technology context.
 *
 * Returns a compatibility status and human-readable reasons. Incompatible
 * options are returned, not discarded. Absence of context is never treated as
 * proof of incompatibility.
 */
export function isApplicable(option, context) {
  const reasons = [];
  const statuses = [];
  const add = (status, reason) => {
    statuses.push(status);
    reasons.push(reason);
  };

  const applies = option?.applies_to ?? {};
  const platforms = asArray(applies.platforms);
  const frameworks = asArray(applies.frameworks);
  const designSystems = asArray(applies.design_systems);
  const dependencies = asArray(applies.dependencies).filter(
    (dependency) => !['none', 'development', 'platform'].includes(dependency.scope),
  );
  const completeness = contextCompleteness(context);

  if (platforms.length === 0 && frameworks.length === 0 && designSystems.length === 0 && dependencies.length === 0) {
    return {
      status: 'confirmed',
      reasons: ['Technology-agnostic option; no platform, framework, design-system, or dependency constraint is declared.'],
      compatibility: 'confirmed',
    };
  }

  if (platforms.length > 0) {
    const platform = context?.platform;
    if (!platform || platform === 'unknown') {
      add('unknown', `Platform requirement (${platforms.join(', ')}) cannot be checked because the context platform is unknown.`);
    } else if (platforms.includes(platform) || platforms.includes('cross-platform')) {
      add('confirmed', `Platform matches the context (${platform}).`);
    } else {
      add('incompatible', `Option targets ${platforms.join(', ')}, but the context platform is ${platform}.`);
    }
  }

  for (const framework of frameworks) {
    const found = findTechnology(context, framework.name, framework.dependency);
    if (!found) {
      add(
        absenceStatus(completeness),
        completeness === 'complete'
          ? `Framework ${framework.name} is not declared or installed in the inspected context.`
          : `Framework ${framework.name} was not found; the context is ${completeness}, so absence is not conclusive.`,
      );
      continue;
    }
    if (found.version && asArray(framework.versions).length > 0) {
      const matches = framework.versions.map((range) => versionMatches(range, found.version));
      if (matches.some((value) => value === true)) {
        add('confirmed', `Framework ${framework.name} ${found.version} matches the declared supported range.`);
      } else if (matches.every((value) => value === false)) {
        add('incompatible', `Framework ${framework.name} ${found.version} does not match the declared supported versions (${framework.versions.join(', ')}).`);
      } else {
        add('potential', `Framework ${framework.name} is present, but its version (${found.version}) could not be compared safely with the declared range.`);
      }
    } else {
      add(
        'potential',
        `Framework ${framework.name} is present${found.version ? ` (${found.version})` : ''}; a supported version range was not established.`,
      );
    }
  }

  for (const designSystem of designSystems) {
    const found = findTechnology(context, designSystem.name, designSystem.dependency);
    if (!found) {
      add(
        absenceStatus(completeness),
        completeness === 'complete'
          ? `Design system ${designSystem.name} is not declared or installed in the inspected context.`
          : `Design system ${designSystem.name} was not found; the context is ${completeness}, so absence is not conclusive.`,
      );
      continue;
    }
    if (found.version && asArray(designSystem.versions).length > 0) {
      const matches = designSystem.versions.map((range) => versionMatches(range, found.version));
      if (matches.some((value) => value === true)) {
        add('confirmed', `Design system ${designSystem.name} ${found.version} matches the declared supported range.`);
      } else if (matches.every((value) => value === false)) {
        add('incompatible', `Design system ${designSystem.name} ${found.version} does not match the declared supported versions (${designSystem.versions.join(', ')}).`);
      } else {
        add('potential', `Design system ${designSystem.name} is present, but its version could not be compared safely.`);
      }
    } else {
      add('potential', `Design system ${designSystem.name} is present; its version was not established.`);
    }
  }

  for (const dependency of dependencies) {
    const found = findTechnology(context, dependency.name, dependency.name);
    if (!found) {
      add(
        absenceStatus(completeness),
        completeness === 'complete'
          ? `Required dependency ${dependency.name} is not installed. The catalogue does not recommend installing it automatically.`
          : `Required dependency ${dependency.name} was not found; the context is ${completeness}, so absence is not conclusive.`,
      );
    } else {
      add('confirmed', `Required dependency ${dependency.name} is present${found.version ? ` (${found.version})` : ''}.`);
    }
  }

  let status;
  if (statuses.includes('incompatible')) status = 'incompatible';
  else if (statuses.includes('unknown')) status = 'unknown';
  else if (statuses.includes('potential')) status = 'potential';
  else status = 'confirmed';

  return { status, reasons, compatibility: status };
}

function evidenceRank(option) {
  return EVIDENCE_RANK[option.verification_status] ?? EVIDENCE_RANK.proposed;
}

function dependencyCount(option) {
  return asArray(option.required_dependencies).filter(
    (dependency) => dependency.scope !== 'platform' && dependency.scope !== 'none',
  ).length;
}

/**
 * Rank annotated options using transparent criteria. No numeric score is
 * exposed; the reasons array explains the ordering.
 */
export function rankOptions(options) {
  return [...options]
    .map((item) => {
      const option = item.option ?? item;
      const applicability = item.applicability ?? isApplicable(option, item.context);
      return { option, applicability };
    })
    .sort((a, b) => {
      const compatibility = COMPATIBILITY_RANK[a.applicability.status] - COMPATIBILITY_RANK[b.applicability.status];
      if (compatibility !== 0) return compatibility;
      const strategy = (STRATEGY_RANK[a.option.strategy] ?? 99) - (STRATEGY_RANK[b.option.strategy] ?? 99);
      if (strategy !== 0) return strategy;
      const evidence = evidenceRank(a.option) - evidenceRank(b.option);
      if (evidence !== 0) return evidence;
      const dependencies = dependencyCount(a.option) - dependencyCount(b.option);
      if (dependencies !== 0) return dependencies;
      return a.option.id.localeCompare(b.option.id);
    })
    .map((item, index) => ({
      ...item,
      rank: index + 1,
      ranking_reasons: [
        `compatibility: ${item.applicability.status}`,
        `repair hierarchy: ${STRATEGY_RANK[item.option.strategy] ?? 'unknown'} (${item.option.strategy})`,
        `evidence: ${item.option.verification_status}`,
        `additional dependencies: ${dependencyCount(item.option)}`,
      ],
    }));
}

function matchesPattern(pattern, query) {
  if (query.component && normalizeName(pattern.component) !== normalizeName(query.component)) {
    const aliases = asArray(pattern.aliases).map(normalizeName);
    if (!aliases.includes(normalizeName(query.component))) return false;
  }
  if (query.wcag) {
    const hasWcag =
      asArray(pattern.requirements?.wcag).some((requirement) => requirement.id === query.wcag) ||
      asArray(pattern.barriers).some((barrier) => asArray(barrier.wcag).includes(query.wcag));
    if (!hasWcag) return false;
  }
  if (query.ruleId) {
    const rules = asArray(pattern.detection?.automated_rules);
    if (!rules.some((rule) => rule.rule_id === query.ruleId && (!query.engine || rule.engine === query.engine))) return false;
  } else if (query.engine) {
    const rules = asArray(pattern.detection?.automated_rules);
    if (!rules.some((rule) => rule.engine === query.engine)) return false;
  }
  if (query.barrierId) {
    if (!asArray(pattern.barriers).some((barrier) => barrier.id === query.barrierId)) return false;
  }
  if (query.framework) {
    const applies = asArray(pattern.repair_options).some((option) =>
      asArray(option.applies_to?.frameworks).some((item) => normalizeName(item.name) === normalizeName(query.framework)),
    );
    if (!applies) return false;
  }
  if (query.designSystem) {
    const applies = asArray(pattern.repair_options).some((option) =>
      asArray(option.applies_to?.design_systems).some((item) => normalizeName(item.name) === normalizeName(query.designSystem)),
    );
    if (!applies) return false;
  }
  if (query.strategy) {
    if (!asArray(pattern.repair_options).some((option) => option.strategy === query.strategy)) return false;
  }
  if (query.verificationStatus) {
    const hasStatus =
      pattern.review?.status === query.verificationStatus ||
      asArray(pattern.repair_options).some((option) => option.verification_status === query.verificationStatus);
    if (!hasStatus) return false;
  }
  if (query.reviewStatus && pattern.review?.status !== query.reviewStatus) return false;
  if (query.aaa === true && asArray(pattern.enhancements).length === 0) return false;
  if (query.preference) {
    if (!asArray(pattern.preferences?.mediaFeatures).includes(query.preference)) return false;
  }
  return true;
}

const PROFILES = new Set(['summary', 'repair', 'evidence', 'full']);

function pickOption(option, profile) {
  const base = {
    id: option.id,
    title: option.title,
    strategy: option.strategy,
    summary: option.summary,
    applicability: option.applicability,
    rank: option.rank,
    ranking_reasons: option.ranking_reasons,
    verification_status: option.verification_status,
    last_verified: option.last_verified,
  };
  if (profile === 'summary') return base;
  if (profile === 'repair') {
    return {
      ...base,
      applies_to: option.applies_to,
      guidance: option.guidance,
      compatibility: option.compatibility,
      required_dependencies: option.required_dependencies,
      known_limitations: option.known_limitations,
      licence: option.licence,
      sources: option.sources,
      deprecation: option.deprecation,
      upstream: option.upstream,
    };
  }
  if (profile === 'evidence') {
    return {
      ...base,
      compatibility: option.compatibility,
      sources: option.sources,
      known_limitations: option.known_limitations,
      upstream: option.upstream,
      deprecation: option.deprecation,
    };
  }
  return option;
}

/**
 * Project a pattern to a response profile.
 *
 * - summary: identifiers, barriers, requirements, review status, option ids and applicability.
 * - repair: summary plus implementation guidance, compatibility, verification, and gaps.
 * - evidence: sources, relationships, upstream references, detection, and review evidence.
 * - full: the complete record.
 *
 * Profiles exist because returning the full catalogue record for one repair is
 * wasteful. Consumers must be able to request the full record when needed.
 */
export function projectPattern(pattern, profile = 'full') {
  if (!PROFILES.has(profile)) throw new Error(`Unknown response profile: ${profile}`);
  if (profile === 'full') return pattern;

  const isSummary = profile === 'summary';
  const base = {
    id: pattern.id,
    title: pattern.title,
    summary: pattern.summary,
    component: pattern.component,
    aliases: isSummary ? undefined : pattern.aliases,
    platform: isSummary ? undefined : pattern.platform,
    barriers: pattern.barriers.map((barrier) => ({
      id: barrier.id,
      title: barrier.title,
      wcag: barrier.wcag,
    })),
    requirements: { wcag: pattern.requirements.wcag },
    applicability: pattern.applicability,
    review: isSummary
      ? { status: pattern.review.status, last_verified: pattern.review.last_verified }
      : pattern.review,
    aaa_opportunities: asArray(pattern.enhancements).map((item) => ({
      wcag: item.wcag,
      level: item.level,
      status: item.status,
      recommendation: isSummary ? undefined : item.recommendation,
    })),
    repair_options: asArray(pattern.repair_options).map((option) => {
      if (!isSummary) return pickOption(option, profile);
      return {
        id: option.id,
        strategy: option.strategy,
        verification_status: option.verification_status,
        applicability: { status: option.applicability.status },
        rank: option.rank,
      };
    }),
    assessment_gap_count: asArray(pattern.assessment_gaps).length,
  };

  if (isSummary) {
    base.assessment_gaps = asArray(pattern.assessment_gaps).slice(0, 1);
    return base;
  }

  base.scope = pattern.scope;
  base.detection = pattern.detection;
  base.avoid = pattern.avoid;
  base.verification = pattern.verification;
  base.assessment_gaps = pattern.assessment_gaps;
  base.upstream = pattern.upstream;
  base.sources = pattern.sources;
  base.relationships = pattern.relationships;

  if (profile === 'repair') {
    delete base.sources;
  }

  if (profile === 'evidence') {
    base.repair_options = asArray(pattern.repair_options).map((option) => pickOption(option, 'evidence'));
    delete base.avoid;
  }

  return base;
}

/**
 * Find repair patterns and annotate every returned option with applicability.
 *
 * @param {object} catalogue - generated catalogue.json (or an array of records)
 * @param {object} query - component, wcag, ruleId, engine, barrierId, framework,
 *   designSystem, strategy, verificationStatus, reviewStatus, aaa, context
 * @returns {Array} matching patterns with annotated, ranked repair_options
 */
export function findRepairPatterns(catalogue, query = {}) {
  const patterns = Array.isArray(catalogue) ? catalogue : asArray(catalogue.patterns);
  return patterns
    .filter((pattern) => matchesPattern(pattern, query))
    .map((pattern) => {
      const options = asArray(pattern.repair_options).map((option) => {
        const applicability = isApplicable(option, query.context);
        return { option, applicability };
      });
      const ranked = rankOptions(options);
      const statuses = ranked.map((item) => item.applicability.status);
      const overall = statuses.includes('confirmed')
        ? 'confirmed'
        : statuses.includes('potential')
          ? 'potential'
          : statuses.includes('unknown')
            ? 'unknown'
            : 'incompatible';
      const annotated = {
        ...pattern,
        applicability: {
          status: overall,
          reasons: [`best available option status: ${overall}`, `options evaluated: ${ranked.length}`],
        },
        repair_options: ranked.map((item) => ({
          ...item.option,
          applicability: item.applicability,
          rank: item.rank,
          ranking_reasons: item.ranking_reasons,
        })),
      };
      return projectPattern(annotated, query.profile ?? 'full');
    });
}

function runCli() {
  const [, , dataPath, queryJson] = process.argv;
  if (!dataPath) {
    console.error('Usage: node lib/retrieve.mjs <catalogue.json> \'{{"component":"dialog"}}\'');
    process.exitCode = 2;
    return;
  }
  const catalogue = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  const query = queryJson ? JSON.parse(queryJson) : {};
  console.log(JSON.stringify(findRepairPatterns(catalogue, query), null, 2));
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) runCli();
