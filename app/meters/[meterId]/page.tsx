
import Link from "next/link";
import { getMeter, type MeterStatus } from "@/lib/meters";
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

export default async function MeterDetailPage({
  params,
}: {
  params: Promise<{ meterId: string }>;
}) {
  const { meterId } = await params;
  const meter = await getMeter(meterId);

  if (!meter) {
    return (
      <main className="mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col justify-center px-5 py-10">
        <p className="text-sm font-medium uppercase tracking-wider text-canopy">
          Solaroll / Operator
        </p>
        <h1 className="mt-3 text-3xl font-semibold">
          This meter link is not valid
        </h1>
        <p className="mt-3 text-muted">
          The meter could not be found. Check the link and try again.
        </p>
        <Link
          href="/fleet"
          className="mt-6 w-fit rounded-lg bg-canopy px-5 py-3 text-sm font-medium text-white hover:opacity-90"
        >
          Back to fleet
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link
            href="/fleet"
            className="text-sm font-medium text-canopy hover:underline"
          >
            ← Back to fleet
          </Link>

          <p className="mt-5 text-sm font-medium uppercase tracking-wider text-canopy">
            Solaroll / Operator
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Meter details
          </h1>

          <p className="mt-2 font-mono text-sm text-muted">
            {shortMeterId(meter.meterId)}
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-sun/40 bg-sun/10 px-3 py-2 text-sm font-medium">
          <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
          Demo data
        </span>
      </header>

      <section
        aria-label="Meter summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <article className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm text-muted">Available credit</p>
          <p className="mt-3 text-3xl font-semibold tabular-nums">
            {formatAmount(meter.credit, "USDC")}
          </p>
        </article>

        <article className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm text-muted">Tariff per kWh</p>
          <p className="mt-3 text-3xl font-semibold tabular-nums">
            {formatAmount(meter.tariffPerKwh, "USDC")}
          </p>
        </article>

        <article className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm text-muted">Operating status</p>
          <span
            className={`mt-4 inline-flex rounded-full px-3 py-1.5 text-sm font-medium ${statusStyles[meter.status]}`}
          >
            {statusLabels[meter.status]}
          </span>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-lg border border-border bg-surface p-6">
          <h2 className="text-lg font-semibold">Meter information</h2>

          <dl className="mt-5 divide-y divide-border">
            <div className="flex justify-between gap-4 py-4">
              <dt className="text-sm text-muted">Household</dt>
              <dd className="font-mono text-sm">{meter.household}</dd>
            </div>

            <div className="flex justify-between gap-4 py-4">
              <dt className="text-sm text-muted">Meter ID</dt>
              <dd className="font-mono text-xs">
                {shortMeterId(meter.meterId)}
              </dd>
            </div>

            <div className="flex justify-between gap-4 py-4">
              <dt className="text-sm text-muted">Last report</dt>
              <dd className="text-right text-sm">
                <time dateTime={meter.lastReportAt}>
                  {reportTime(meter.lastReportAt)}
                </time>
              </dd>
            </div>
          </dl>
        </article>

        <article className="rounded-lg border border-border bg-surface p-6">
          <h2 className="text-lg font-semibold">Energy usage</h2>
          <p className="mt-2 text-sm text-muted">
            Usage history will appear here when meter events are available.
          </p>

          <div className="mt-6 flex min-h-40 items-center justify-center rounded-lg border border-dashed border-border bg-canvas p-6 text-center">
            <p className="max-w-xs text-sm text-muted">
              No usage events available in this demo yet.
            </p>
          </div>
        </article>
      </section>

      <footer className="border-t border-border pt-5 text-sm text-muted">
        Solaroll operator dashboard · Stellar testnet
      </footer>
    </main>
  );
}
