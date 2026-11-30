"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Lead, LeadStatus } from "@/lib/types";
import { LEAD_STATUSES, STATUS_LABELS_TR } from "@/lib/types";

type Props = {
  initial?: Lead;
  mode: "create" | "edit";
};

const empty = {
  company: "",
  city: "",
  niche: "",
  contactName: "",
  email: "",
  phone: "",
  website: "",
  status: "new" as LeadStatus,
  notes: "",
};

export function LeadForm({ initial, mode }: Props) {
  const router = useRouter();
  const [form, setForm] = useState(initial ? { ...initial } : empty);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function set<K extends keyof typeof empty>(key: K, value: (typeof empty)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const url = mode === "create" ? "/api/leads" : `/api/leads/${initial!.id}`;
      const method = mode === "create" ? "POST" : "PATCH";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: form.company,
          city: form.city,
          niche: form.niche,
          contactName: form.contactName,
          email: form.email,
          phone: form.phone,
          website: form.website,
          status: form.status,
          notes: form.notes,
        }),
      });
      const data = (await res.json()) as { error?: string; lead?: Lead };
      if (!res.ok) {
        setError(data.error || "Kaydedilemedi");
        return;
      }
      router.push(mode === "create" ? "/leads" : `/leads/${data.lead?.id}`);
      router.refresh();
    } catch {
      setError("Ağ hatası");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!initial || !confirm("Bu lead silinsin mi?")) return;
    setSaving(true);
    await fetch(`/api/leads/${initial.id}`, { method: "DELETE" });
    router.push("/leads");
    router.refresh();
  }

  const field =
    "w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--accent)]";

  return (
    <form onSubmit={onSubmit} className="grid max-w-2xl gap-4">
      <label className="grid gap-1 text-sm">
        <span>Şirket *</span>
        <input
          className={field}
          value={form.company}
          onChange={(e) => set("company", e.target.value)}
          required
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span>Şehir</span>
          <input
            className={field}
            value={form.city}
            onChange={(e) => set("city", e.target.value)}
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span>Sektör / niche</span>
          <input
            className={field}
            value={form.niche}
            onChange={(e) => set("niche", e.target.value)}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span>İlgili kişi</span>
          <input
            className={field}
            value={form.contactName}
            onChange={(e) => set("contactName", e.target.value)}
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span>Durum</span>
          <select
            className={field}
            value={form.status}
            onChange={(e) => set("status", e.target.value as LeadStatus)}
          >
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS_TR[s]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span>E-posta</span>
          <input
            type="email"
            className={field}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span>Telefon</span>
          <input
            className={field}
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </label>
      </div>
      <label className="grid gap-1 text-sm">
        <span>Web sitesi</span>
        <input
          className={field}
          value={form.website}
          onChange={(e) => set("website", e.target.value)}
          placeholder="https://"
        />
      </label>
      <label className="grid gap-1 text-sm">
        <span>Notlar</span>
        <textarea
          className={`${field} min-h-28`}
          value={form.notes}
          onChange={(e) => set("notes", e.target.value)}
        />
      </label>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
        >
          {saving ? "Kaydediliyor…" : mode === "create" ? "Ekle" : "Kaydet"}
        </button>
        {mode === "edit" && (
          <button
            type="button"
            onClick={onDelete}
            disabled={saving}
            className="rounded-md border border-red-200 px-4 py-2 text-sm text-red-700 hover:bg-red-50"
          >
            Sil
          </button>
        )}
      </div>
    </form>
  );
}
