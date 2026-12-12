
import Link from "next/link";
import { getFleet, type MeterStatus } from "@/lib/meters";
import { formatAmount } from "@/lib/format";

const statusStyles: Record<MeterStatus, string> = {
  on: "bg-canopy/10 text-canopy",
  low: "bg-sun/15 text-ink",
  off: "bg-alert/10 text-alert",
};

const statusLabels: Record<MeterStatus, string> = {
  on: "Online",
  low: "Low credit",
  off: "Offline",
};

function SummaryCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail: string;
}) {
  return (
    <section className="rounded-lg border border-border bg-surface p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-3 text-3xl font-semibold tabular-nums">{value}</p>
      <p className="mt-1 text-sm text-muted">{detail}</p>
    </section>
  );
}

function shortMeterId(meterId: string) {
  return `${meterId.slice(0, 8)}…${meterId.slice(-6)}`;
}

function reportTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default async function FleetPage() {
  const fleet = await getFleet();
  const meters = fleet.meters;

  const online = meters.filter((meter) => meter.status === "on").length;
  const low = meters.filter((meter) => meter.status === "low").length;
  const offline = meters.filter((meter) => meter.status === "off").length;

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-canopy">
            Solaroll / Operator
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Fleet overview
          </h1>
          <p className="mt-2 max-w-2xl text-muted">
            Monitor your registered meters, available credit and power status.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-sun/40 bg-sun/10 px-3 py-2 text-sm font-medium">
          <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
          Demo data
        </span>
      </header>

      <section aria-label="Fleet summary" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <SummaryCard label="Total meters" value={meters.length} detail="Registered meters" />
        <SummaryCard label="Online" value={online} detail="Power available" />
        <SummaryCard label="Low credit" value={low} detail="Attention recommended" />
        <SummaryCard label="Offline" value={offline} detail="No remaining credit" />
      </section>

      <section aria-labelledby="meters-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 id="meters-heading" className="text-xl font-semibold">
              All meters
            </h2>
            <p className="mt-1 text-sm text-muted">
              {meters.length} meters in this fleet
            </p>
          </div>
        </div>

        {meters.length === 0 ? (
          <div className="rounded-lg border border-border bg-surface px-6 py-12 text-center">
            <h3 className="font-semibold">No meters registered yet</h3>
            <p className="mt-2 text-sm text-muted">
              Registered meters will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead className="border-b border-border bg-canvas text-muted">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-medium">Meter</th>
                    <th scope="col" className="px-5 py-4 font-medium">Household</th>
                    <th scope="col" className="px-5 py-4 font-medium">Credit</th>
                    <th scope="col" className="px-5 py-4 font-medium">Tariff / kWh</th>
                    <th scope="col" className="px-5 py-4 font-medium">Status</th>
                    <th scope="col" className="px-5 py-4 font-medium">Last report</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {meters.map((meter) => (
                    <tr key={meter.meterId} className="transition-colors hover:bg-canvas/70">
                      <td className="px-5 py-4">
                        <Link
                          href={`/meters/${meter.meterId}`}
                          className="font-mono text-xs font-medium text-canopy underline-offset-4 hover:underline"
                        >
                          {shortMeterId(meter.meterId)}
                        </Link>
                      </td>
                      <td className="px-5 py-4 font-mono text-xs">
                        {meter.household}
                      </td>
                      <td className="px-5 py-4 font-medium tabular-nums">
                        {formatAmount(meter.credit, "USDC")}
                      </td>
                      <td className="px-5 py-4 tabular-nums">
                        {formatAmount(meter.tariffPerKwh, "USDC")}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[meter.status]}`}
                        >
                          {statusLabels[meter.status]}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-muted">
                        <time dateTime={meter.lastReportAt}>
                          {reportTime(meter.lastReportAt)}
                        </time>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      <footer className="border-t border-border pt-5 text-sm text-muted">
        Solaroll operator dashboard · Stellar testnet
      </footer>
    </main>
  );
}

