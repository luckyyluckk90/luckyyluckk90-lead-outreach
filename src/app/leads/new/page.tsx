import { AppShell } from "@/components/AppShell";
import { LeadForm } from "@/components/LeadForm";

export default function NewLeadPage() {
  return (
    <AppShell title="Yeni lead">
      <h1 className="mb-6 font-display text-3xl text-[var(--ink)]">Yeni lead</h1>
      <LeadForm mode="create" />
    </AppShell>
  );
}
