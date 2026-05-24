import Image from "next/image";
import Link from "next/link";
import { handPaintedWorks } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import SectionHeader from "./SectionHeader";

export default function HandPaintedSection() {
  return (
    <section className="py-20 lg:py-28 bg-card border-y border-border">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <SectionHeader
          badge="Œuvres originales"
          title="Peints à la main"
          subtitle="Chaque pièce est unique, signée par l'artiste — acrylique sur toile tendue."
          align="center"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {handPaintedWorks.map((work) => (
            <article
              key={work.id}
              className="group overflow-hidden rounded-3xl border border-border bg-background shadow-[var(--shadow)] transition-all duration-300 hover:shadow-[var(--shadow-lg)]"
            >
              <div className="grid md:grid-cols-5">
                <div className="relative aspect-[4/5] md:col-span-2 md:aspect-auto md:min-h-[360px]">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:col-span-3 md:p-10">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Peinture originale
                  </span>
                  <h3 className="font-serif mt-3 text-3xl font-medium">{work.title}</h3>
                  <p className="mt-2 text-sm text-muted">
                    {work.artist} · {work.medium} · {work.dimensions}
                  </p>
                  <p className="mt-5 text-[15px] leading-relaxed text-muted">
                    {work.description}
                  </p>
                  <p className="mt-6 font-serif text-2xl font-medium text-foreground">
                    {formatPrice(work.price)}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/221772624996?text=${encodeURIComponent(`Bonjour, je souhaite acquérir "${work.title}" (réf. ${work.id})`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm"
                    >
                      Acquérir cette œuvre
                    </a>
                    <Link href="/galerie" className="btn-secondary text-sm">
                      Voir la galerie
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
