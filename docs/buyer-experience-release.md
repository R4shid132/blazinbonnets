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

## DVSA verification, 24 December 2026
Official vehicle MOT history checked by registration at https://www.gov.uk/check-mot-history. This confirms MOT expiry and dated test readings, not current odometer, condition or readiness.

| Vehicle | Last recorded pass | MOT expiry | Last test miles | Stock workbook miles |
| --- | --- | --- | ---: | ---: |
| Hyundai ET65 TVL | 20 Jan 2026 | 19 Jan 2027 | 87,669 | 87,645 |
| Viva HG65 OFD | 9 Nov 2026 | 8 Nov 2027 | 58,393 | 57,442 |
| Audi SH62 EXL | 9 Nov 2024 | 17 Nov 2025 (expired) | 151,452 | 156,119 |
| BMW WF14 EVH | 6 Feb 2025 | 5 Feb 2026 (expired) | 121,474 | 131,400 |

The review uses the newer test readings for Hyundai and Viva, explicitly dated and not represented as current odometer confirmation. Audi and BMW retain the later workbook readings pending physical verification. Latest Viva advisories cover front brake disc, TPMS, exhaust mounting, oil leak, rear shock misting and plate deterioration. Audi advisories include suspension bushes and oil leak; BMW rear brake disc and pad wear. Do not assert repairs have been performed. Current prices, readiness, seller ownership, odometer and availability still require confirmation.

Public Google Maps lists 76 Lord Street and 24-hour access every day; the registered office is not verified as a staffed viewing location. Confirm actual arrangements before changing public hours or the pin. No published site or Business Profile changes made.
