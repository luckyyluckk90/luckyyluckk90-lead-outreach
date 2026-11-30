export async function sendTelegramMessage(text: string): Promise<{
  ok: boolean;
  error?: string;
  result?: unknown;
}> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return {
      ok: false,
      error:
        "TELEGRAM_BOT_TOKEN veya TELEGRAM_CHAT_ID tanımlı değil (.env.local)",
    };
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
    }),
  });

  const body = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    description?: string;
  };

  if (!res.ok || !body.ok) {
    return {
      ok: false,
      error: body.description || `Telegram HTTP ${res.status}`,
    };
  }

  return { ok: true, result: body };
}

export function sampleImportantReplyMessage(): string {
  return [
    "<b>🔔 Önemli cevap (test)</b>",
    "",
    "<b>Firma:</b> Bursa Kahve Dükkanı",
    "<b>Kişi:</b> Ayşe Yılmaz",
    "<b>Konu:</b> Web sitesi teklifi",
    "",
    "Merhaba, sitenizi yaptırmak istiyoruz. Fiyat alabilir miyiz?",
    "",
    "<i>Bu bir test bildirimidir — Phase 1 Telegram bağlantısı.</i>",
  ].join("\n");
}
