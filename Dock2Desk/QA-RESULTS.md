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


## Extended operational QA — December 28, 2026

Application commits: 11cbe0e767e429aba86ba352af1d760f7495feb8 (warehouse, reports, account guardrails), 211db418db6662891b4f856e02f6229867bec9df (demo switch and transfer status), b7f5ab10a2b892a5771594691eb2074655ba06f9 (photo budget and CSV/text import). Final regression runner: 9acf858fd3bd61ee5010b797c67c5ae324933a9d. Re-fetched committed source and executed the suite in memory using V8 with URL and encoding test doubles. **125/125 assertions passed** (96 prior + 29 additional). Node CLI itself was not invoked and the runner uses browser mocks. All prototype files were updated via GitHub content API.

### Final published browser walkthrough (fictional records)
| Plan | Start-to-finish result |
|---|---|
| Team $349 | Marketing landing signup → verification → decline prevented activation → successful simulated checkout → crew and site → installation → sign-off → queued offline JPEG blocked completion → reconnect confirmed → improved optimization retest → completed job and PDF download. |
| Operations $799 | Marketing landing signup → verification → delayed checkout prevented activation → success → Dealer A delivery request, Dealer B could not see it → manager assignment → crew acknowledgment → photo confirmed → PDF downloaded. |
| Warehouse $1,299 | Fresh signup and setup → packing slip preview (10 chairs ordered/7 shipped; 3 desks ordered/0 shipped) → 7 available and 6 total short/backordered → duplicate slip blocked → add second warehouse ($1,498 total) → transfer 2, verified only destination could receive, transit cleared → request 3, release 2, 1 remaining → acknowledgment/photo confirmed → download release PDF → total on hand unchanged at 5. |

Additional published browser checks:
- Customer approved owner request for billing reconciliation; owner saw Approved (demo) and ended the session. No private access granted.
- Generated QR and local URL from completed warehouse release; separate tab opened restricted report with one loaded photo, signed counts and receipt PDF. Revocation immediately displayed Report unavailable in the already-open tab. QR graphic rendered; physical scan and different-device resolution not tested. Demo report data is browser-local, not a production public QR service.
- Completed a previously linked fictional pickup for two refused units; signed and uploaded photo; warehouse intake restocked one and quarantined one; remaining intake zero, available returned stock one.
- Found existing legacy free-text warehouse stock, now flagged for explicit admin mapping; automated test verified mapping preserves count. Legacy history remains.
- Browser transfer status label corrected to Awaiting destination receipt for source-only actors. The source was blocked from receiving and the destination completed the receipt.
- Re-encoding a previously optimized 337 KB JPEG initially grew to 411 KB. Final deployed budget correction yielded 332 KB (about 2% smaller) at 1438 × 1078 with 21 KB thumbnail for Team/Operations/Warehouse. Owner dashboard verified 353 KB including thumbnail and no pending upload for each. Larger previously tested originals achieved the much higher reductions noted above; normalization may still grow tiny or complex source files, with an explicit warning.
- Owner console showed all three active with correct recurring totals. No browser console errors reported on final walkthrough.

### Remaining limitations / acceptance boundaries
Packing-slip copied text and CSV/TSV parser, ordered/shipped validation and inventory preview/confirmation implemented. File input for CSV/text is wired, quoted CSV and tab input were unit-tested; browser tested pasted structured lines, not file-picker CSV import. PDF extraction, OCR of scanned packing slips, and attachment storage are not yet implemented; real-world examples from Joe would be required for document recognition acceptance. Return quarantine is an intake ledger and does not yet include disposition/release workflows. Warehouse actor scope, dealer identity, admin switch, seat reductions and owner support consent are demo controls, not secure permissions. True server auth/tenant isolation, actual subscription billing and notifications, private uploads, real concurrency, backup/restore and physical iPhone/Android camera / native HEIC / touch signature / cellular testing remain open. QR link resolves only in browser profile containing demo data; production cross-device QR access needs secure server-side token and private media storage. No real customer data, local development copy, production app, Vercel or production database changed.


## PDF packing slips, QR and quarantine extension — December 28, 2026

Updated directly in the Dock2Desk GitHub folder. PDF/OCR reader source: d628de75b429500a47cb6b5a7258b8d27c1c5249; app integration ac32cc4d3c50f60499ccdd21c74ecbcc36c09259; regression runner f7947c337ceabfed4ec1e1355206f1dcb8666a8e. Vendored PDF.js 4.10.38, Tesseract.js/Core 5.1.1, English tessdata_fast and jsQR with license notices. No external OCR API, real customer files, production connection or local development copy.

Implemented:
- Text PDF extraction with line grouping by coordinates and explicit ordered/shipped columns; if PDF page has no meaningful text, render it for local English OCR. PDF max 15 MB / 12 pages. Candidate rows and raw extracted text require review before receipt. Retain original PDF in browser-local IndexedDB; block repeat hash and slip number. CSV/TSV/text remains available.
- PDF attachments on editable demo jobs; original packing-slip PDF in warehouse receipt history; job attachment list available in read-only browser-local report.
- Fixed public fictional cross-device report and QR code; synthetic evidence image, completion PDF and original packing-slip links. Existing dynamic browser-local QR token still restricted to one report with expiry and revocation. Public sample is not authentication and contains no uploaded customer data.
- Quarantine disposition for inspected stock or disposal, outstanding amount and notes, prevent excessive/double disposition; preserve original return intake.
- Shared PDF reader in pdf-import.js; actual browser QA page at qa-browser.html runs text PDF extraction, image-only OCR, published QR decode and PDF fixture checks. Fixture downloads at qa-fixtures.html; QR scan page qr-demo.html.

Verification: re-fetched exact committed app, PDF module, runner, jsQR and fixture HTML. **140/140 logical regression assertions passed** (125 previous, 15 new), executed in memory with browser mocks. Independent jsQR decoder decoded both actual generated QR matrices and the static committed QR SVG to the exact report URL. Both PDF fixtures have valid %PDF-1.4 signatures, cross-reference offsets and EOF; original slip includes expected 10/7 and 4/4 ordered/shipped quantities. Source verification confirms the sample report links both PDFs. PDF grouping, explicit-header/quantity validation, duplicate hash, shipment quantities and quarantine disposition assertions passed. Node CLI was not invoked.

**Browser status:** user's browser/desktop connection became unavailable while implementing; actual PDF.js rendering, Tesseract OCR worker/model loading, CSV/PDF file-picker, attachment download and full three-plan browser re-walk on this latest revision were not executed. GitHub Pages publication of latest revision could not be independently observed. Earlier end-to-end browser results above remain valid for the prior revision. Use qa-browser.html Run browser checks, then verify physical phone scan of qr-demo.html and execute the warehouse receipt/attachment workflow before acceptance; generated QR payload decodes in independent software, but physical scanning is unverified. OCR requires representative redacted slips and human review; no general packing-slip recognition accuracy claim. Production cross-device private report tokens, server auth, private media, payment, notifications, concurrency, physical mobile, recovery and storage remain separate work.
