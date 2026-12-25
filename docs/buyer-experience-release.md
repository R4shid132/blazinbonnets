# Buyer experience review, 24 December 2026

This is a review branch of the existing site, not a published release. It keeps the verified logo and uploaded vehicle media. No live database migration, lead submission, message, payment or subscription change is part of this branch.

## What changed
- Mobile-first homepage and inventory with a direct, car-specific path to the enquiry form and WhatsApp.
- Removed public unverified monthly finance, blanket inspection and readiness claims. Prices and recorded mileage are not refreshed valuations. Confirm seller, condition, exact mileage, MOT, availability and asking price before advertising each listing.
- Distinguish legal registered office from viewing appointment location.
- Native email/telephone inputs, input labels and mobile keyboard clearance. Reduced-motion support; user-controlled gallery. Route-split backend/admin chunks.
- Client-side input validation and explicit database acknowledgement for admin status/deletion. Existing RLS policies are unchanged.

## Release gates
1. Review actual vehicle facts and owner-approved viewing location/contact channels; do not imply finance, warranty or stock status without evidence. Check online company disclosures and any required privacy/cookie notices. The site contact data and analytics configuration need owner verification.
2. Verify customer-facing and admin-only flows in a safe preview/test environment. Use a controlled synthetic enquiry with explicit approval and ensure the operator sees it, including vehicle ID; remove controlled test data afterward only if authorised. Do not send a customer message or test a real payment.
3. Verify native Android keyboard/tap, dismissal and preserved form text on a real device. Check responsive photos and cards, mobile overflow, navigation, accessibility, focus, and page load. The component tests are not a substitute for device verification.
4. Make a separate controlled backup and verify row-level policies and abuse controls on the target backend before applying database or role changes. The existing migrations allow public insert subject to basic checks; they are not proof of deployed permissions.
5. Review preview, then publish only on an explicit owner release decision. Git main and original Lovable version remain the rollback reference.

## Build notes
The existing npm lockfile does not match package.json. The local test install used npm without rewriting lockfiles; do not treat this as a reproducible clean install. Verify the Lovable/Bun lock build in preview before publishing. Sources: Companies House trading disclosures (gov.uk/running-a-limited-company/signs-stationery-and-promotional-material); FCA motor dealer guidance (fca.org.uk/firms/authorisation/consumer-credit-brokers/motor-dealers); gov.uk/check-mot-history. This is not legal certification.

## DVSA verification, 25 December 2026
Official vehicle MOT history checked by registration at https://www.gov.uk/check-mot-history. This confirms MOT expiry and dated test readings, not current odometer, condition or readiness.

The four dated pass readings, expiry dates, original workbook readings and outstanding corroboration are stored as structured `evidence` on each vehicle in [`src/data/vehicles.ts`](../src/data/vehicles.ts), updated in place rather than maintaining a second stock master.

The review uses the newer test readings for Hyundai and Viva, explicitly dated and not represented as current odometer confirmation. Audi and BMW retain the later workbook readings pending physical verification. Latest Viva advisories cover front brake disc, TPMS, exhaust mounting, oil leak, rear shock misting and plate deterioration. Audi advisories include suspension bushes and oil leak; BMW rear brake disc and pad wear. Do not assert repairs have been performed. Current prices, readiness, seller ownership, odometer and availability still require confirmation.

Public Google Maps lists 76 Lord Street and 24-hour access every day; the registered office is not verified as a staffed viewing location. Confirm actual arrangements before changing public hours or the pin. No published site or Business Profile changes made.

## Reconcile vehicle records automatically when a stock task needs them
1. Normalize the existing registration; confirm the match to make/model and registration year. Read the prior evidence and any newer stock workbook or owner-provided document; do not reload unrelated archives.
2. Query [DVSA MOT history](https://www.gov.uk/check-mot-history) for actual test date/outcome, recorded mileage, expiry and relevant advisories. Use [DVLA vehicle enquiry](https://www.gov.uk/get-vehicle-information-from-dvla) for primary tax and vehicle identity details when needed.
3. Compare available free [CarCheck](https://www.carcheck.co.uk/) fields as secondary evidence; it aggregates sources, so agreement is not independent proof. Check VIN against the owner's V5C and physical vehicle internally before using it to reconcile identity or manufacturer specification. Do not publish full VIN or V5C document numbers. Do not bypass security checks, pay for reports, or transmit nonpublic identifiers without appropriate approval.
4. Update only the existing structured vehicle evidence, timestamp and changed fields. Retain the previous revision in version history; record conflicting values separately, and leave unknowns unverified. Owner's physical odometer reading, current availability, sale price and roadworthiness are separate from MOT history. Never infer them from a registration or VIN check.
5. Verify all records have a matching registration, dated source evidence and no misleading display, then recheck at the next relevant stock action or release. No new schedule, scraping infrastructure, external messages or public publish by default.

CarCheck attempted for Viva on 25 December; its security verification did not complete. No CarCheck vehicle result or VIN confirmation was obtained. No purchase was made. The remaining registrations are not yet checked there.

## 25 December buyer clarity follow-through
Inventory cards and detail page now distinguish recorded mileage and dated DVSA expiry, label the elapsed expiry appropriately, and disclose that current roadworthiness and odometer are not confirmed. Seven date-boundary and record checks passed against the saved helper independently; equivalent regression cases are in the existing buyer-flow test suite. A clean Windows checkout could not install the existing dependency ranges: registry ETARGET for playwright@1.66.1; testing an exact 1.57.0 pin in the disposable checkout then exposed ETARGET for nanoid@^3.3.20. No dependency or production configuration change was committed. Full application tests/types/build and rendered preview for these latest changes remain outstanding until a reproducible dependency install succeeds. Earlier 24 December build does not verify this revision. No published site changes.

## 25 December release gate follow-through
The previous dependency blocker was resolved without changing package.json or any lockfile: in a disposable checkout of f33ab9d use official Bun 1.5.0 with integrity-checked package bytes and run bun install --frozen-lockfile --ignore-scripts. All 500 dependencies installed against existing bun.lock; do not use drifting npm resolution as the release procedure. Node 26.13.1: node node_modules/vitest/vitest.mjs run (24 tests, 4 suites passed on final gallery change), node node_modules/typescript/bin/tsc -p tsconfig.app.json --noEmit (passed), node node_modules/vite/bin/vite.js build (passed). No production deployment, no dependencies changed.
Local built browser smoke (Chrome headless, isolated profile, 390×844 and 1440×900, all non-local requests blocked): home, inventory, Hyundai detail, car-specific contact and signed-out admin redirect passed at each size; zero horizontal overflow, zero page errors; contact selection verified, no real inquiry sent. Hyundai local photo loaded in both sizes. Three inventory photos use Lovable-hosted virtual asset paths absent from standalone build; gallery now shows an accessible truthful unavailable-photo/video message and retains separate available sources (two additional regression tests). Verify the actual hosted preview assets before publishing. Existing source migration files show lead tables protected by RLS, authorized admin read/update/delete, and restricted anonymous insert; this is source review only, not evidence applied to the live database. Final release remains blocked on live hosted asset/enquiry/RLS verification and current owner-confirmed availability, mileage, pricing, viewing arrangements and roadworthiness.
