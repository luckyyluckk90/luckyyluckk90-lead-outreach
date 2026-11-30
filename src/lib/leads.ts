import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import type { Lead, LeadInput, LeadStatus } from "./types";
import { LEAD_STATUSES } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "leads.json");

const SEED: Lead[] = [
  {
    id: "seed-1",
    company: "Bursa Kahve Dükkanı",
    city: "Bursa",
    niche: "Kafe",
    contactName: "Ayşe Yılmaz",
    email: "ornek@kahve.example",
    phone: "+90 224 000 00 00",
    website: "",
    status: "new",
    notes: "Web sitesi yok — örnek kayıt",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "seed-2",
    company: "Nilüfer Oto Servis",
    city: "Bursa",
    niche: "Otomotiv",
    contactName: "Mehmet Demir",
    email: "info@otoservis.example",
    phone: "",
    website: "https://weak-site.example",
    status: "contacted",
    notes: "Eski site, mobil uyumsuz",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

async function ensureFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(SEED, null, 2), "utf8");
  }
}

async function readAll(): Promise<Lead[]> {
  await ensureFile();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  try {
    const parsed = JSON.parse(raw) as Lead[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeAll(leads: Lead[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), "utf8");
}

function normalizeStatus(status: string | undefined): LeadStatus {
  if (status && (LEAD_STATUSES as readonly string[]).includes(status)) {
    return status as LeadStatus;
  }
  return "new";
}

export async function listLeads(): Promise<Lead[]> {
  const leads = await readAll();
  return leads.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getLead(id: string): Promise<Lead | null> {
  const leads = await readAll();
  return leads.find((l) => l.id === id) ?? null;
}

export async function createLead(
  input: Partial<LeadInput>
): Promise<Lead> {
  const now = new Date().toISOString();
  const lead: Lead = {
    id: randomUUID(),
    company: (input.company || "").trim(),
    city: (input.city || "").trim(),
    niche: (input.niche || "").trim(),
    contactName: (input.contactName || "").trim(),
    email: (input.email || "").trim(),
    phone: (input.phone || "").trim(),
    website: (input.website || "").trim(),
    status: normalizeStatus(input.status),
    notes: (input.notes || "").trim(),
    createdAt: now,
    updatedAt: now,
  };
  if (!lead.company) {
    throw new Error("Şirket adı zorunlu");
  }
  const leads = await readAll();
  leads.push(lead);
  await writeAll(leads);
  return lead;
}

export async function updateLead(
  id: string,
  input: Partial<LeadInput>
): Promise<Lead | null> {
  const leads = await readAll();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx < 0) return null;
  const prev = leads[idx];
  const next: Lead = {
    ...prev,
    company: input.company !== undefined ? input.company.trim() : prev.company,
    city: input.city !== undefined ? input.city.trim() : prev.city,
    niche: input.niche !== undefined ? input.niche.trim() : prev.niche,
    contactName:
      input.contactName !== undefined
        ? input.contactName.trim()
        : prev.contactName,
    email: input.email !== undefined ? input.email.trim() : prev.email,
    phone: input.phone !== undefined ? input.phone.trim() : prev.phone,
    website: input.website !== undefined ? input.website.trim() : prev.website,
    status:
      input.status !== undefined ? normalizeStatus(input.status) : prev.status,
    notes: input.notes !== undefined ? input.notes.trim() : prev.notes,
    updatedAt: new Date().toISOString(),
  };
  if (!next.company) throw new Error("Şirket adı zorunlu");
  leads[idx] = next;
  await writeAll(leads);
  return next;
}

export async function deleteLead(id: string): Promise<boolean> {
  const leads = await readAll();
  const next = leads.filter((l) => l.id !== id);
  if (next.length === leads.length) return false;
  await writeAll(next);
  return true;
}

export async function countsByStatus(): Promise<Record<LeadStatus, number>> {
  const leads = await readAll();
  const counts = Object.fromEntries(
    LEAD_STATUSES.map((s) => [s, 0])
  ) as Record<LeadStatus, number>;
  for (const lead of leads) {
    counts[lead.status] = (counts[lead.status] || 0) + 1;
  }
  return counts;
}

export async function importCsv(csvText: string): Promise<{ imported: number }> {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return { imported: 0 };

  const header = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idx = (name: string) => header.indexOf(name);

  let imported = 0;
  for (const line of lines.slice(1)) {
    const cols = splitCsvLine(line);
    const get = (name: string) => {
      const i = idx(name);
      return i >= 0 ? cols[i] || "" : "";
    };
    const company = get("company") || get("şirket") || get("firma");
    if (!company) continue;
    await createLead({
      company,
      city: get("city") || get("şehir") || get("sehir"),
      niche: get("niche") || get("sektör") || get("sektor"),
      contactName: get("contactname") || get("contact") || get("kişi") || get("kisi"),
      email: get("email") || get("eposta"),
      phone: get("phone") || get("telefon"),
      website: get("website") || get("site"),
      status: normalizeStatus(get("status") || get("durum")),
      notes: get("notes") || get("notlar"),
    });
    imported += 1;
  }
  return { imported };
}

function splitCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      out.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}
