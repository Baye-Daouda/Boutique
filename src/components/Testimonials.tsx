"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Testimonials() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-20 lg:py-28 bg-card border-y border-border">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <SectionHeader
          badge="Avis clients"
          title="Ils nous font confiance"
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-3 mb-14">
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="rounded-2xl border border-border bg-background p-8 shadow-sm"
            >
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-[15px] leading-relaxed text-foreground/90">
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="mt-6 text-sm font-semibold">{t.name}</p>
            </article>
          ))}
        </div>

        <div className="mx-auto max-w-md rounded-3xl border border-border bg-background p-10 text-center shadow-[var(--shadow)]">
          <p className="font-medium">Laisser un avis</p>
          <div className="mt-6 flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                aria-label={`${n} étoiles`}
              >
                <Star
                  className={`h-7 w-7 transition-colors ${
                    n <= (hover || rating) ? "fill-accent text-accent" : "text-border-strong"
                  }`}
                />
              </button>
            ))}
          </div>
          {submitted ? (
            <p className="mt-6 text-sm text-success font-medium">Merci pour votre avis !</p>
          ) : (
            <button
              type="button"
              className="btn-primary mt-8 w-full justify-center"
              disabled={rating === 0}
              onClick={() => setSubmitted(true)}
            >
              Publier
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
