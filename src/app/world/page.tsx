"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { Radio } from "@/types";

const RadioMap = dynamic(() => import("@/components/Map"), {
  ssr: false,
});

export default function World() {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  const [radios, setRadios] = useState<Radio[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    async function loadRadios() {
      try {
        const res = await fetch(`${API_BASE}/all`);
        const data = await res.json();
        if (!res.ok || !Array.isArray(data)) throw new Error("bad response");
        setRadios(data);
        setStatus("ready");
      } catch (err) {
        console.error("Error loading radios:", err);
        setStatus("error");
      }
    }

    loadRadios();
  }, [API_BASE]);

  return (
    <main className="flex min-h-screen flex-col bg-[var(--paper)] text-[var(--ink)]">
      <header className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4 md:px-8">
        <div className="flex items-center gap-4 md:gap-6">
          <Link
            href="/"
            className="text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            ← Home
          </Link>
          <span className="hidden h-4 w-px bg-[var(--line)] md:block" aria-hidden="true" />
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg tracking-tight md:text-xl">
              World map
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              {status === "loading" && "Loading stations..."}
              {status === "error" && "Couldn't load stations. Is the API running?"}
              {status === "ready" && `${radios.length} stations with a known location`}
            </p>
          </div>
        </div>
        <Link
          href="/radio"
          className="border border-[var(--line)] px-3 py-2 text-sm transition-colors hover:border-[var(--ink)]"
        >
          Listen by country
        </Link>
      </header>

      <div className="min-h-0 flex-1 p-3 md:p-5">
        <div className="h-[calc(100vh-6.5rem)] min-h-[420px] overflow-hidden border border-[var(--line)] bg-[#e9e5dc]">
          <RadioMap stations={radios} />
        </div>
      </div>
    </main>
  );
}
