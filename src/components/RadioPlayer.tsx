"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import CultureBox from "./Culturebox";
import type { Pais, Radio } from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function RadioPlayer() {
  const [paises, setPaises] = useState<Pais[]>([]);
  const [radios, setRadios] = useState<Radio[]>([]);
  const [indice, setIndice] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [estado, setEstado] = useState("Ready");
  const [volume, setVolume] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [info, setInfo] = useState<Pais | null>(null);
  const [paisActivo, setPaisActivo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const volumeRef = useRef(volume);

  useEffect(() => {
    fetch("/paises.json")
      .then((r) => r.json())
      .then((data: Pais[]) => setPaises(data))
      .catch((err) => console.error("Error loading countries:", err));
  }, []);

  const radioActual = radios[indice] ?? null;
  const radioSiguiente =
    radios.length > 0 ? radios[(indice + 1) % radios.length] : null;

  const reproducir = useCallback((radio: Radio) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = radio.url;
    audio.volume = volumeRef.current;
    audio.play().catch(() => setEstado("This station is unavailable"));
    setPlaying(true);
    setImgError(false);
    setEstado("Playing");
  }, []);

  useEffect(() => {
    if (radioActual) reproducir(radioActual);
  }, [indice, radios, radioActual, reproducir]);

  const seleccionarPais = async (pais: Pais) => {
    setPaisActivo(pais.nombre);
    setInfo(pais);
    setMenuOpen(false);
    setLoading(true);
    setEstado("Finding stations...");
    setPlaying(false);
    setRadios([]);

    try {
      const res = await fetch(
        `${API_BASE}/radios?country=${encodeURIComponent(pais.ingles)}`,
      );
      const data = await res.json();
      if (!res.ok || !Array.isArray(data)) {
        setEstado("Couldn't load stations");
        return;
      }
      setRadios(data);
      setIndice(0);
      if (data.length === 0) setEstado("No stations found for this country");
    } catch {
      setEstado("Couldn't load stations");
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      setEstado("Paused");
    } else {
      audio.play().catch(() => setEstado("This station is unavailable"));
      setPlaying(true);
      setEstado("Playing");
    }
  };

  const siguiente = () => {
    if (!radios.length) return;
    setIndice((i) => (i + 1) % radios.length);
  };

  const anterior = () => {
    if (!radios.length) return;
    setIndice((i) => (i - 1 + radios.length) % radios.length);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    volumeRef.current = v;
    if (audioRef.current) audioRef.current.volume = v;
  };

  const iconSrc =
    !imgError && radioActual?.icon ? radioActual.icon : "/Off.webp";

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 md:px-8 md:py-8">
        <header className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              href="/"
              className="text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              ← Home
            </Link>
            <span className="hidden h-4 w-px bg-[var(--line)] md:block" aria-hidden="true" />
            <span className="font-[family-name:var(--font-display)] text-lg tracking-tight md:text-xl">
              International Radio
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="border border-[var(--line)] px-3 py-2 text-sm transition-colors hover:border-[var(--ink)] lg:hidden"
            >
              Countries
            </button>
            <span className="flex items-center gap-2 text-xs tracking-[0.14em] text-[var(--ink-muted)] uppercase">
              <span className={`inline-block h-2 w-2 rounded-full ${playing ? "bg-[var(--signal)] blinking" : "bg-[var(--line)]"}`} aria-hidden="true" />
              {playing ? "On air" : "Standby"}
            </span>
          </div>
        </header>

        <div className="grid flex-1 gap-8 py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:py-10">
          <section className="flex flex-col" aria-label="Player">
            <p className="mb-5 text-xs tracking-[0.16em] text-[var(--ink-muted)] uppercase">
              Now playing{paisActivo ? ` · ${paisActivo}` : ""}
            </p>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
              <div className="flex flex-col gap-8 md:flex-row md:items-start">
                <div className="mx-auto shrink-0 md:mx-0">
                  <div className="relative h-44 w-44 overflow-hidden rounded-full border border-[var(--line)] bg-[#ece8e0] md:h-52 md:w-52">
                    <div className="absolute inset-3 rounded-full border border-[var(--line)]/70" aria-hidden="true" />
                    <div className="absolute inset-[42%] z-10 rounded-full border border-[var(--line)] bg-[var(--surface)]" aria-hidden="true" />
                    <Image
                      src={iconSrc}
                      alt={radioActual?.name ? `${radioActual.name} logo` : "Radio station"}
                      fill
                      className={`object-cover ${playing ? "spinning" : "paused"}`}
                      onError={() => setImgError(true)}
                      priority
                      unoptimized
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                    {radioActual?.country ?? "No station selected"}
                  </p>
                  <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-tight tracking-tight text-balance md:text-4xl">
                    {radioActual?.name ?? "Choose a country to start listening"}
                  </h1>
                  <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
                    {radioActual
                      ? `${radioActual.language || "Live broadcast"}${radios.length > 1 ? ` · station ${indice + 1} of ${radios.length}` : ""}`
                      : "Pick a country from the list and the first available station will play."}
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <button
                      onClick={anterior}
                      disabled={!radios.length}
                      aria-label="Previous station"
                      className="flex h-11 w-11 items-center justify-center border border-[var(--line)] text-lg transition-colors hover:border-[var(--ink)] hover:bg-[var(--paper)] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      ‹
                    </button>
                    <button
                      onClick={togglePlay}
                      disabled={!radios.length}
                      aria-label={playing ? "Pause" : "Play"}
                      className="flex h-14 w-14 items-center justify-center bg-[var(--signal)] text-[var(--paper)] transition-colors hover:bg-[#c44322] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <span className={`block ${playing ? "h-4 w-4 border-x-[4px] border-[var(--paper)]" : "ml-1 h-0 w-0 border-y-[7px] border-y-transparent border-l-[12px] border-l-[var(--paper)]"}`} />
                    </button>
                    <button
                      onClick={siguiente}
                      disabled={!radios.length}
                      aria-label="Next station"
                      className="flex h-11 w-11 items-center justify-center border border-[var(--line)] text-lg transition-colors hover:border-[var(--ink)] hover:bg-[var(--paper)] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      ›
                    </button>
                    <span className="ml-2 text-sm text-[var(--ink-muted)]">
                      {loading ? "Connecting..." : estado}
                    </span>
                  </div>

                  <div className="mt-8 flex max-w-xs items-center gap-3">
                    <label htmlFor="volume" className="text-xs tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                      Volume
                    </label>
                    <input
                      id="volume"
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={volume}
                      onChange={handleVolume}
                      className="h-1 w-full"
                    />
                    <span className="w-8 text-right text-xs tabular-nums text-[var(--ink-muted)]">
                      {Math.round(volume * 100)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 border border-[var(--line)] bg-[var(--surface)] px-5 py-4">
              <p className="text-xs tracking-[0.14em] text-[var(--ink-muted)] uppercase">Up next</p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <p className="truncate font-[family-name:var(--font-display)] text-lg tracking-tight">
                  {radioSiguiente?.name ?? "—"}
                </p>
                <p className="shrink-0 text-sm text-[var(--ink-muted)]">
                  {radioSiguiente?.country ?? ""}
                </p>
              </div>
            </div>

            {info && <CultureBox key={info.codigo} info={info} />}
          </section>

          <section className="hidden min-h-0 flex-col lg:flex" aria-label="Countries and stations">
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-3">
              <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">Countries</h2>
              <span className="text-sm text-[var(--ink-muted)]">{paises.length} on the dial</span>
            </div>

            <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-6 pt-4">
              <div className="min-h-0 overflow-y-auto pr-1">
                <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                  {paises.map((pais) => {
                    const active = paisActivo === pais.nombre;
                    return (
                      <li key={pais.codigo}>
                        <button
                          onClick={() => seleccionarPais(pais)}
                          className={`flex w-full items-center gap-3 px-2 py-3 text-left text-sm transition-colors ${
                            active
                              ? "bg-[var(--ink)] text-[var(--paper)]"
                              : "text-[var(--ink)] hover:bg-[#ece8e0]"
                          }`}
                        >
                          <img
                            src={`https://flagcdn.com/24x18/${pais.codigo.toLowerCase()}.png`}
                            alt=""
                            className="h-[14px] w-[20px] object-cover"
                            width={20}
                            height={14}
                          />
                          <span className="flex-1">{pais.nombre}</span>
                          <span className={`text-xs ${active ? "text-[var(--paper)]/70" : "text-[var(--ink-muted)]"}`}>
                            {pais.idioma}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="min-h-0">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-3">
                  <h3 className="text-xs tracking-[0.16em] text-[var(--ink-muted)] uppercase">
                    Stations {radios.length > 0 ? `(${radios.length})` : ""}
                  </h3>
                </div>
                <div className="max-h-52 overflow-y-auto">
                  {radios.length === 0 ? (
                    <p className="py-4 text-sm text-[var(--ink-muted)]">
                      Stations will appear here after you pick a country.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[var(--line)]">
                      {radios.map((radio, i) => {
                        const active = radioActual?.url === radio.url;
                        return (
                          <li key={`${radio.url}-${i}`}>
                            <button
                              onClick={() => setIndice(i)}
                              className={`flex w-full items-baseline justify-between gap-4 px-2 py-2.5 text-left text-sm transition-colors ${
                                active ? "text-[var(--signal)]" : "text-[var(--ink)] hover:bg-[#ece8e0]"
                              }`}
                            >
                              <span className="truncate">
                                <span className="mr-3 inline-block w-5 text-xs tabular-nums text-[var(--ink-muted)]">
                                  {String(i + 1).padStart(2, "0")}
                                </span>
                                {radio.name}
                              </span>
                              {active && <span className="shrink-0 text-xs tracking-[0.1em] uppercase">Playing</span>}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4 text-xs text-[var(--ink-muted)]">
          <span>Live streams via radio-browser.info</span>
          <Link href="/world" className="transition-colors hover:text-[var(--ink)]">
            Open world map →
          </Link>
        </footer>
      </div>

      <audio
        ref={audioRef}
        onWaiting={() => setEstado("Connecting...")}
        onPlaying={() => setEstado("Playing")}
        onError={() => setEstado("This station is unavailable")}
      />

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close countries"
            className="absolute inset-0 bg-[var(--ink)]/25"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-full max-w-sm flex-col border-r border-[var(--line)] bg-[var(--paper)] shadow-xl">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
              <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">Countries</h2>
              <button
                onClick={() => setMenuOpen(false)}
                className="px-2 py-1 text-sm text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                Close
              </button>
            </div>
            <div className="overflow-y-auto">
              <ul className="divide-y divide-[var(--line)]">
                {paises.map((pais) => {
                  const active = paisActivo === pais.nombre;
                  return (
                    <li key={pais.codigo}>
                      <button
                        onClick={() => seleccionarPais(pais)}
                        className={`flex w-full items-center gap-3 px-5 py-3.5 text-left text-sm transition-colors ${
                          active ? "bg-[var(--ink)] text-[var(--paper)]" : "hover:bg-[#ece8e0]"
                        }`}
                      >
                        <img
                          src={`https://flagcdn.com/24x18/${pais.codigo.toLowerCase()}.png`}
                          alt=""
                          className="h-[14px] w-[20px] object-cover"
                          width={20}
                          height={14}
                        />
                        <span className="flex-1">{pais.nombre}</span>
                        <span className={`text-xs ${active ? "text-[var(--paper)]/70" : "text-[var(--ink-muted)]"}`}>
                          {pais.idioma}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
