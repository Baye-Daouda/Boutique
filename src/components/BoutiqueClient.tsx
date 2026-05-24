"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Search } from "lucide-react";
import { catalogProducts, collections } from "@/lib/data";
import ProductCard from "./ProductCard";
import SupportSelector from "./SupportSelector";
import SectionHeader from "./SectionHeader";
import type { CollectionSlug, SupportType } from "@/lib/types";
import { getCollectionName } from "@/lib/data";

type SortOption = "default" | "price-asc" | "price-desc" | "name";

export default function BoutiqueClient() {
  const searchParams = useSearchParams();
  const collectionParam = searchParams.get("collection") as CollectionSlug | null;

  const [step, setStep] = useState<"support" | "catalog">(collectionParam ? "catalog" : "support");
  const [support, setSupport] = useState<SupportType | null>(null);
  const [collection, setCollection] = useState<CollectionSlug | null>(collectionParam);
  const [sort, setSort] = useState<SortOption>("default");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = [...catalogProducts];
    if (support) list = list.filter((p) => p.support === support);
    if (collection) list = list.filter((p) => p.collection === collection);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (sort === "price-asc") list.sort((a, b) => a.priceFrom - b.priceFrom);
    if (sort === "price-desc") list.sort((a, b) => b.priceFrom - a.priceFrom);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [support, collection, sort, search]);

  if (step === "support") {
    return (
      <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            {catalogProducts.length} tableaux
          </p>
          <h1 className="font-serif mt-4 text-4xl sm:text-5xl font-medium tracking-tight">
            Notre boutique
          </h1>
          <p className="mt-5 text-muted text-lg">
            Impression HD · 4 formats · Livraison 24–48h
          </p>
        </div>

        <SectionHeader badge="Collections" title="Par thème" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 mb-20">
          {collections.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => {
                setCollection(c.slug);
                setStep("catalog");
              }}
              className="group text-left overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow)] transition-all hover:shadow-[var(--shadow-lg)] hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="25vw"
                />
              </div>
              <div className="p-5">
                <p className="font-serif text-lg font-medium">{c.name}</p>
                <p className="mt-1 text-xs text-muted">{c.description}</p>
              </div>
            </button>
          ))}
          <Link
            href="/photo-personnalisee"
            className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-accent/30 bg-accent-soft/50 p-6 text-center min-h-[200px] transition hover:border-accent"
          >
            <p className="font-serif text-lg font-medium text-accent">Photo personnalisée</p>
            <p className="mt-2 text-xs text-muted">Votre image, votre tableau</p>
          </Link>
        </div>

        <SectionHeader badge="Supports" title="Choisissez votre finition" subtitle="Sous verre, canva, forex ou peinture originale." />
        <SupportSelector
          selected={support}
          onSelect={(s) => {
            setSupport(s);
            setStep("catalog");
          }}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-10 lg:px-10 lg:py-16">
      <button
        type="button"
        onClick={() => {
          setStep("support");
          setSupport(null);
          setCollection(null);
        }}
        className="btn-ghost mb-8 -ml-2 text-sm"
      >
        <ArrowLeft className="h-4 w-4" /> Retour
      </button>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
        <div>
          <h1 className="font-serif text-3xl font-medium">
            {collection ? getCollectionName(collection) : "Tous les tableaux"}
          </h1>
          <p className="mt-2 text-muted">{filtered.length} résultat{filtered.length > 1 ? "s" : ""}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              type="search"
              placeholder="Rechercher…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-11"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="input-field w-auto min-w-[160px]"
          >
            <option value="default">Par défaut</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="name">A → Z</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-6 scrollbar-hide">
        <button
          type="button"
          onClick={() => setCollection(null)}
          className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
            !collection ? "bg-foreground text-white" : "bg-card border border-border text-muted hover:text-foreground"
          }`}
        >
          Toutes
        </button>
        {collections.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setCollection(c.slug)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all ${
              collection === c.slug ? "bg-foreground text-white" : "bg-card border border-border text-muted hover:text-foreground"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card py-24 text-center shadow-[var(--shadow)]">
          <p className="font-serif text-xl font-medium">Aucun tableau trouvé</p>
          <p className="mt-2 text-muted">Modifiez vos filtres ou votre recherche.</p>
          <button
            type="button"
            onClick={() => {
              setSupport(null);
              setCollection(null);
              setSearch("");
            }}
            className="btn-secondary mt-8"
          >
            Réinitialiser
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      <div className="mt-20 overflow-hidden rounded-[2rem] bg-accent-soft border border-accent/10">
        <div className="grid md:grid-cols-2 items-center gap-8 p-10 sm:p-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">Sur mesure</p>
            <h2 className="font-serif mt-3 text-2xl font-medium">Votre photo en tableau</h2>
            <p className="mt-4 text-muted text-sm leading-relaxed">
              Mariage, portrait, souvenir — imprimé en HD et livré chez vous.
            </p>
            <Link href="/photo-personnalisee" className="btn-primary mt-6 inline-flex">
              Créer mon tableau
            </Link>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden hidden md:block">
            <Image
              src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80"
              alt="Personnalisé"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
