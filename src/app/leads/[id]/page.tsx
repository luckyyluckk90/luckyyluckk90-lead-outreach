import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { LeadForm } from "@/components/LeadForm";
import { getLead } from "@/lib/leads";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditLeadPage({ params }: Props) {
  const { id } = await params;
  const lead = await getLead(id);
  if (!lead) notFound();

  return (
    <AppShell title={lead.company}>
      <h1 className="mb-2 font-display text-3xl text-[var(--ink)]">
        {lead.company}
      </h1>
      <p className="mb-6 text-sm text-[var(--muted)]">
        Oluşturulma: {new Date(lead.createdAt).toLocaleString("tr-TR")}
      </p>
      <LeadForm mode="edit" initial={lead} />
    </AppShell>
  );
}
