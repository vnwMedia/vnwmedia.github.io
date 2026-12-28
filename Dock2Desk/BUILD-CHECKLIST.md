# Dock2Desk prototype — build and acceptance checklist

The GitHub Pages demo is public and uses fictional records only. All payments, email delivery, support approvals and server uploads are simulated. The existing Upright production environment is outside this build.

| Area | Current demonstration | Remaining acceptance work |
|---|---|---|
| Public website | Landing page, plan comparison, trial and signup routing, customer login entry | Final branding, accessible responsive QA, approved terms/privacy and contact channels, production domain, contact/demo inquiry delivery and analytics |
| Account identity | Demo gate, required fields, fictional verification, duplicate company rejection, access requests | Individual credentials, verified email delivery, invited member acceptance, password recovery, MFA, secure sessions and tenant membership |
| Checkout and subscription | Three approved-for-review price examples, successful/declined/delayed simulated payment, demo trial conversion and expiry, billing invoices | Hosted checkout and taxes, payment webhooks and idempotency, real email invitation redemption, actual prorated quotes/approval, renewal recovery, production retention policy; demo cancellation and record export implemented |
| Company onboarding | First location, crew, optional colleague and warehouse name | Real site assignments, inventory opening stock, multi-location access and first-task walkthrough per package |
| Team operations | Editable work-order creation, assignment, count validation, exception notes, typed and optional drawn acknowledgment, photo completion gate, local PDF generation | Production authentication, full existing workflow parity, enforce assignment and evidentiary integrity, mobile signature QA |
| Operations | Demo dealer-specific requests, dispatch assignment, partial refusal, linked return pickup and reports | Server-enforced dealer identity and isolation, operational edge cases and production parity |
| Warehouse | Receive stock by SKU/site/bin, request and partially release quantities, send and partially receive transfers, reconcile outstanding stock | Inventory concurrency, WMS PDF/packing slips, secure QR/report delivery, real location membership and production parity |
| Photos | Real JPEG resizing, thumbnail, high detail, file hash duplicate prevention, 15-photo cap, browser persistence and simulated retry/completion | Mobile camera and file-format coverage, weak connection, simultaneous drivers, resumable private storage, server checksum/confirmation, immutable evidence workflow, retention and export |
| Platform owner | Portfolio, account detail, onboarding, membership controls, trial invitations, payment reconciliation, write-only audit entries, quotes and support request preview, reports, storage statistics | Separate named owner logins, MFA, owner permission policy, scoped support approval and expiry, invoice webhook reconciliation and actual dunning, data export and operational alerts, immutable audit log |
| Platform operations | Launch readiness view | Separate hosting, database and storage, automated tenant tests, logs/monitoring, error alerts, backups and restore exercise, staged rollout, production security review |

## Scope guardrails
- No real client data, production assets, source exports, secrets or financial account details in this public repository.
- Prototype-only GitHub Pages; no changes to the current live application's infrastructure or repositories.
- Keep owner and subscriber permissions separate in production. The demo role switch and login are presentation features, not authentication.
- Verify each acceptance item prior to claiming production readiness.

## Operational prototype acceptance
- Create a structured job, record accepted and exception counts with recipient acknowledgment, attach optimized evidence, complete, and download the local PDF.
- Dealer A requests delivery; Dealer B cannot see A’s request in the demo role; manager assigns; crew records partial refusal; manager creates one linked return pickup.
- Receive ten stock units, request six, release four and then two; verify on hand and outstanding quantities. Send four units to a second location, receive three then one, and reconcile transit.
- Assisted trial invitation is redeemed into the same demo company without a paid invoice or duplicate workspace.
- All production account, email, payment, upload, QR and storage integrations remain separate work.

