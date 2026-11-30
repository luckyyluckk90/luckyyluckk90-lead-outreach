import { NextResponse } from "next/server";
import { importCsv } from "@/lib/leads";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  let csvText = "";

  if (contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    const file = form.get("file");
    if (file && typeof file !== "string") {
      csvText = await file.text();
    }
  } else {
    csvText = await request.text();
  }

  if (!csvText.trim()) {
    return NextResponse.json(
      { error: "CSV içeriği boş" },
      { status: 400 }
    );
  }

  const result = await importCsv(csvText);
  return NextResponse.json(result);
}
