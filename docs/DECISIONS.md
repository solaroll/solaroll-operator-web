# Decisions

Architecture and product decisions for this repo, newest first. Add an entry whenever a choice is made that the PRD, SPEC or standards do not already settle. Never edit an old entry; if a decision changes, add a new entry that supersedes it.

## 2026-12-10: Organization, owners and repo split

- Status: accepted
- Context: Solaroll is built by two people. The name was checked on 2026-12-10: no GitHub account or repo used it.
- Decision: GitHub organization `solaroll`, owned by OTimileyin, with akinyemi07 as a member. OTimileyin builds `solaroll-contracts` and `solaroll-meter-gateway`; akinyemi07 builds this repo from M3 onwards, committing as `akinyemi07 <111285757+akinyemi07@users.noreply.github.com>`. The M0 bootstrap was committed by OTimileyin so every repo starts from the same documents.
- Reason: two people never change the same files at once, and each repo's history shows who built it.
- Consequences: akinyemi07 opens one pull request per milestone; OTimileyin reviews and merges it locally with `git merge --no-ff`.
