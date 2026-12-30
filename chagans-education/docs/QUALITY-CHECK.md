# Verification and launch checklist

## Automated tests
The npm check script builds both React bundles and runs six Node test cases:
- Resolves and server-renders every canonical generated public URL; verifies sampled rendered anchors; resolves all student and admin sections.
- Direct URL requests (including nested profile pages), per-page SEO metadata, sitemap XML, robots, 404, brochure and ranged MP4 asset requests.
- Catalogue filters, advisor matching and authorization.
- Account registration, profile changes, saved colleges, review and learning completion.
- Common/direct applications, reference lookup, simulated receipt, enquiry, report, scholarship request, newsletter.
- Admin login, record status updates, creation/editing of catalogue records, password change and logout.

Bundled catalogue: 1,061 public URLs, 11 student dashboard sections, 10 admin sections, plus dynamic admin editors and application tracking references. Public routes are generated from data, not copied line-by-line.

## Interactive visual checks
Chromium/Playwright smoke test exercised home, search, comparison, college profile tabs, registration, local application submission and mobile navigation. Desktop at 1440x900 and mobile at 390x844 were inspected: no horizontal overflow on the homepage and no JavaScript page/console errors in the successful smoke run. The mobile hero and floating comparison-support controls were adjusted after screenshot inspection.

## Not a production certification
The tests check representative browser workflows and automated route/API behavior. They do not certify 10/10 SEO rankings, all assistive technology/browser combinations, security, load, or actual third-party admissions. External exam sites are external, not controlled by the application. The references' authenticated data and original backend cannot be verified. No real payment, email, SMS, OTP or actual counselling service is configured. Always use dummy/test data until integrations and production safeguards are implemented.
