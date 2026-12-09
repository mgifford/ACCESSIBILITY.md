---
title: Technology context model
---

# Technology context model

A repair recommendation is only useful if it fits the technology the project
actually uses. The technology context is a small, extensible description of the
application being assessed or developed. It is an input to retrieval, not a
claim that a dependency is present.

The machine-readable contract is
[`schemas/technology-context.schema.json`](./schemas/technology-context.schema.json).
An illustrative populated context is
[`data/technology-context.example.yaml`](./data/technology-context.example.yaml).

## Shape

```yaml
schema_version: "1.0"
platform: web
completeness: partial

frameworks:
  - name: drupal
    version: "11"
    version_status: declared
    evidence:
      - composer.json
      - composer.lock

component_libraries:
  - name: project-design-system
    version: "2.1"
    version_status: declared
    evidence:
      - package.json

design_systems:
  - name: uswds
    version: "3"
    version_status: declared
    evidence:
      - package.json

languages:
  - html
  - css
  - javascript
  - php

dependencies:
  - name: "@uswds/uswds"
    version: "3.14.0"
    version_status: installed
    scope: runtime
    evidence:
      - package-lock.json

constraints:
  prefer_native_html: true
  prefer_existing_dependencies: true
  upstream_first: true
  avoid_unnecessary_dependencies: true

accessibility:
  conformance_target: WCAG-2.2-AA
  consider_applicable_aaa: true

unknowns:
  - The installed React version is not resolved from the lockfile.
  - Whether the project uses its own dialog component or the Drupal dialog API is not established.
```

## Version status is not one thing

A technology can be present in four different senses. The model records which
one applies:

| Status | Meaning | Example evidence |
| --- | --- | --- |
| `declared` | Named in a manifest, configuration file, or user constraint, but not resolved | `package.json` dependency range, `composer.json` requirement |
| `installed` | Resolved in a lockfile or installed dependency tree | `package-lock.json`, `composer.lock`, `node_modules` |
| `detected` | Observed in imports, framework configuration, build output, or rendered markup | `import` statements, `settings.php`, a rendered component |
| `unknown` | The technology is present but its version was not established | A framework name in a repository README with no version |

Do not infer that a dependency is installed merely because it appears in an
example, a documentation page, a screenshot, or a commented-out import.
Documentation is evidence of a claim, not of installation.

## Deriving context from evidence

Inspect, in roughly this order:

1. **Manifests and lockfiles:** `package.json` and lockfiles, `composer.json` and
   `composer.lock`, `pyproject.toml`, `requirements.txt`, `Gemfile.lock`, and
   platform-specific manifests.
2. **Framework configuration:** routing, rendering, and build configuration that
   identifies the framework and major version.
3. **Imports and component manifests:** the components the application actually
   renders, including design-system packages and local component libraries.
4. **Storybook and design tokens:** component inventories, variants, and token
   sources that reveal the design system.
5. **Existing tests:** fixtures and tests often reveal supported browsers,
   components, and interaction states.
6. **Repository documentation and user constraints:** useful for intent, but
   record it as `documentation` or `user-supplied` evidence, not installation.
7. **Rendered output:** the most reliable evidence of what the user receives,
   especially for server-rendered or CMS-generated markup.

Record the paths or file names inspected in `evidence`. This makes the context
auditable and lets a reviewer see why a framework was considered present.

## Partial context and uncertainty

Partial context is valid. The model requires only `schema_version`, `platform`,
and `completeness`. Everything else is optional.

- `completeness: complete` means manifests, lockfiles, and imports were
  inspected for the scoped application.
- `completeness: partial` means some evidence was inspected.
- `completeness: minimal` means only user-supplied constraints are available.
- `completeness: unknown` means there is no reliable evidence.

Retrieval must not treat an absent technology as incompatible when the context
is `minimal` or `unknown`. It should return `unknown` compatibility and explain
what evidence would resolve it. When the context is `complete`, absence is
meaningful and can produce `incompatible`.

Use `unknowns` for unresolved questions. An empty `unknowns` array means no
known unknowns; it does not prove the context is complete.

## How retrieval uses context

The reference implementation in [`lib/retrieve.mjs`](./lib/retrieve.mjs)
evaluates each repair option against the context and returns one of four
compatibility states:

| State | Meaning |
| --- | --- |
| `confirmed` | The option's declared platform, framework, dependency, and version constraints match known context. |
| `potential` | The option could apply, but the context lacks a version or the project must make an adoption decision. |
| `unknown` | There is not enough context to decide. The option is returned with a reason and is not discarded. |
| `incompatible` | The context is complete enough to show that the option does not apply (for example, a framework the project does not use). |

The retrieval layer does not install dependencies, choose a package manager, or
decide that a project should adopt a library. It returns the option with its
required dependencies and the evidence needed to decide.

## Example query

```js
import { findRepairPatterns } from './lib/retrieve.mjs';
import fs from 'node:fs';

const catalogue = JSON.parse(fs.readFileSync('./generated/repair-patterns/catalogue.json', 'utf8'));
const patterns = findRepairPatterns(catalogue, {
  component: 'dialog',
  ruleId: 'aria-dialog-name',
  engine: 'axe-core',
  context: {
    schema_version: '1.0',
    platform: 'web',
    completeness: 'partial',
    frameworks: [{ name: 'drupal', version: '11', version_status: 'declared' }],
    constraints: { prefer_existing_dependencies: true, upstream_first: true },
    accessibility: { conformance_target: 'WCAG-2.2-AA', consider_applicable_aaa: true },
  },
});

for (const result of patterns) {
  console.log(result.id, result.applicability.status, result.applicability.reasons);
}
```

The result includes every pattern that matches the query. Each repair option is
annotated with its applicability, compatibility state, and reasons; options that
are incompatible are kept and labelled rather than silently removed.

## Limitations

- The context describes technology, not design intent, content, user needs, or
  organizational constraints. Those still require human decisions.
- Version ranges are recorded as strings. The reference implementation compares
  major versions only where it can do so safely; it does not implement a full
  semver solver.
- A framework being present does not prove that a particular component is
  available, used, or accessible.
- The model does not replace reading the project's own `ACCESSIBILITY.md`,
  architecture documentation, or dependency policy.
