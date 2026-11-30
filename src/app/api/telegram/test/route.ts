import { NextResponse } from "next/server";
import {
  sampleImportantReplyMessage,
  sendTelegramMessage,
} from "@/lib/telegram";

export async function POST() {
  const result = await sendTelegramMessage(sampleImportantReplyMessage());
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error || "Telegram hatası" },
      { status: 400 }
    );
  }
  return NextResponse.json({ ok: true });
}
