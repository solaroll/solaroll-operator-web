/**
 * Formatting and parsing for amounts, energy, tariffs and shares.
 *
 * Amounts are always `bigint` in the asset's smallest unit (7 decimals for
 * Stellar assets) and never pass through floating point. See docs/SCREENS.md
 * ("Shared behaviour").
 */

export const STELLAR_DECIMALS = 7;

const groupThousands = (digits: string): string => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/**
 * Formats an amount in smallest units, e.g. `125000000n` -> `"12.50 USDC"`.
 * Shows at least two decimals and drops trailing zeros beyond them.
 */
export function formatAmount(amount: bigint, code?: string, decimals: number = STELLAR_DECIMALS): string {
  const negative = amount < 0n;
  const abs = negative ? -amount : amount;
  const scale = 10n ** BigInt(decimals);
  const whole = groupThousands((abs / scale).toString());
  let fraction = (abs % scale).toString().padStart(decimals, "0").replace(/0+$/, "");
  if (fraction.length < 2) fraction = fraction.padEnd(Math.min(2, decimals), "0");
  const number = `${negative ? "-" : ""}${whole}${fraction ? `.${fraction}` : ""}`;
  return code ? `${number} ${code}` : number;
}

/**
 * Parses what a person typed into smallest units: `"12.5"` -> `125000000n`.
 * Accepts digits with at most one decimal point and at most `decimals`
 * fraction digits. Returns `null` for anything else, including negatives.
 */
export function parseAmount(input: string, decimals: number = STELLAR_DECIMALS): bigint | null {
  const text = input.trim();
  const match = /^(\d+)(?:\.(\d*))?$/.exec(text) ?? /^()\.(\d+)$/.exec(text);
  if (!match) return null;
  const whole = match[1] || "0";
  const fraction = match[2] ?? "";
  if (fraction.length > decimals) return null;
  return BigInt(whole) * 10n ** BigInt(decimals) + BigInt(fraction.padEnd(decimals, "0") || "0");
}

/** Watt-hours as kilowatt-hours with up to 3 decimals: `1500n` -> `"1.5 kWh"`. */
export function formatKwh(wh: bigint): string {
  if (wh < 0n) throw new RangeError(`invalid energy ${wh.toString()}`);
  const whole = groupThousands((wh / 1000n).toString());
  const fraction = (wh % 1000n).toString().padStart(3, "0").replace(/0+$/, "");
  return `${whole}${fraction ? `.${fraction}` : ""} kWh`;
}

/**
 * Watt-hours an amount buys at a tariff (smallest units per kWh), rounded
 * down: the inverse of the contract's `charge_for`.
 */
export function whFor(amount: bigint, tariffPerKwh: bigint): bigint {
  if (tariffPerKwh <= 0n) throw new RangeError("tariff must be above zero");
  if (amount <= 0n) return 0n;
  return (amount * 1000n) / tariffPerKwh;
}

/** Basis points as a percentage: `5000` -> `"50%"`, `250` -> `"2.5%"`. */
export function formatBps(bps: number): string {
  if (!Number.isInteger(bps) || bps < 0 || bps > 10_000) throw new RangeError(`invalid basis points ${String(bps)}`);
  const whole = Math.floor(bps / 100);
  const rest = String(bps % 100).padStart(2, "0").replace(/0+$/, "");
  return `${String(whole)}${rest ? `.${rest}` : ""}%`;
}

/** A meter id from a URL: exactly 64 lowercase hex characters, else `null`. */
export function parseMeterId(input: string): string | null {
  return /^[0-9a-f]{64}$/.test(input) ? input : null;
}
