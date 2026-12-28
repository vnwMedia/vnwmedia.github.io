# Dock2Desk prototype QA — 2026-12-28

Development-only: no production app, database, domain, deployment or repository was accessed or modified.

## Automated regression
65 logic checks passed using JavaScriptCore and a mocked browser environment, covering signup, payment branches, owner account controls, trial creation/conversion, access requests, structured work orders, count validation, photo completion gates, linked pickups, dealer scoping, warehouse quantities and transfer reconciliation. The reusable Node runner uses the same mock and tests against the current HTML; Node itself was not available on the QA host.

## Published browser walkthrough
- Public landing page → Warehouse plan → simulated verification and payment ($1,299) → company location, crew, warehouse setup.
- Created delivery work order for 10 fictional chairs; accepted 8 and refused 2; saved recipient acknowledgment.
- Uploaded two synthetic image files: 6.73 MB originals, 344 KB optimized primary images, 367 KB including thumbnails. Both confirmed in simulation.
- Completed job; generated one-page PDF; file identified as PDF 1.4 and rendered visually with report fields and both photo evidence panels.
- Manager created a linked return pickup for 2 refused units.
- Received 10 units, requested 6, released 4 then 2; final on-hand 4, outstanding zero.
- Transferred remaining 4, received 3 then 1; inventory at destination 4, in transit zero.
- Dealer A created a request; Dealer B's demo view did not show it; manager assigned the request.
- Owner portfolio showed the new Warehouse subscriber and simulated paid invoice, onboarding milestones, photo usage and activity log.

This is not evidence of production security, real billing, actual server uploads, real-world device testing or complete operational parity. The optional drawn signature and multi-page PDFs still require dedicated device/format testing. The generated PDF is image-rendered rather than selectable text.

## Three-plan mobile-width browser acceptance (December 28, 2026)
Tested on the published GitHub Pages prototype using desktop browser viewport overrides, not physical phone hardware or mobile browser engines. Fresh fictional companies were created from the public landing page.

| Plan | Viewport and journey | Evidence / outcome |
|---|---|---|
| Team ($349/month) | 390 × 844; verified, mock checkout, location and crew, assigned installation, recipient signoff, offline photo queue, reconnect, completed job and PDF | 2 JPEGs, including EXIF-rotated portrait; 7.58 MB → 818 KB primary, 855 KB with thumbnails; 89% primary reduction. Both confirmed; completion blocked while queued. |
| Operations ($799/month) | 412 × 915; verified, mock checkout, location and crew, Dealer A submits, Dealer B cannot see request, manager assignment, crew signoff, completed delivery and PDF | Camera input selected WebP fixture; library input selected PNG fixture; 988 KB → 515 KB primary, 540 KB with thumbnails; 48% primary reduction. Both confirmed. |
| Warehouse ($1,299/month) | 412 × 915 signup, location/crew/warehouse, received 10 units, requested 6, released 4 with 2 outstanding and 6 on hand; 390 × 844 high-detail camera input, 412 × 915 gallery batch, completed job and PDF | 12.84 MB portrait → 954 KB in high-detail mode; duplicate ignored. Attempted 16 total distinct photos; capped at 15, all 15 confirmed. Owner storage total 19.68 MB → 1.46 MB including thumbnails. |

All three companies appeared active in the owner overview and subscriptions with correct prices; checked sales and technology owner views, storage totals and zero pending uploads. Reload retained all three companies and evidence counts. No browser console errors were reported in this walkthrough. Three generated files had valid PDF headers and embedded raster pages (1, 1, 3 respectively). The current Node runner completed 65 of 65 regression checks.

### Mobile-focused prototype changes
Added separate multiple-file library picker and rear-camera capture input, 16px mobile form inputs, constrained file field widths and wrapping long filenames, supported image extension fallback when MIME is absent, and clearer decode errors including HEIC/HEIF guidance. Camera input tested using synthetic files through browser picker, not phone camera hardware. The iPhone-sized landing and photo screen and Android-sized photo screen had no document horizontal overflow. Team journey began before the updated camera controls deployed; Operations and Warehouse exercised the updated controls.

### Not yet verified
Physical iPhone Safari and Android Chrome camera/permission prompts, HEIC/HEIF native decode (no valid HEIC fixture was available), backgrounding and real weak-cellular recovery, touch signatures, real multi-user concurrency, secure upload endpoint, actual cloud persistence and server confirmation, production authentication and real billing/email. Do not claim production or device acceptance until these are tested. No existing live app or production data or infrastructure was touched.

## Follow-up prototype correction — December 28, 2026

Source and regression runner updated directly in GitHub (application commit fdc305b239a1952ffc5785ec1b2e27fafd6ffc00; runner commit 7b1647ce79149bfaf7a437285a3be161cdc49a84). Re-fetched committed source and exercised it in memory: **96/96 assertions passed** (65 previous plus 31 new).

| Issue | Corrected behavior |
|---|---|
| Combined site pricing | One combined warehouse/dispatch site costs $199/month, not $298; explicit charge previews and approval. |
| Duplicate simulated invoices | Duplicate renewal prevented; successful retry settles the same failed invoice. |
| Plan permissions | Team excludes dealer/warehouse roles; warehouse-plan downgrade only after incompatible capacity and open work are resolved. |
| Manager billing | Only authorized admin can add billable sites, staff or capacity; pending invites don't consume active seats. |
| Owner expansion | Quote is previewed, pending approval and checked for stale capacity before confirmation. |
| Assignments | Named crews and locations, assignment filters, job edit/reassignment, protected completion history and signed counts. |
| Location lifecycle | Registry and archive/conversion safeguards for work, staff, inventory and transfers. |
| Warehouse release | Partial stock release links a separate evidence job; typed acknowledgment, optimized photo, signed report, no duplicate decrement. |

Published desktop browser follow-up (synthetic data only):
- Warehouse signup at $1,299; one named combined site raised total to $1,498, with two dispatch and two warehouse sites. Renewal repeated without duplicate invoice; manager lacked add-location action.
- Two named crews, invited staff activation, job created then edited and reassigned from North to South; North no longer saw job, South did.
- Received 10 units, pulled 6, released 4. On hand 6 and outstanding 2. Linked evidence job received a typed acknowledgment and synthetic JPEG (6.72 MB → 337 KB, about 95% smaller); confirmed, completed, and downloaded signed completion PDF. Inventory still 6 and remainder 2.
- Team signup at $349; Dealer and Warehouse absent from both role selector and invitations.
- Owner quote for additional dispatch branch: $349 → $448; existing subscription remained at $349 pending approval, customer approved in portal, then recurring total became $448 and locations showed two dispatch bases. No money charged; historical $349 invoice retained. No browser console errors observed.

Remaining limitations: demo actors and storage are not production security or persistence; actual payment, real multi-user concurrency, physical iPhone/Android tests, native HEIC, touch signatures, real network interruptions, server-confirmed private uploads, secure QR reports, packing slip parsing, linked return/warehouse reconciliation and complete site membership scoping remain unverified or unimplemented. Legacy inventory site entry may still be free text, not fully constrained to the registry. Purchased seat capacity is retained on suspension; production seat reduction policy remains to be agreed. Renewal duplication guard simulates a single cycle, not a real billing scheduler. No changes to Vercel, the live application, its data, or any production repository. All prototype source changes are GitHub-only.
