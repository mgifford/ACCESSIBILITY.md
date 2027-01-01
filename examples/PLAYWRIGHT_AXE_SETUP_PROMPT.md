---
title: Playwright and axe-core Setup Prompt
last_reviewed: 2027-01-01
---

# Playwright and axe-core Setup Prompt

Use this prompt to ask a coding agent to add automated accessibility checks to a
project that has a web interface. It sets up
[Playwright](https://playwright.dev/docs/accessibility-testing) with
[axe-core](https://github.com/dequelabs/axe-core) and a GitHub Actions workflow.

The result is a regression check. A passing run does not show that a site
conforms to WCAG. Keep testing with a keyboard, with assistive technology, and
with people with disabilities.

## What the Checks Cover

| Group | axe-core selection | Result |
| --- | --- | --- |
| WCAG 2.0, 2.1, and 2.2, Levels A and AA | Tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` | Fails the build |
| axe-core best practices | Tag `best-practice` | Fails the build, reported apart from WCAG |
| Enhanced contrast, WCAG 1.4.6 (AAA) | Rule `color-contrast-enhanced` | Checked only with `prefers-contrast: more`. Fails the build, unless the project chooses to report it |

Best-practice rules are advice from axe-core, not WCAG requirements. This prompt
makes them blocking as a project choice. Do not report them as WCAG failures.

The WCAG and best-practice groups run in light and dark color schemes, with the
default contrast, `prefers-contrast: more`, and `prefers-contrast: less`. Text
must meet AA in all of them. AAA contrast (7:1 for normal text, 4.5:1 for large
text) applies only when the user asks for more contrast. That leaves room for
color and gradients in the default design.

To change only the styles of an existing site, use the shorter
[contrast preferences prompt](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md#sample-prompt-add-contrast-preferences-to-an-existing-design).

## The Prompt

Replace the bracketed values, then paste this into your coding agent.

```text
Set up automated accessibility checks in this repository with Playwright and
axe-core.

Project details:
- How to build and serve the site: [BUILD AND SERVE COMMANDS]
- Pages to test: [PATHS, one for each distinct template]
- States to test: [OPEN MENU, FORM ERROR, DIALOG, OR "NONE"]
- AAA contrast with prefers-contrast: more: [REQUIRE / REPORT]

Before you change anything:
1. Read AGENTS.md, ACCESSIBILITY.md, and SUSTAINABILITY.md if they exist. Follow
   them where they differ from this prompt, and tell me where that happens.
2. Look for existing accessibility checks. Extend or replace them. Do not add a
   second tool that repeats the same work.
3. If the project has no web interface, stop and say so.

Tests:
4. Add @playwright/test and @axe-core/playwright as development dependencies and
   commit the lockfile. Configure Playwright to start the site itself.
5. Test every page in light and dark color schemes, each with the default
   contrast, prefers-contrast: more, and prefers-contrast: less. Use Chromium
   for the contrast tests. page.emulateMedia does not accept "less", so open a
   CDP session and send Emulation.setEmulatedMedia instead.
6. Fail when a page does not load or its main content is missing, so that an
   error page cannot pass.
7. Run these as separate results:
   a. WCAG A and AA: tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa.
      Violations fail the test.
   b. Best practices: tag best-practice. Violations fail the test, but are
      never described as WCAG failures.
   c. Enhanced contrast: rule color-contrast-enhanced, only with
      prefers-contrast: more. Attach the results to the report. Violations
      fail the test, unless I chose REPORT.
   d. Measured contrast: for each mode, attach the lowest contrast ratio that
      axe-core measured, with the element and its two colors. Read it from the
      color-contrast results, for passes as well as violations.
   Measure after color transitions have finished, or turn them off in the test.
8. Check that the installed axe-core version supports each tag and rule.
9. Attach axe "incomplete" results to the report for a person to review.
10. Scan each listed state after reaching it by keyboard.

Styles:
11. If the site has no prefers-contrast: more styles, add them. Use the existing
    design tokens to raise text to 7:1 (4.5:1 for large text), and strengthen
    borders, underlines, and focus indicators. Cover light and dark.
12. Keep the default colors at AA. Do not raise them to AAA. If the site has no
    prefers-contrast: less styles, add softer ones: no pure black or white, and
    quieter borders and shadows. Keep text at 4.5:1 or more (3:1 for large
    text). List colors that need a design decision instead of changing them.
13. Do not override the user's palette when forced-colors: active applies.

Continuous integration:
14. Run the checks on pull requests and on pushes to the default branch. Give
    the workflow read-only permissions, a timeout, and a concurrency group that
    cancels outdated runs.
15. Pin actions to full commit SHAs with a version comment. Configure Dependabot
    for npm and GitHub Actions.
16. Install only the browsers the tests use. Upload the report only when a test
    fails, and keep it for a short time.
17. Never hide a failure with "|| true" or continue-on-error.

Exceptions:
18. Fix violations rather than excluding them. If one cannot be fixed now, limit
    the exception to one rule and one selector. Record the reason, user impact,
    owner, and review date in ACCESSIBILITY.md.

Prove that it works:
19. Add a temporary WCAG failure and a temporary best-practice failure. Confirm
    that each one fails the check, then remove them.
20. Confirm that the contrast tests really apply the prefers-contrast: more and
    less styles, for example with matchMedia or a computed color.
21. Document in ACCESSIBILITY.md what runs, where, and what it cannot detect.

Finish with a summary: files changed, tool versions, test results, colors
that need a decision, exceptions, and the manual checks a person still needs to do.
Do not claim WCAG conformance.
```

## Reference Test

This is one way to meet the test requirements. Save it as
`tests/accessibility/axe.spec.ts`, and set `baseURL` and `webServer` in
`playwright.config.ts`. It was run with Playwright 1.66.1 and axe-core 4.14.1.

```typescript
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const paths = ['/'];
const requireEnhancedContrast = true;

// The lowest text contrast that axe-core measured, with the colors it used.
function lowestContrast(results: Awaited<ReturnType<AxeBuilder['analyze']>>) {
  return [...results.passes, ...results.violations]
    .filter(({ id }) => id === 'color-contrast')
    .flatMap(({ nodes }) => nodes)
    .map((node) => ({ target: node.target.join(' '), ...node.any[0]?.data }))
    .filter(({ contrastRatio }) => contrastRatio > 0)
    .sort((a, b) => a.contrastRatio - b.contrastRatio)[0];
}

const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const path of paths) {
  for (const colorScheme of ['light', 'dark'] as const) {
    for (const contrast of ['no-preference', 'more', 'less']) {
      test(`${path} (${colorScheme}, contrast: ${contrast})`, async ({ page }, testInfo) => {
        // page.emulateMedia does not accept contrast: 'less', so use CDP (Chromium only).
        const cdp = await page.context().newCDPSession(page);
        await cdp.send('Emulation.setEmulatedMedia', {
          features: [
            { name: 'prefers-color-scheme', value: colorScheme },
            { name: 'prefers-contrast', value: contrast },
            { name: 'prefers-reduced-motion', value: 'reduce' },
          ],
        });
        const response = await page.goto(path);
        expect(response?.ok()).toBe(true);
        await expect(page.getByRole('main')).toBeVisible();
        expect(
          await page.evaluate((c) => matchMedia(`(prefers-contrast: ${c})`).matches, contrast),
        ).toBe(true);

        const wcag = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
        const bestPractice = await new AxeBuilder({ page })
          .withTags(['best-practice'])
          .analyze();
        const groups: Record<string, typeof wcag> = { wcag, bestPractice };
        if (contrast === 'more') {
          groups.enhanced = await new AxeBuilder({ page })
            .withRules(['color-contrast-enhanced'])
            .analyze();
        }

        await testInfo.attach('lowest-contrast.json', {
          body: JSON.stringify(lowestContrast(wcag) ?? null, null, 2),
          contentType: 'application/json',
        });

        for (const [name, results] of Object.entries(groups)) {
          await testInfo.attach(`${name}.json`, {
            body: JSON.stringify(
              { violations: results.violations, incomplete: results.incomplete },
              null,
              2,
            ),
            contentType: 'application/json',
          });
        }

        // Soft assertions report every group before the test fails.
        expect.soft(wcag.violations, 'WCAG 2.2 A and AA').toEqual([]);
        expect.soft(bestPractice.violations, 'axe-core best practices').toEqual([]);
        if (requireEnhancedContrast && groups.enhanced) {
          expect.soft(groups.enhanced.violations, 'Enhanced contrast (AAA)').toEqual([]);
        }
      });
    }
  }
}
```

## Limits

- axe-core has one rule for the criteria added in WCAG 2.2: `target-size`, for
  2.5.8 Target Size (Minimum). Test the other new criteria by hand.
- A clean `color-contrast-enhanced` result covers only text that axe-core could
  measure. Review `incomplete` results, such as text over images and gradients.
  For a gradient, measure the text against the lightest and darkest colors behind
  it by hand.
- `page.emulateMedia` accepts `prefers-contrast: more`, but not `less`. The test
  above uses the Chrome DevTools Protocol for both, so it runs in Chromium only.
  Emulation does not replace a check with real operating system settings.

## Related Guidance

- [CI/CD Accessibility](./CI_CD_ACCESSIBILITY_BEST_PRACTICES.md)
- [Color Contrast](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md), including
  `prefers-contrast` and `forced-colors` patterns
- [Beyond AA](./BEYOND_AA_BEST_PRACTICES.md)
- [Behavioral Accessibility Automation](./BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md)
- [Manual Accessibility Testing](./MANUAL_ACCESSIBILITY_TESTING_GUIDE.md)
- [Browser Testing Workflow](./BROWSER_TESTING_WORKFLOW.yml)

## References

- [Playwright: Accessibility testing](https://playwright.dev/docs/accessibility-testing)
- [Playwright: `page.emulateMedia`](https://playwright.dev/docs/api/class-page#page-emulate-media)
- [axe-core rule descriptions](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- [Understanding SC 1.4.6: Contrast (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html)
- [Media Queries Level 5: `prefers-contrast`](https://www.w3.org/TR/mediaqueries-5/#prefers-contrast)
- [CSS User Preference Media Queries](https://dev.to/grimicorn/css-user-preference-media-queries-build-accessible-experiences-without-javascript-4k2g),
  a practitioner introduction
