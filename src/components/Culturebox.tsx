"use client";

import { useState } from "react";
import type { Pais } from "@/types";

type Props = {
  info: Pais | null;
};

export default function CultureBox({ info }: Props) {
  const [indice, setIndice] = useState(0);

  if (!info || info.frases.length === 0) return null;

  const frase = info.frases[indice % info.frases.length];

  return (
    <div className="mt-4 border border-[var(--line)] bg-[var(--surface)] px-5 py-4 md:px-6 md:py-5">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-xs tracking-[0.16em] text-[var(--ink-muted)] uppercase">
          A phrase from {info.nombre}
        </p>
        <span className="text-xs tabular-nums text-[var(--ink-muted)]">
          {(indice % info.frases.length) + 1} / {info.frases.length}
        </span>
      </div>
      <p className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-snug tracking-tight md:text-3xl">
        “{frase.texto}”
      </p>
      <p className="mt-2 text-sm text-[var(--ink-muted)]">{frase.traduccion}</p>
      {info.frases.length > 1 && (
        <button
          onClick={() => setIndice((i) => i + 1)}
          className="mt-4 text-xs tracking-[0.1em] text-[var(--ink-muted)] uppercase underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
        >
          Another phrase →
        </button>
      )}
    </div>
  );
}
