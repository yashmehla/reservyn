import Link from "next/link";
import { getSession } from "@/lib/auth/session";

const SAMPLE_REPORTS = [
  {
    id: "rep-101",
    lot: "1999 Pokemon Base Set Charizard Holo #4 - PSA 7",
    reason: "Requesting close-up slab serial verification",
    status: "OPEN",
  },
  {
    id: "rep-102",
    lot: "Open-Box Logitech MX Master 3S Lot (5 Units)",
    reason: "Confirm GST invoice availability for surplus lot",
    status: "REVIEWED",
  },
];

export default async function AdminModerationPage() {
  const session = await getSession();

  if (!session || session.role !== "ADMIN") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p className="text-[11px] font-medium tracking-[0.14em] text-stone-400 uppercase">
          Restricted Area
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950">
          Moderator Access Required
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          {session
            ? `Signed in as ${session.name} (${session.role}). Only ADMIN accounts can access the moderation queue.`
            : "Please sign in with a Moderator (ADMIN) account to view reports and audit logs."}
        </p>
        <Link
          href="/login?next=/admin"
          className="mt-6 inline-block rounded-md bg-stone-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        >
          Sign In as Moderator
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
        Moderation and Trust Queue (Placeholder)
      </h1>
      <p className="mt-1.5 text-sm text-stone-500">
        Foundation view for lot reports, dispute resolution, and audit logs. Role-gated admin
        actions will connect to PostgreSQL in Phase 2/3.
      </p>

      <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 sm:grid-cols-3">
        <div className="bg-white p-5">
          <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
            Open Lot Reports
          </p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-stone-950">1</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
            Active Disputes
          </p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-stone-950">0</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
            Audit Events (Demo)
          </p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-stone-950">12</p>
        </div>
      </div>

      <section
        aria-label="Reported lots queue"
        className="mt-8 rounded-lg border border-stone-200 bg-white p-6"
      >
        <h2 className="text-xs font-semibold tracking-wider text-stone-900 uppercase">
          Reported Lots Queue
        </h2>
        <div className="mt-4 divide-y divide-stone-100">
          {SAMPLE_REPORTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-medium text-stone-900">{item.lot}</p>
                <p className="text-xs text-stone-500">{item.reason}</p>
              </div>
              <span className="w-fit border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] font-medium tracking-wider text-stone-700 uppercase">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-label="Audit log summary"
        className="mt-6 rounded-lg border border-stone-200 bg-white p-6"
      >
        <h2 className="text-xs font-semibold tracking-wider text-stone-900 uppercase">
          Audit Log Schema Ready
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-stone-600">
          All critical actions (bid placement, anti-sniping extensions, auction closing, and dispute
          state changes) map to the <code>AuditLog</code> model in <code>prisma/schema.prisma</code>
          .
        </p>
      </section>
    </div>
  );
}
