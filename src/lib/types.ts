export const LEAD_STATUSES = [
  "new",
  "contacted",
  "replied",
  "won",
  "pass",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type Lead = {
  id: string;
  company: string;
  city: string;
  niche: string;
  contactName: string;
  email: string;
  phone: string;
  website: string;
  status: LeadStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type LeadInput = Omit<Lead, "id" | "createdAt" | "updatedAt"> & {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
};

export const STATUS_LABELS_TR: Record<LeadStatus, string> = {
  new: "Yeni",
  contacted: "İletişime geçildi",
  replied: "Cevap geldi",
  won: "Kazanıldı",
  pass: "Vazgeçildi",
};
