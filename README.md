# solaroll-operator-web

The web app of **Solaroll**, pay-as-you-go solar on Stellar. Mini-grid operators watch their meter fleet, set tariffs and share revenue with investors; investors claim their share; households top up their meter from the QR code printed on it.

Households prepay in USDC. The meter stays on while there is credit and turns off when it runs out, and every charge is split between the operator and its investors by the `revenue` contract.

## Screens

| Route | Who | What it does |
| --- | --- | --- |
| `/fleet` | operator | every meter with its credit, tariff and status |
| `/meters/[meterId]` | operator | usage chart, tariff, printable QR top-up label |
| `/revenue` | operator, investor | the revenue split and claims |
| `/top-up/[meterId]` | household | top up a meter from a phone |

The full specification is in [`docs/SCREENS.md`](docs/SCREENS.md).

```mermaid
flowchart LR
  Operator -->|fleet, tariffs, split| Web[solaroll-operator-web]
  Household -->|top-up page| Web
  Investor -->|claims| Web
  Web -->|set_tariff, top_up| Meter[meter contract]
  Web -->|configure, claim| Revenue[revenue contract]
```

## Status

| Milestone | State |
| --- | --- |
| M0 bootstrap: screen spec, Next.js project, formatting, network config, CI | done |
| M3 operator web: fleet, meter detail, tariffs, revenue and claims, top-up page | next (akinyemi07), on demo data until the contracts are on testnet |

Testnet only. See [`HANDOFF.md`](HANDOFF.md) for the current state and the next step.

## Quick start

Requirements: Node.js 22 or later.

```bash
git clone https://github.com/solaroll/solaroll-operator-web.git
cd solaroll-operator-web
npm ci
cp .env.example .env.local   # testnet defaults
npm test
npm run dev                  # http://localhost:3000
```

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`AGENTS.md`](AGENTS.md). Change `docs/SCREENS.md` first, in its own commit, then the code and tests. Report security problems privately through the Security tab ([`SECURITY.md`](SECURITY.md)).

## Documents

| Document | What it holds |
| --- | --- |
| [`docs/PRD.md`](docs/PRD.md) | What the product must do and for whom |
| [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md) | Every repo, milestones and starter issues |
| [`docs/SCREENS.md`](docs/SCREENS.md) | This app's specification |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Components, data flow, trust boundaries |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | Dated decisions |

## Other Solaroll repos

- [`solaroll-contracts`](https://github.com/solaroll/solaroll-contracts): the `meter` and `revenue` Soroban contracts (Rust)
- [`solaroll-meter-gateway`](https://github.com/solaroll/solaroll-meter-gateway): the meter protocol, gateway and simulator (TypeScript)

## Licence

[Apache-2.0](LICENSE).
