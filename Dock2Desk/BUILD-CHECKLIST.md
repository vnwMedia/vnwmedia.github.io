# Dock2Desk prototype — build and acceptance checklist

The GitHub Pages demo is public and uses fictional records only. All payments, email delivery, support approvals and server uploads are simulated. The existing Upright production environment is outside this build.

| Area | Current demonstration | Remaining acceptance work |
|---|---|---|
| Public website | Landing page, plan comparison, trial and signup routing, customer login entry | Final branding, accessible responsive QA, approved terms/privacy and contact channels, production domain, contact/demo inquiry delivery and analytics |
| Account identity | Demo gate, required fields, fictional verification, duplicate company rejection, access requests | Individual credentials, verified email delivery, invited member acceptance, password recovery, MFA, secure sessions and tenant membership |
| Checkout and subscription | Three approved-for-review price examples, successful/declined/delayed simulated payment, demo trial conversion and expiry, billing invoices | Hosted checkout and taxes, payment webhooks and idempotency, trial invitation redemption, actual prorated quotes/approval, renewal recovery, cancellation/export and retention policy |
| Company onboarding | First location, crew, optional colleague and warehouse name | Real site assignments, inventory opening stock, multi-location access and first-task walkthrough per package |
| Team operations | Work order samples, role views, actual browser photo compression and simulated completion | Real dispatch/assignment, counts, damage exceptions, recipient signatures and generated signed PDFs |
| Operations | Dealer view and sample requests | Dealer-specific order isolation, request/dispatch/delivery, partial refusal, returns and pickup signatures/reports |
| Warehouse | Partial-pull sample | Receiving, stock/bin records, transfers, partial release and outstanding quantity, QR/report access and reconciliation |
| Photos | Real JPEG resizing, thumbnail, high detail, file hash duplicate prevention, 15-photo cap, browser persistence and simulated retry/completion | Mobile camera and file-format coverage, weak connection, simultaneous drivers, resumable private storage, server checksum/confirmation, immutable evidence workflow, retention and export |
| Platform owner | Portfolio, account detail, onboarding, membership controls, trial invitations, payment reconciliation, write-only audit entries, quotes and support request preview, reports, storage statistics | Separate named owner logins, MFA, owner permission policy, scoped support approval and expiry, invoice webhook reconciliation and actual dunning, data export and operational alerts, immutable audit log |
| Platform operations | Launch readiness view | Separate hosting, database and storage, automated tenant tests, logs/monitoring, error alerts, backups and restore exercise, staged rollout, production security review |

## Scope guardrails
- No real client data, production assets, source exports, secrets or financial account details in this public repository.
- Prototype-only GitHub Pages; no changes to the current live application's infrastructure or repositories.
- Keep owner and subscriber permissions separate in production. The demo role switch and login are presentation features, not authentication.
- Verify each acceptance item prior to claiming production readiness.
