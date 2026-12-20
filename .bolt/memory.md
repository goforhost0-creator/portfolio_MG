# Project memory

## Product intent & audience

- Personal portfolio for Mohit Gupta, dual-domain sales specialist: Real Estate (Sidhi Vinayak Realty) and Insurance advisory (PBPartners).
- Audience: prospective property buyers (Delhi/Gurugram) and insurance clients; site serves as lead-capture (calls, WhatsApp, callback form).
- External PBPartners profile link used for insurance CTAs (opens in new tab).

## Brand personality & voice

- Editorial luxury, trustworthy advisor tone; tagline: "Trusted Advice • Dream Spaces • Lasting Value".
- Positioning: minimal, credible, relationship-driven rather than salesy.

## Visual design & UX direction

- Ultra-minimal, mobile-first, generous whitespace, hairline borders, smooth scroll-reveal animations (staggered).
- Palette: warm off-white bg (#FAF9F6), charcoal text (#1A1A1A), slate gray secondary (#5A5A5A), gold/amber accent (#C6922B) from visiting card.
- Type pairing: Cormorant Garamond (serif headings/wordmark) + Inter (body).
- Sections: hero (badge "Delhi • Gurugram"), two-pillar bento split (realty card with developer partners DLF, TARC, Unity Group as text badges; insurance card), three numbered value blocks, contact grid with Lucide icons, minimal footer (© 2026).
- Mobile: sticky bottom quick-action bar (Call Now, WhatsApp) with bottom padding so it doesn't cover footer; generous touch targets.
- Callback form (Name, Phone, Interest: Real Estate/Insurance/Both) persists submissions to the database with a success confirmation.

## Decisions, constraints & rationale

- Callback requests stored in a dedicated database table so no lead is lost.
- "Explore Properties" scrolls down; "Get Insurance Quote" opens external PBPartners link in new tab.
- "Schedule a Site Visit" links to WhatsApp/phone; contact details use tel:, wa.me, and mailto: links.
- Framework is vite-react per global template instructions in `.bolt/prompt` (JSX, Tailwind, lucide-react; `@/` path alias).

## Open questions & assumptions

- Visual preview not yet confirmed in a browser; animations and mobile bar behavior need user review.
- Developer partner badges rendered as minimal text logos — exact styling/logo treatment may need adjustment.
- Callback form has no backend notification (email/SMS) yet; leads are DB-only.