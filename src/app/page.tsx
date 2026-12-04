import Link from "next/link";
import paises from "../../public/paises.json";

const steps = [
  {
    n: "01",
    title: "Pick a place",
    text: "Choose a country from the list. Each one carries its own stations and a small piece of local language.",
  },
  {
    n: "02",
    title: "Tune in",
    text: "Press play and the stream connects live. No account, no download.",
  },
  {
    n: "03",
    title: "Wander",
    text: "Open the world map to find stations by where they broadcast from.",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 md:px-10 md:py-10">
        <header className="flex items-baseline justify-between border-b border-[var(--line)] pb-4">
          <span className="font-[family-name:var(--font-display)] text-lg tracking-tight">
            International Radio
          </span>
          <span className="flex items-center gap-2 text-xs tracking-[0.18em] text-[var(--ink-muted)] uppercase">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--signal)] blinking" aria-hidden="true" />
            Live
          </span>
        </header>

        <section className="grid flex-1 gap-12 py-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end md:py-20">
          <div className="tune-in">
            <p className="mb-6 text-sm tracking-[0.14em] text-[var(--ink-muted)] uppercase">
              A shortwave set for the whole world
            </p>
            <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
              Voices, music, <span className="text-[var(--teal)]">news</span> — from somewhere else.
            </h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-[var(--ink-muted)] md:text-lg">
              Pick a country and listen to its radio stations live. Free, in your browser, with nothing between you and the broadcast.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/radio"
                className="inline-flex items-center gap-3 bg-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--teal)]"
              >
                Listen by country
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/world"
                className="inline-flex items-center gap-3 border border-[var(--ink)] px-6 py-3.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              >
                Explore the map
              </Link>
            </div>
          </div>

          <div className="tune-in md:justify-self-end" style={{ animationDelay: "80ms" }}>
            <div className="border-t border-[var(--line)] pt-4">
              <div className="mb-5 flex items-end justify-between gap-4">
                <p className="font-[family-name:var(--font-display)] text-2xl leading-none md:text-3xl">
                   {paises.length} countries
                </p>
                <p className="text-sm text-[var(--ink-muted)]">on the dial</p>
              </div>
              <div className="flex items-end gap-[3px] text-[var(--ink-muted)]" aria-hidden="true">
                {Array.from({ length: 48 }).map((_, i) => (
                  <span
                    key={i}
                    className="block w-px bg-current"
                    style={{ height: i % 6 === 0 ? 20 : i % 3 === 0 ? 12 : 7, opacity: i % 6 === 0 ? 0.9 : 0.45 }}
                  />
                ))}
              </div>
              <div className="mt-3 flex justify-between text-[11px] tracking-[0.08em] text-[var(--ink-muted)]">
                <span>88</span>
                <span>92</span>
                <span>96</span>
                <span>100</span>
                <span>104</span>
                <span>108 MHz</span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[var(--line)] py-10 md:py-12" aria-label="How it works">
          <div className="grid gap-10 md:grid-cols-3 md:gap-12">
            {steps.map((step) => (
              <div key={step.n} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                <span className="font-[family-name:var(--font-display)] text-2xl leading-none text-[var(--signal)]">
                  {step.n}
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-2xl leading-tight tracking-tight">
                    {step.title}
                  </h2>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-[var(--ink-muted)]">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5 text-xs text-[var(--ink-muted)]">
          <span>Live streams from radio-browser.info</span>
          <span>Built for listening, not for collecting data.</span>
        </footer>
      </div>
    </main>
  );
}
