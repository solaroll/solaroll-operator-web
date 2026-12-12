

export type MeterStatus = "on" | "low" | "off";

export interface FleetMeter {
  meterId: string;
  household: string;
  credit: bigint;
  tariffPerKwh: bigint;
  status: MeterStatus;
  lastReportAt: string;
}

export interface FleetData {
  source: "demo" | "stellar";
  meters: FleetMeter[];
}

/**
 * Shared interface for retrieving the operator's meters.
 * The UI will use this interface regardless of the data source.
 */
export interface MeterRepository {
  getFleet(): Promise<FleetData>;
}

/**
 * Clearly labelled sample data.
 * These are illustrative values, not readings from real meters.
 */
const demoMeters: FleetMeter[] = [
  {
    meterId: "a".repeat(64),
    household: "GAB7…K2PQ",
    credit: 125_000_000n,
    tariffPerKwh: 10_000_000n,
    status: "on",
    lastReportAt: "2026-12-12T08:45:00.000Z",
  },
  {
    meterId: "b".repeat(64),
    household: "CD92…M4RX",
    credit: 4_500_000n,
    tariffPerKwh: 10_000_000n,
    status: "low",
    lastReportAt: "2026-12-12T08:32:00.000Z",
  },
  {
    meterId: "c".repeat(64),
    household: "EF31…N8TW",
    credit: 0n,
    tariffPerKwh: 12_000_000n,
    status: "off",
    lastReportAt: "2026-12-12T08:10:00.000Z",
  },
];

class DemoMeterRepository implements MeterRepository {
  async getFleet(): Promise<FleetData> {
    return {
      source: "demo",
      meters: demoMeters,
    };
  }
}

const demoRepository = new DemoMeterRepository();

/**
 * The UI calls this function rather than accessing demo data directly.
 * A Stellar-backed repository can replace this implementation later.
 */
export async function getFleet(): Promise<FleetData> {
  return demoRepository.getFleet();
}
