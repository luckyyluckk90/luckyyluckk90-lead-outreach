"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function CsvImport() {
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onFile(file: File | null) {
    if (!file) return;
    setLoading(true);
    setMsg(null);
    const form = new FormData();
    form.set("file", file);
    try {
      const res = await fetch("/api/leads/import", { method: "POST", body: form });
      const data = (await res.json()) as { imported?: number; error?: string };
      if (!res.ok) {
        setMsg(data.error || "İçe aktarma başarısız");
      } else {
        setMsg(`${data.imported ?? 0} lead içe aktarıldı`);
        router.refresh();
      }
    } catch {
      setMsg("Ağ hatası");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-dashed border-[var(--line)] bg-white/60 p-4">
      <p className="mb-2 text-sm font-medium text-[var(--ink)]">CSV içe aktar</p>
      <p className="mb-3 text-xs text-[var(--muted)]">
        Başlıklar: company, city, niche, contactName, email, phone, website,
        status, notes
      </p>
      <input
        type="file"
        accept=".csv,text/csv"
        disabled={loading}
        onChange={(e) => onFile(e.target.files?.[0] ?? null)}
        className="text-sm"
      />
      {msg && <p className="mt-2 text-sm text-[var(--muted)]">{msg}</p>}
    </div>
  );
}
