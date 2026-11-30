import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { TelegramTestButton } from "@/components/TelegramTestButton";
import { countsByStatus, listLeads } from "@/lib/leads";
import { LEAD_STATUSES, STATUS_LABELS_TR } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [counts, leads] = await Promise.all([countsByStatus(), listLeads()]);
  const recent = leads.slice(0, 8);
  const total = leads.length;

  return (
    <AppShell title="Panel">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-[var(--ink)]">Panel</h1>
          <p className="mt-1 text-[var(--muted)]">
            Toplam {total} lead · Phase 1 iskelet (toplu mail yok)
          </p>
        </div>
        <Link
          href="/leads/new"
          className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          Yeni lead
        </Link>
      </div>

      <section className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {LEAD_STATUSES.map((status) => (
          <div
            key={status}
            className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-4"
          >
            <p className="text-xs uppercase tracking-wide text-[var(--muted)]">
              {STATUS_LABELS_TR[status]}
            </p>
            <p className="mt-2 font-display text-3xl text-[var(--ink)]">
              {counts[status]}
            </p>
          </div>
        ))}
      </section>

      <section className="mb-10 rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
        <h2 className="font-display text-xl text-[var(--ink)]">
          Telegram test
        </h2>
        <p className="mt-1 mb-4 text-sm text-[var(--muted)]">
          Örnek “önemli cevap” mesajı gönderir. BotFather adımları README’de.
        </p>
        <TelegramTestButton />
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl text-[var(--ink)]">
            Son leadler
          </h2>
          <Link href="/leads" className="text-sm text-[var(--accent)]">
            Tümünü gör
          </Link>
        </div>
        <div className="overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--panel)]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--line)] bg-[var(--wash)]/60 text-[var(--muted)]">
              <tr>
                <th className="px-4 py-2 font-medium">Şirket</th>
                <th className="px-4 py-2 font-medium">Şehir</th>
                <th className="px-4 py-2 font-medium">Durum</th>
                <th className="px-4 py-2 font-medium">E-posta</th>
              </tr>
            </thead>
            <tbody>
              {recent.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-[var(--muted)]">
                    Henüz lead yok.
                  </td>
                </tr>
              )}
              {recent.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-[var(--line)] last:border-0"
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/leads/${lead.id}`}
                      className="font-medium text-[var(--ink)] hover:underline"
                    >
                      {lead.company}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-[var(--muted)]">{lead.city || "—"}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs text-[var(--accent)]">
                      {STATUS_LABELS_TR[lead.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[var(--muted)]">
                    {lead.email || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
