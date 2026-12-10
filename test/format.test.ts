import { describe, expect, it } from "vitest";
import { formatAmount, formatBps, formatKwh, parseAmount, parseMeterId, whFor } from "@/lib/format";

describe("formatAmount", () => {
  it("shows at least two decimals and groups thousands", () => {
    expect(formatAmount(125_000_000n, "USDC")).toBe("12.50 USDC");
    expect(formatAmount(12_345_678_900_000n)).toBe("1,234,567.89");
    expect(formatAmount(1n)).toBe("0.0000001");
    expect(formatAmount(-5_000_000n)).toBe("-0.50");
  });
});

describe("parseAmount", () => {
  it("reads typed amounts into smallest units without floats", () => {
    expect(parseAmount("12.5")).toBe(125_000_000n);
    expect(parseAmount(" 3 ")).toBe(30_000_000n);
    expect(parseAmount(".25")).toBe(2_500_000n);
    expect(parseAmount("0.1")).toBe(1_000_000n);
  });

  it("refuses negatives, letters and too many decimals", () => {
    expect(parseAmount("-1")).toBeNull();
    expect(parseAmount("1e3")).toBeNull();
    expect(parseAmount("1.00000001")).toBeNull();
    expect(parseAmount("")).toBeNull();
  });
});

describe("energy", () => {
  it("formats watt-hours as kWh", () => {
    expect(formatKwh(1_500n)).toBe("1.5 kWh");
    expect(formatKwh(0n)).toBe("0 kWh");
    expect(formatKwh(1_234_567n)).toBe("1,234.567 kWh");
  });

  it("computes the watt-hours an amount buys, the inverse of the contract's charge", () => {
    // 1 USDC at 0.2 USDC per kWh buys 5 kWh.
    expect(whFor(10_000_000n, 2_000_000n)).toBe(5_000n);
    // Rounded down.
    expect(whFor(1n, 3n)).toBe(333n);
    expect(whFor(0n, 2_000_000n)).toBe(0n);
    expect(() => whFor(1n, 0n)).toThrow(RangeError);
  });
});

describe("formatBps", () => {
  it("formats basis points as a percentage", () => {
    expect(formatBps(5_000)).toBe("50%");
    expect(formatBps(250)).toBe("2.5%");
    expect(formatBps(10_000)).toBe("100%");
    expect(() => formatBps(10_001)).toThrow(RangeError);
  });
});

describe("parseMeterId", () => {
  it("accepts exactly 64 lowercase hex characters", () => {
    expect(parseMeterId("ab".repeat(32))).toBe("ab".repeat(32));
    expect(parseMeterId("AB".repeat(32))).toBeNull();
    expect(parseMeterId("ab")).toBeNull();
    expect(parseMeterId("../etc/passwd")).toBeNull();
  });
});
