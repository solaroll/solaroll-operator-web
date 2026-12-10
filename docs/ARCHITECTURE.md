# Architecture: solaroll-operator-web

How this repo fits into Solaroll and how it is built inside. Update it in the same pull request as any change that adds a component, a dependency between repos, or a trust boundary.

## The project as a whole

```mermaid
flowchart LR
  Household -->|top_up| Meter[meter contract]
  Sim[Meter simulator / device] -->|signed usage| Gateway[meter-gateway]
  Gateway -->|report_usage| Meter
  Meter -->|credit change events| Gateway
  Gateway -->|on/off command| Sim
  Meter -->|revenue| Split[revenue contract]
  Split --> Operator
  Split --> Investors
  Web[operator-web] --> Meter
  Web --> Split
```

| Repo | What it is |
| --- | --- |
| [`solaroll-contracts`](https://github.com/solaroll/solaroll-contracts) | Soroban smart contracts (Rust) |
| [`solaroll-meter-gateway`](https://github.com/solaroll/solaroll-meter-gateway) | Meter protocol, gateway and simulator (TypeScript) |
| [`solaroll-operator-web`](https://github.com/solaroll/solaroll-operator-web) | Operator dashboard and household top-up page (Next.js) |

This repo: **solaroll-operator-web** (Next.js web app for operators, investors and households).

## Inside this repo

| Component | Path | Responsibility |
| --- | --- | --- |
| Pages | `app/` | The routes in `docs/SCREENS.md` (Next.js App Router) |
| Components | `components/` | Shared UI, built to `docs/DESIGN.md` (written at the start of M3) |
| Network | `lib/stellar.ts` | The only module that knows the network: settings in M0; wallet, contract reads and transactions in M3 |
| Formatting | `lib/format.ts` | Amounts, energy, tariffs and shares; integers only, never floats |
| Copy | `messages/en.json` | Every user-facing string |

## Data flow

1. An operator connects a wallet; the fleet view reads each of the operator's meters from the `meter` contract (credit, tariff, status) and recent `usage` events.
2. Tariff changes and split configuration are transactions the operator signs (`meter.set_tariff`, `revenue.configure`).
3. Investors and operators see their claimable revenue and claim it (`revenue.claim`).
4. A household opens `/top-up/<meter_id>` from the QR code or SEP-7 link on its meter, connects a wallet and signs `meter.top_up`.

Until the contracts are on testnet, M3 works against an in-memory implementation of the same interface, switched by configuration and always shown with a visible "demo data" badge.

## Trust boundaries

| Boundary | What crosses it | How it is checked |
| --- | --- | --- |
| Browser to wallet | transactions to sign | the wallet shows each transaction; the app never sees a secret key |
| Browser to Stellar RPC | reads and submissions | testnet only; the contract enforces every rule again |
| Public top-up page | a meter id from a URL | parsed as exactly 64 hex characters; the meter is read from chain before any payment |

## State

None on a server. The app holds only the connected wallet address in memory. Everything shown comes from the chain.

## External dependencies

| Dependency | Used for | What happens if it is down |
| --- | --- | --- |
| Stellar RPC (testnet) | reads and submissions | pages show a retry message; nothing is cached as if it were current |
| Wallet (Freighter or another Stellar Wallets Kit wallet) | signing | the page explains how to connect one |

## Deployment

A static or server-rendered Next.js build on Vercel. Testnet only until the mainnet milestone.
