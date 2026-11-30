"use client";

import { useState } from "react";

export function TelegramTestButton() {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function send() {
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/telegram/test", { method: "POST" });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatus(data.error || "Gönderilemedi");
      } else {
        setStatus("Test bildirimi gönderildi ✓");
      }
    } catch {
      setStatus("Ağ hatası");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={send}
        disabled={loading}
        className="inline-flex w-fit items-center rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Gönderiliyor…" : "Telegram test bildirimi gönder"}
      </button>
      {status && (
        <p className="text-sm text-[var(--muted)]" role="status">
          {status}
        </p>
      )}
    </div>
  );
}
