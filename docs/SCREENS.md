# solaroll-operator-web screens

The specification of this app: who uses it, every route, what each screen shows and does, and the behaviour all screens share. Change this file first, in its own commit, then the code, then the tests.

The **M** column says which milestone builds each item. The contract functions named here are specified in [`solaroll-contracts/SPEC.md`](https://github.com/solaroll/solaroll-contracts/blob/main/SPEC.md).

## Users

| User | Comes here to | Signs with |
| --- | --- | --- |
| Operator | watch the meter fleet, set tariffs, configure the revenue split, claim revenue | a Stellar wallet |
| Investor | see and claim their share of an operator's revenue | a Stellar wallet |
| Household | top up its meter from the QR code or link printed on it | a Stellar wallet, on a phone |

## Routes

| Route | M | Who | Shows | Actions (contract call) |
| --- | --- | --- | --- | --- |
| `/` | M0 | everyone | what Solaroll is, links to the fleet and to top-up help | |
| `/fleet` | M3 | operator | every meter of the connected operator: short id, household (short address), credit, tariff, status (on, low, off), last report time | open a meter |
| `/meters/[meterId]` | M3 | operator | credit, tariff, status, usage chart from `usage` events, recent top-ups, the printable QR top-up label | change tariff (`meter.set_tariff`) |
| `/revenue` | M3 | operator, investor | the operator's split (recipients and shares), revenue received, what the connected wallet can claim from each operator | configure split once (`revenue.configure`); claim (`revenue.claim`) |
| `/top-up/[meterId]` | M3 | household | meter short id, current credit, tariff, roughly how many kWh an amount buys | top up (`meter.top_up`) |

`meterId` in a URL is the meter's 32-byte id as 64 lowercase hex characters. Anything else shows "This meter link is not valid", never an error trace.

## Meter status

| Status | Rule |
| --- | --- |
| On | credit above the low threshold |
| Low | credit above zero but below one day of the meter's average use (until that is computed: below 1 kWh at its tariff) |
| Off | credit is zero (`power_off` was emitted) |

## The top-up page

The page households reach by scanning the meter's QR code. It must work on a 390 px phone with a slow connection.

- Encoded in the QR code and SEP-7 link: `https://<app>/top-up/<meterId>`.
- Shows the credit before any payment, and the kWh an amount buys at the current tariff (`amount * 1000 / tariff`, rounded down).
- Quick amounts (1, 2, 5, 10 USDC) and a typed amount; amounts are parsed into integers, never floats.
- After the transaction: the new credit, and "Power returns within a minute" when the meter was off.

## Shared behaviour

- **Amounts** are `bigint` in the asset's smallest unit (7 decimals) from contract to screen and formatted only for display (`lib/format.ts`).
- **Energy** is Wh on chain; shown as kWh with up to 3 decimals.
- **Shares** are basis points on chain; shown as percentages.
- **Network:** testnet only. A banner on every page says so; any other network setting is refused at start-up.
- **Transactions** show four stages: preparing, waiting for your wallet, submitting, done (or the error in plain words, from the contract's error names).
- **Loading and errors:** every read shows a loading state, an empty state and a retry on failure. Nothing stale is shown as current.
- **Demo data:** until the contract ids are configured, M3 runs on an in-memory implementation of the same interface, and every page shows a visible "Demo data" badge.
- **Accessibility:** WCAG 2.2 AA; every action works with a keyboard; labels on every input; status is never shown by colour alone.
- **Copy:** every string in `messages/en.json`; plain words, no jargon on the household page.
- **Privacy:** no names, phone numbers or locations anywhere; households appear as short addresses.

## Configuration

| Variable | M | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_STELLAR_NETWORK` | M0 | `testnet` only |
| `NEXT_PUBLIC_STELLAR_RPC_URL` | M0 | https URL of a Soroban RPC server |
| `NEXT_PUBLIC_STELLAR_NETWORK_PASSPHRASE` | M0 | must be the testnet passphrase |
| `NEXT_PUBLIC_METER_CONTRACT_ID` | M3 | from `deployments/testnet.json` in `solaroll-contracts`; empty means demo data |
| `NEXT_PUBLIC_REVENUE_CONTRACT_ID` | M3 | as above |
| `NEXT_PUBLIC_TOKEN_CONTRACT_ID` | M3 | the testnet USDC contract |
