import { parseMeterId } from "@/lib/format";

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
/**
 * Retrieves one meter by its 64-character ID.
 * Invalid IDs and unknown meters return null.
 */
export async function getMeter(meterId: string): Promise<FleetMeter | null> {
  const validId = parseMeterId(meterId);

  if (!validId) {
    return null;
  }

  const fleet = await getFleet();

  return fleet.meters.find((meter) => meter.meterId === validId) ?? null;
}

export interface UsageRecord {
  recordedAt: string;
  energyWh: bigint;
}

export interface TopUpRecord {
  recordedAt: string;
  amount: bigint;
}

export interface MeterDetails {
  source: "demo" | "stellar";
  meter: FleetMeter;
  usage: UsageRecord[];
  topUps: TopUpRecord[];
}

const demoUsage: Record<string, UsageRecord[]> = {
  a: [
    { recordedAt: "2026-12-12T04:00:00Z", energyWh: 850n },
    { recordedAt: "2026-12-12T06:00:00Z", energyWh: 1200n },
    { recordedAt: "2026-12-12T08:00:00Z", energyWh: 950n },
    { recordedAt: "2026-12-12T10:00:00Z", energyWh: 1450n },
    { recordedAt: "2026-12-12T12:00:00Z", energyWh: 1100n },
  ],
  b: [
    { recordedAt: "2026-12-12T04:00:00Z", energyWh: 450n },
    { recordedAt: "2026-12-12T06:00:00Z", energyWh: 600n },
    { recordedAt: "2026-12-12T08:00:00Z", energyWh: 550n },
    { recordedAt: "2026-12-12T10:00:00Z", energyWh: 700n },
    { recordedAt: "2026-12-12T12:00:00Z", energyWh: 500n },
  ],
  c: [],
};

const demoTopUps: Record<string, TopUpRecord[]> = {
  a: [
    { recordedAt: "2026-12-11T15:30:00Z", amount: 50_000_000n },
    { recordedAt: "2026-12-09T09:15:00Z", amount: 75_000_000n },
  ],
  b: [
    { recordedAt: "2026-12-12T07:30:00Z", amount: 5_000_000n },
    { recordedAt: "2026-12-10T11:00:00Z", amount: 10_000_000n },
  ],
  c: [],
};

/**
 * Retrieves a meter and its illustrative usage and top-up history.
 */
export async function getMeterDetails(
  meterId: string,
): Promise<MeterDetails | null> {
  const meter = await getMeter(meterId);

  if (!meter) {
    return null;
  }

  const key = meter.meterId.charAt(0);

  return {
    source: "demo",
    meter,
    usage: demoUsage[key] ?? [],
    topUps: demoTopUps[key] ?? [],
  };
}

