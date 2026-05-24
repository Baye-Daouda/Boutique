import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { handPaintedWorks } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function GalleryPreview() {
  return (
    <section className="py-20 lg:py-28 border-t border-border">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <SectionHeader badge="Galerie" title="Œuvres uniques" subtitle="Tableaux peints à la main par des artistes sénégalais.">
          <Link href="/galerie" className="btn-secondary hidden sm:inline-flex shrink-0">
            Visiter <ArrowRight className="h-4 w-4" />
          </Link>
        </SectionHeader>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {handPaintedWorks.map((w) => (
            <Link key={w.id} href="/galerie" className="group block">
              <div className="image-frame relative aspect-[3/4] shadow-[var(--shadow)] transition-all duration-300 group-hover:shadow-[var(--shadow-lg)]">
                <Image
                  src={w.image}
                  alt={w.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="25vw"
                />
              </div>
              <p className="mt-4 font-serif text-lg font-medium">{w.title}</p>
              <p className="text-sm text-muted">{w.artist}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
