# Handoff

The state of this repo for whoever works on it next, human or agent. Rewrite this file at the end of every working session; do not append a diary. Keep it under one screen.

Last updated: 2026-12-10

## Status

Owner accounts: the GitHub organization `solaroll` is owned by **OTimileyin** and **akinyemi07** (both owners). **akinyemi07 builds this repo from M3**, committing as `akinyemi07 <111285757+akinyemi07@users.noreply.github.com>`; the M0 bootstrap was committed by OTimileyin. No AI co-author lines. akinyemi07 opens one pull request per milestone; OTimileyin merges it locally (`docs/standards/11-wave-launch.md`, Part A).

M0 bootstrap is done: `docs/SCREENS.md` specifies every route, the Next.js project builds a neutral home page, formatting and network configuration are tested, and CI runs lint, typecheck, tests, build, audit and secret scan.

## Done in the last session

- `docs/SCREENS.md`: users, routes, meter status, the top-up page, shared behaviour and configuration.
- `lib/format.ts` (amounts, kWh, `whFor`, shares, `parseMeterId`) and `lib/stellar.ts` (testnet-only settings), with tests.
- A neutral shell (`app/`), copy in `messages/en.json`, CI.

## In progress

- Nothing uncommitted.

## Next step

Repo upkeep, spread out so the history grows steadily: security checks (Dependabot, dependency review, ClamAV scan) were added on 2026-12-17. Week of 2026-12-21: add a release workflow and tag `v0.1.0` (branch `chore/release-workflow`). Week of 2026-12-28: add `roadmap.md` (branch `docs/roadmap`). The release branch is prepared locally; before tagging, rename `## [Unreleased]` in CHANGELOG.md to `## [0.1.0] - <date>`, because the release workflow takes its notes from that section. The roadmap is written that week from the open issues.

M3 (akinyemi07), on branch `m3-operator-web`: write `docs/DESIGN.md` first (`docs/standards/08-ui-and-design.md`); then a data layer in `lib/` with the contract interface from `solaroll-contracts/SPEC.md` and an in-memory demo implementation (with a visible "Demo data" badge); then `/fleet`, `/meters/[meterId]`, `/revenue` and `/top-up/[meterId]`; wallet connection with Stellar Wallets Kit; tests and Playwright end-to-end tests for each route. Switch to the real contracts when OTimileyin sends the testnet ids.

## Open questions

- Testnet USDC: the deployer's test asset or Circle's testnet USDC (decided with the contracts' M1).

## Things that will bite you

- Amounts are `bigint` everywhere; never convert them to `Number`.
- The contracts are not on testnet yet; do not hard-code contract ids, read them from `NEXT_PUBLIC_*` variables.

## Do not change without asking

- The repo and organization names, and the routes in `docs/SCREENS.md` (the top-up URL is printed on meters).
