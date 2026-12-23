# AENOR legal pages — review before publication

Draft only until the operator confirms accuracy and counsel reviews the applicable markets.
- Confirm Stana Commerce Limited actually operates AENOR, controls personal data and will be the contracting seller (including payment provider verification); check registration/address against company records; verify incoming and outgoing support mail.
- Confirm target markets, age eligibility (draft uses 18+), applicable consumer law, regulator contacts, and any required local representative/DPO.
- Confirm actual data processing arrangements, subprocessors, countries/transfer safeguards, retention and deletion processes, model-specific terms/retention/training settings. Do not claim a no-training guarantee.
- Audit production cookies/storage and enabled authentication, monitoring and tracking. Browser Sentry demo code originally sampled all sessions and console calls if a DSN was configured. Review all Sentry configurations (including next.config.ts org/project), disable replay/nonessential tracking until appropriate notice/consent, and confirm diagnostics do not expose user content. This PR does not enable payment, analytics or tracking.
- Configure explicit agreement to terms at signup in Clerk (with appropriate evidence of version and acceptance); show privacy information before collection. Links alone do not record acceptance or enforce age. Verify production Clerk configuration.
- Before payments, disclose actual seller, total price, taxes, currency, digital fulfillment, credit pack terms and applicable cancellation rights. Implement checkout consent/acknowledgment and record it, receipts, accessible refund process, verified payment notifications, and provider approval. Do not represent draft checkout as live.
- Public routes are /legal/terms, /legal/privacy, /legal/cookies, /legal/refunds, /legal/acceptable-use, /legal/contact. Use Terms and Privacy links for Google OAuth if the policies reflect actual production processing.
- Do not rely on these pages as certification of payment-provider, data protection, or consumer-law compliance.

## Design
Quiet, readable original legal layout using the existing AENOR dark theme, logo, typography, and shadcn separator. Responsive single-column reading on mobile, sidebar navigation on desktop, reusable footer on Explore, pricing and all legal pages, compact links on sign-in/up. Mobbin and Paper were unavailable in this environment; no external proprietary screen was replicated.

## Reference checks
- Hong Kong PCPD guidance on operating internet services: https://www.pcpd.org.hk/english/resources_centre/publications/files/guidance_internet_e.pdf
- Hong Kong PDPO data protection principles: https://www.pcpd.org.hk/english/data_privacy_law/code_of_practices/files/picode_en.pdf#page=20
- UK ICO transparency guidance: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/
- UK online and distance selling: https://www.gov.uk/online-and-distance-selling-for-businesses
