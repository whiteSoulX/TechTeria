---
name: techteria-quality-and-release
description: Use when changing TechTeria code, adding dependencies, testing pages or APIs, preparing a Vercel preview, or releasing to production.
---

# TechTeria quality and release

Read `package.json`, `README.md`, and the relevant code before choosing checks. Follow existing project scripts and keep changes scoped.

## Verify changes

- Run the production build with `npm run build`; use existing test or lint scripts if present. Do not claim checks that were not run.
- For generated project/blog pages, verify source data and generated routes; the build runs page generation.
- For lead/API changes, test valid input, invalid input, configured delivery, and failure behavior with owner-controlled test details. Do not send test messages to real prospects.
- For visual changes, check key pages on a narrow phone-sized viewport and desktop, English and Bangla, keyboard navigation, visible focus, contrast, and reduced-motion behavior.
- For admin changes, verify unauthenticated access is denied and one owner's data cannot be read or changed without authorization.
- For analytics, verify event names, attribution, denominators, and that personal contact data is excluded.

## Release safely

- Use a preview deployment first. Confirm the preview URL, forms, APIs, and environment configuration before production.
- Do not publish unverified prices, discounts, timelines, reviews, or guarantees.
- Production deployment, data migrations, credential changes, and external messages require explicit owner approval.
- Preserve a rollback path and report deployment or test failures plainly; never describe a preview as production.

Treat build output and dependency advisories as evidence. Do not suppress failing checks or modify unrelated code to make a release appear successful.
