import Link from "next/link";
import { LogoutButton } from "./LogoutButton";

export function AppShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-[var(--line)] bg-[var(--panel)]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-6">
            <Link href="/" className="font-display text-lg tracking-tight text-[var(--ink)]">
              Lead Outreach
            </Link>
            <nav className="flex gap-3 text-sm text-[var(--muted)]">
              <Link href="/" className="hover:text-[var(--ink)]">
                Panel
              </Link>
              <Link href="/leads" className="hover:text-[var(--ink)]">
                Leadler
              </Link>
              <Link href="/leads/new" className="hover:text-[var(--ink)]">
                Yeni lead
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-[var(--muted)] sm:inline">
              {title}
            </span>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
