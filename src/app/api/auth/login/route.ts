import { NextResponse } from "next/server";
import {
  cookieOptions,
  sessionToken,
  verifyPassword,
  SESSION_COOKIE,
} from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    password?: string;
  };
  if (!body.password || !verifyPassword(body.password)) {
    return NextResponse.json(
      { error: "Şifre hatalı" },
      { status: 401 }
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await sessionToken(), cookieOptions());
  return res;
}
