import { NextResponse } from "next/server";
import { createLead, listLeads } from "@/lib/leads";

export async function GET() {
  const leads = await listLeads();
  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const lead = await createLead(body);
    return NextResponse.json({ lead }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Kayıt hatası";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
