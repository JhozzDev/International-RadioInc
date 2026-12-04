import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[var(--paper)] px-6 text-[var(--ink)]">
      <h1 className="font-[family-name:var(--font-display)] text-7xl tracking-tight text-[var(--signal)]">
        404
      </h1>
      <p className="text-[var(--ink-muted)]">This frequency doesn&apos;t exist.</p>
      <Link
        href="/"
        className="border border-[var(--ink)] px-6 py-3 text-sm transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
      >
        Back to the dial
      </Link>
    </main>
  );
}