## Mobile acceptance result — December 28, 2026
All three plans passed the browser walkthrough from landing-page signup to job signoff, photo evidence, completion PDF and owner overview at the tested mobile viewport sizes. Library and rear-camera inputs are implemented; JPEG/EXIF orientation, WebP, PNG, high-detail mode, 15-photo cap, offline simulation and duplicate handling were exercised. Physical iPhone/Android capture, HEIC/HEIF, real network interruption, touch signatures and authenticated cloud uploads remain required acceptance tests. See QA-RESULTS.md.

## Follow-up fixes — December 28, 2026

The eight reviewed gaps have prototype corrections: combined-site pricing, duplicate renewal protection, plan role eligibility, authorized capacity changes, downgrade safeguards, job editing/reassignment, named crews and location registry, and warehouse release evidence/PDF. Owner-generated expansion quote now routes to customer approval; customer confirmed $349 → $448 in the published demo. Regression result: 96/96 checks passed; see QA-RESULTS.md for evidence.

Still open for approval/pre-production: complete parity with existing workflows (including secure QR reports, packing slip parsing, linked return/warehouse reconciliation); registry-constrained legacy WMS locations; server-enforced role and site membership; production seat reduction and billing cycle policy; actual billing/email/private uploads; physical iPhone/Android HEIC, camera, signature and real connectivity tests; tenant isolation/concurrency, monitoring/backups and staging. GitHub Pages remains the review environment only. No Vercel/live app changes and no local development copy.


## Extended operational pass — December 28, 2026

- [x] Warehouse registry-constrained receipt, pull and transfer; facility-specific demo scopes and explicit legacy mapping.
- [x] Structured copied packing slip or CSV/text import, quantity preview, short/backorder and duplicate receipt protection (paste flow browser-tested; CSV input logic tested).
- [x] Linked pickup completion and partial warehouse intake: available stock vs quarantined units; duplicate/over-receipt blocked.
- [x] Expiring QR graphic and read-only report link, one report's photos/PDF and revoke in open tab (browser-local only).
- [x] Customer approval/decline of demo support request, ending session; unused paid seat reduction with explicit consent; fictional company switching.
- [x] Photo compression budget accounts for already-small source images; label if conversion still grows image.
- [x] Fresh Team, Operations and Warehouse signup/payment simulation through evidence upload, completion PDF, and owner portfolio/storage QA. 125/125 in-memory regression assertions passed.

**Still open before production or full parity approval:** native PDF/scanned packing-slip extraction/OCR on representative user-provided documents; CSV file picker acceptance; quarantine disposition, real cross-device QR scans and attachments; authenticated user/tenant/site assignments, server storage and upload confirmation, real charge/tax/proration/renewal cycle policy, real emails, concurrency, device testing, backup/restore. Do not deploy to Vercel or access production data until separately authorized. All prototype source and documentation stay in GitHub.


## PDF / QR / quarantine extension — December 28, 2026

- [x] PDF text and image-only English OCR reader implementation, fully vendored in Dock2Desk; review required before stock receipt; original attachment and duplicate file hash guard.
- [x] Original PDF attachment download controls on receiving history and specific job report, including local read-only QR report.
- [x] Fixed public fictional cross-device QR sample with synthetic evidence image and two PDF documents. Independent decoder confirmed both sample and browser-local report QR payloads.
- [x] Quarantine disposition ledger, available inventory release or disposal, notes, scope and quantity guards.
- [x] 140/140 mocked logical regression checks on re-fetched committed source; static actual SVG decoded independently and sample PDFs structurally validated.
- [ ] Run qa-browser.html actual PDF/OCR/QR/fetch smoke tests on published GitHub Pages, confirm Pages deployment, complete actual PDF picker/preview/duplicate/attachment workflow and re-walk Team/Operations/Warehouse in a browser. Browser/desktop connection unavailable for this pass.
- [ ] Physical iPhone and Android scanning/camera/HEIC/cellular tests and representative redacted packing slips.
- [ ] Production authentication, server-enforced tenant/site membership, private cross-device report tokens and storage, secure file processing, actual billing/email, concurrency, backups/recovery and vendor dependency review. Static GitHub Pages cannot provide production private report sharing. No Vercel or live app changes authorized.
