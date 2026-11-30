import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { CsvImport } from "@/components/CsvImport";
import { listLeads } from "@/lib/leads";
import { STATUS_LABELS_TR } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const leads = await listLeads();

  return (
    <AppShell title="Leadler">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-[var(--ink)]">Leadler</h1>
          <p className="mt-1 text-[var(--muted)]">{leads.length} kayıt</p>
        </div>
        <Link
          href="/leads/new"
          className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          Yeni lead
        </Link>
      </div>

      <div className="mb-6">
        <CsvImport />
      </div>

      <div className="overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--panel)]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--line)] bg-[var(--wash)]/60 text-[var(--muted)]">
            <tr>
              <th className="px-4 py-2 font-medium">Şirket</th>
              <th className="px-4 py-2 font-medium">Şehir</th>
              <th className="px-4 py-2 font-medium">Niche</th>
              <th className="px-4 py-2 font-medium">Kişi</th>
              <th className="px-4 py-2 font-medium">Durum</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead.id}
                className="border-b border-[var(--line)] last:border-0"
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/leads/${lead.id}`}
                    className="font-medium hover:underline"
                  >
                    {lead.company}
                  </Link>
                </td>
                <td className="px-4 py-3 text-[var(--muted)]">
                  {lead.city || "—"}
                </td>
                <td className="px-4 py-3 text-[var(--muted)]">
                  {lead.niche || "—"}
                </td>
                <td className="px-4 py-3 text-[var(--muted)]">
                  {lead.contactName || "—"}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs text-[var(--accent)]">
                    {STATUS_LABELS_TR[lead.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
