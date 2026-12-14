# Decisions

Architecture and product decisions for this repo, newest first. Add an entry whenever a choice is made that the PRD, SPEC or standards do not already settle. Never edit an old entry; if a decision changes, add a new entry that supersedes it.

## 2026-12-12: Typography approved

- Status: accepted
- Context: M3 requires approved typography before design-token implementation.
- Decision: Inter is approved for the primary interface. IBM Plex Mono is approved for meter identifiers, transaction references and selected numerical readouts.
- Reason: Inter provides readable interface typography, while IBM Plex Mono gives technical identifiers and numerical information a clear visual distinction.
- Consequences: Use these typefaces in the design system. Verify font availability and licences, and self-host through `next/font`.

## 2026-12-12: Visual references and component direction approved

- Status: accepted
- Context: M3 requires an approved visual and layout direction before implementation.
- Decision: Octopus Energy, Stripe and Enphase are approved as visual references. The application will use a clean, responsive dashboard with a fleet overview, compact data tables, clear status indicators and minimal cards.
- Reason: The direction combines recognisable energy-sector identity with clear financial and operational information.
- Consequences: Build reusable application components around this direction, following the approved palette and typography. Validate accessibility and responsive behaviour.

## 2026-12-12: Solaroll visual direction and colour palette approved

- Status: accepted
- Context: M3 requires a distinct visual identity documented in `docs/DESIGN.md` before screen implementation.
- Decision: The project owner approved an energy-inspired identity combined with financial-dashboard clarity. The proposed Canopy, Canvas, Surface, Ink, Sun and Alert colour tokens, including their light and dark mode values, are approved.
- Reason: The identity should communicate reliable solar energy infrastructure while maintaining the clarity and trust expected of a financial operations product.
- Consequences: These approved colours and visual direction may guide design-token implementation. Typography, visual references and component/layout direction remain pending human sign-off. WCAG 2.2 AA contrast must still be verified before implementation.

## 2026-12-10: Neutral shell at M0; the visual identity is designed in M3

- Status: accepted
- Context: this repo's builder (akinyemi07) owns its design. The standards ask for `docs/DESIGN.md` before the first screen.
- Decision: M0 ships a deliberately neutral shell (system font, black and white, testnet banner). `docs/DESIGN.md`, the palette, type and components are the first step of M3.
- Reason: the person building the screens chooses their look, instead of inheriting a placeholder design.
- Consequences: nothing in `app/globals.css` is meant to survive M3.

## 2026-12-10: Front-end stack

- Status: accepted
- Decision: Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, Vitest; the same versions as the other drip 11 web apps.
- Reason: approved in `docs/standards/08-ui-and-design.md` and already proven on CropVane.
- Consequences: wallet support (Stellar Wallets Kit) and the Stellar SDK are added in M3 with the contract reads.

## 2026-12-10: Organization, owners and repo split

- Status: accepted
- Context: Solaroll is built by two people. The name was checked on 2026-12-10: no GitHub account or repo used it.
- Decision: GitHub organization `solaroll`, owned by OTimileyin and akinyemi07 (both owners). OTimileyin builds `solaroll-contracts` and `solaroll-meter-gateway`; akinyemi07 builds this repo from M3 onwards, committing as `akinyemi07 <111285757+akinyemi07@users.noreply.github.com>`. The M0 bootstrap was committed by OTimileyin so every repo starts from the same documents.
- Reason: two people never change the same files at once, and each repo's history shows who built it.
- Consequences: akinyemi07 opens one pull request per milestone; OTimileyin reviews and merges it locally with `git merge --no-ff`.
