"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroProducts } from "@/lib/data";
import { formatPriceShort, SUPPORT_LABELS } from "@/lib/utils";
import { getCollectionName } from "@/lib/data";

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % heroProducts.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + heroProducts.length) % heroProducts.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const product = heroProducts[index];

  return (
    <section className="relative min-h-[calc(100vh-80px)] lg:min-h-[90vh]">
      <div className="mx-auto grid max-w-[1400px] lg:grid-cols-2 lg:min-h-[calc(100vh-80px)]">
        {/* Texte */}
        <div className="flex flex-col justify-center px-5 py-16 lg:px-10 lg:py-24 order-2 lg:order-1">
          <p className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">
            Art mural · Sénégal
          </p>
          <h1
            className="animate-fade-up font-serif mt-6 text-[2.75rem] font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[4.25rem]"
            style={{ animationDelay: "0.1s" }}
          >
            Un tableau
            <br />
            <span className="gradient-text italic">change tout</span>
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-md text-lg leading-relaxed text-muted"
            style={{ animationDelay: "0.2s" }}
          >
            Impression haute définition sur toile, canva ou sous verre. Livraison
            24–48h partout au Sénégal.
          </p>
          <div
            className="animate-fade-up mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: "0.3s" }}
          >
            <Link href="/boutique" className="btn-primary group">
              Explorer la boutique
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/photo-personnalisee" className="btn-secondary">
              Votre photo en tableau
            </Link>
          </div>
          <div
            className="animate-fade-up mt-14 flex gap-10 border-t border-border pt-8"
            style={{ animationDelay: "0.4s" }}
          >
            <div>
              <p className="font-serif text-3xl font-medium text-foreground">16+</p>
              <p className="mt-1 text-xs text-muted uppercase tracking-wider">Collections</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-foreground">48h</p>
              <p className="mt-1 text-xs text-muted uppercase tracking-wider">Livraison</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-foreground">0 F</p>
              <p className="mt-1 text-xs text-muted uppercase tracking-wider">Frais de port</p>
            </div>
          </div>
        </div>

        {/* Image hero */}
        <div className="relative order-1 lg:order-2 px-5 pt-6 pb-4 lg:px-6 lg:py-8">
          <div className="relative h-[55vh] lg:h-full min-h-[420px] rounded-3xl overflow-hidden shadow-[var(--shadow-lg)] animate-slide-in">
            {heroProducts.map((p, i) => (
              <div
                key={p.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  i === index ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover"
                  priority={i === 0}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-20 pointer-events-none" />

            <div className="absolute bottom-0 left-0 right-0 z-30 p-6 sm:p-8">
              {product.badge && (
                <span className="inline-block rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-foreground mb-3">
                  {product.badge}
                </span>
              )}
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                {product.name}
              </h2>
              <p className="mt-1 text-sm text-white/80">
                {SUPPORT_LABELS[product.support]} · {getCollectionName(product.collection)}
              </p>
              <p className="mt-2 text-white font-semibold">
                dès {formatPriceShort(product.priceFrom)}
              </p>
            </div>

            <button
              type="button"
              onClick={prev}
              className="absolute left-4 top-1/2 z-30 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-foreground shadow-lg backdrop-blur transition hover:bg-white"
              aria-label="Précédent"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-4 top-1/2 z-30 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-foreground shadow-lg backdrop-blur transition hover:bg-white"
              aria-label="Suivant"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            {heroProducts.slice(0, 8).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === index % 8 ? "w-10 bg-accent" : "w-1 bg-border-strong hover:bg-muted"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
