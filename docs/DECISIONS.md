# Decisions

Architecture and product decisions for this repo, newest first. Add an entry whenever a choice is made that the PRD, SPEC or standards do not already settle. Never edit an old entry; if a decision changes, add a new entry that supersedes it.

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
