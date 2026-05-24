"use client";

import Link from "next/link";
import { useState } from "react";
import SectionHeader from "./SectionHeader";

const rooms = [
  { id: "salon", label: "Salon" },
  { id: "bureau", label: "Bureau" },
  { id: "chambre", label: "Chambre" },
  { id: "cuisine", label: "Cuisine" },
];

const styles = [
  { id: "moderne", title: "Moderne & épuré", desc: "Lignes nettes, couleurs douces" },
  { id: "culturel", title: "Culturel sénégalais", desc: "Art local, couleurs vives" },
  { id: "photo", title: "Photo personnalisée", desc: "Vos souvenirs en tableau", href: "/photo-personnalisee" },
];

export default function RoomConfigurator() {
  const [room, setRoom] = useState("salon");

  return (
    <section className="py-20 lg:py-28 bg-accent-soft/50">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <SectionHeader
          badge="Guide"
          title="Trouvez le tableau fait pour vous"
          subtitle="Choisissez votre pièce ou votre style — on vous oriente vers les bonnes collections."
          align="center"
        />

        <div className="grid gap-8 lg:grid-cols-2 max-w-4xl mx-auto">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow)]">
            <h3 className="font-serif text-xl font-medium">Votre pièce</h3>
            <p className="mt-2 text-sm text-muted">Où accrohez-vous le tableau ?</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {rooms.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRoom(r.id)}
                  className={`rounded-2xl border px-4 py-4 text-sm font-medium transition-all ${
                    room === r.id
                      ? "border-foreground bg-foreground text-white"
                      : "border-border-strong hover:border-foreground/30"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <Link href={`/boutique?room=${room}`} className="btn-primary mt-8 w-full justify-center">
              Voir les tableaux
            </Link>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow)]">
            <h3 className="font-serif text-xl font-medium">Votre style</h3>
            <p className="mt-2 text-sm text-muted">Ce qui vous ressemble</p>
            <div className="mt-6 space-y-3">
              {styles.map((s) => (
                <Link
                  key={s.id}
                  href={s.href ?? `/boutique?style=${s.id}`}
                  className="flex items-center justify-between rounded-2xl border border-border px-5 py-4 transition-all hover:border-foreground/20 hover:bg-background"
                >
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="text-xs text-muted mt-0.5">{s.desc}</p>
                  </div>
                  <span className="text-muted">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
