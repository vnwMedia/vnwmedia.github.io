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
