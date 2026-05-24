import Image from "next/image";
import Link from "next/link";
import { handPaintedWorks } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export const metadata = {
  title: "Galerie | Tableau Mural Sénégal",
  description: "Tableaux peints à la main par des artistes sénégalais — œuvres uniques.",
};

export default function GaleriePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="text-center mb-16">
        <p className="section-badge mb-4">✦ Peintures Originales · Collection Exclusive</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold">Galerie</h1>
        <p className="mt-6 text-muted max-w-2xl mx-auto">
          Tableaux peints à la main par nos artistes — œuvres uniques sur toile tendue sur
          châssis.
        </p>
      </div>

      <p className="section-badge mb-8">✦ Collection · Peintures Originales</p>
      <h2 className="font-serif text-2xl mb-10">Œuvres Uniques — Peintes à la Main</h2>

      <div className="grid gap-8 sm:grid-cols-2">
        {handPaintedWorks.map((work) => (
          <article key={work.id} className="card card-hover overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
              <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs">
                Original
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-serif text-xl font-semibold">{work.title}</h3>
              <p className="text-sm text-muted mt-1">
                {work.artist} · {work.dimensions}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{work.description}</p>
              <p className="mt-4 text-xl font-bold text-accent">{formatPrice(work.price)}</p>
              <a
                href={`https://wa.me/221772624996?text=${encodeURIComponent(`Bonjour, je souhaite acquérir "${work.title}"`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4 inline-flex text-sm"
              >
                Acquérir cette œuvre →
              </a>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-20 card p-12 text-center">
        <h2 className="font-serif text-2xl font-semibold">🖌 Tableaux Peints à la Main</h2>
        <p className="mt-4 text-muted max-w-lg mx-auto">
          Chaque œuvre est unique — réalisée au pinceau par nos artistes, sur toile tendue
          sur châssis.
        </p>
        <Link href="/boutique" className="btn-secondary mt-6 inline-flex">
          Voir la boutique →
        </Link>
      </section>
    </div>
  );
}
