# Brandworld Lenovo Test Plan

## Scope & Assumptions
- **Scope**: Public marketing/content site — homepage, campaigns/landing pages, articles, asset downloads, search, contact/newsletter forms, media, localization, cookie banner, social/third-party embeds.
- **Assumptions**: Fresh browser context per test; staging environment available; no privileged test accounts required.

## Environments & Matrix
- **Browsers**: Chromium, Firefox, WebKit
- **Viewports**: Desktop 1920x1080, 1366x768; Tablet 768x1024; Mobile 375x667
- **Network**: Offline, Slow 3G, Fast 4G
- **Locales**: en-US + site locales
- **Environments**: staging (primary), prod (smoke only)

## Prioritization
- **Smoke**: homepage load, main nav, search, representative campaign, contact form submit, cookie consent, video play.
- **Regression**: content pages, downloads, social links, locale switch, accessibility basics.
- **Exploratory**: interactive components, animations, third-party degrade.

## Test Data & Fixtures
- **Search terms**: representative product/campaign keywords
- **Contact**: seeded emails for verification
- **Downloads**: sample asset IDs
- **Fixtures**: mocked API responses for deterministic tests; subset of integration tests against live APIs

## Automation Strategy (Playwright)
- **Test types**: smoke, regression, e2e, a11y, perf
- **Selectors**: prefer stable attributes (`data-testid`, ARIA roles)
- **Isolation**: fresh context per test; clear storage between tests
- **Retries**: 1 retry for network-dependent tests
- **Parallelization**: per-project browser matrix in CI
- **Artifacts**: traces/screenshots/videos on failure; network logs for debugging
- **A11y**: integrate axe checks
- **Visual**: snapshot baselines for key pages
- **Network control**: route mocking for failure cases

## Key Test Scenarios (independent; start blank)

### 1. Homepage — Load & Hero
- **Steps**: Open root URL; assert HTTP 200 and hero visible; verify primary CTA navigates correctly
- **Expected**: Hero loads within performance threshold; CTA works; no critical console errors
- **Success criteria**: Hero media displays, CTA navigates to target, Lighthouse score acceptable

### 2. Primary Navigation
- **Steps**: Open each top-level menu item; navigate to linked page; verify breadcrumbs/H1
- **Expected**: Links working; page headers match expectations
- **Failure condition**: 404s, broken links, mismatched titles

### 3. Global Search & Filters
- **Steps**: Search with valid term; assert results; apply available filters; verify empty-state message for no results
- **Expected**: Relevant results returned; filters reflected in URL; empty state informative
- **Success criteria**: Results load, filters persist, no irrelevant results

### 4. Campaign / Landing Page
- **Steps**: Load campaign page; interact with carousel/tabs; test share and deep-linking
- **Expected**: Interactive elements operable; ARIA attributes present; share links functional
- **Success criteria**: All elements accessible, no console errors

### 5. Asset Library / Downloads
- **Steps**: Filter assets by type; initiate download; confirm content-type and response status
- **Expected**: Download succeeds with proper headers/MIME type
- **Failure condition**: 404 on asset, incorrect content-type, incomplete file

### 6. Contact / Newsletter Form
- **Steps**: Submit valid form; assert success message; validate client-side errors for invalid input
- **Expected**: Success confirmation shown; validation messages appear; form data captured
- **Success criteria**: Form submits, success message visible, no PII in logs

### 7. Media Playback
- **Steps**: Play/pause/seek video; toggle captions; test under slow 3G network
- **Expected**: Playback starts/adapts; captions present if available; adaptive streaming works
- **Failure condition**: Video stalls, captions missing, full-screen broken

### 8. Localization (i18n)
- **Steps**: Switch locales; verify translated strings, date/number formats, locale-preserving links
- **Expected**: No untranslated placeholders; correct locale formats; meta lang tags accurate
- **Success criteria**: Content in correct language, locale-specific URLs, meta tags correct

### 9. Accessibility (A11y)
- **Steps**: Keyboard-only navigation through header/footer/forms; run automated axe checks; verify focus states
- **Expected**: No critical WCAG failures; forms reachable; focus visible
- **Success criteria**: WCAG AA compliance, keyboard shortcut discover, focus indicators present

### 10. Responsive & Visual Regression
- **Steps**: Capture snapshots at multiple viewports; compare against baseline
- **Expected**: No major layout regressions; acceptable CLS
- **Failure condition**: Broken layouts, unexpected visual changes, CLS > 0.1

### 11. Performance & Core Web Vitals (CWV)
- **Steps**: Measure FCP, LCP, CLS under Fast 4G and Slow 3G; run Lighthouse on key pages
- **Expected**: Meet SLA targets; identify heavy assets
- **SLA targets**: LCP < 2.5s (desktop fast 4G), FCP < 1.8s, CLS < 0.1

### 12. Link Integrity & SEO
- **Steps**: Crawl site for 4xx/5xx errors; validate canonical tags, sitemap, robots.txt, meta titles/descriptions
- **Expected**: No broken links; SEO meta tags present and correct
- **Failure condition**: 404s, missing canonical, untranslated meta, invalid sitemap

### 13. Third-party Integrations
- **Steps**: Confirm analytics network calls fire; verify social embeds load; test CDN fallbacks
- **Expected**: Analytics events visible; graceful fallback on third-party failure
- **Success criteria**: Network calls logged, embeds render, no page break on missing CDN

### 14. Offline & Error States
- **Steps**: Simulate offline mode; attempt actions requiring network; verify error UI and cached pages
- **Expected**: Graceful error messaging; no crashes; cached content available
- **Failure condition**: Blank page on offline, cryptic errors, uncaught exceptions

## Edge Cases
- Long content overflow, missing/broken images, large asset downloads (>100MB)
- Cookie banner blocking critical actions
- Concurrent form submissions
- Rate-limiting/CAPTCHA triggers
- Unsupported file types for download
- Locale/URL mismatch scenarios

## Metrics & SLAs
- **Load**: LCP < 2.5s (desktop fast 4G), FCP < 1.8s, CLS < 0.1
- **Functional**: 99% critical flow pass-rate in CI for release
- **Coverage target**: 80% code coverage on client-side logic

## Deliverables
- Playwright smoke test suite (critical workflows)
- Regression test suite (comprehensive coverage)
- A11y automated checks (axe integration)
- Visual regression baselines
- CI configuration for multi-project matrix
- Performance audit reports

## Example Playwright Commands
```bash
# Run smoke tests on Chromium
npx playwright test --project=chromium --grep "@smoke"

# Run accessibility tests
npx playwright test --grep "@a11y"

# Run performance tests
npx playwright test --grep "@perf"

# Run all tests with reporting
npx playwright test --reporter=html