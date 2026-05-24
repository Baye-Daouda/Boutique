import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

const features = [
  "Impression haute définition",
  "Sous verre, Canva ou PVC Forex",
  "Livraison 24–48h au Sénégal",
];

export default function PhotoCustomSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="overflow-hidden rounded-[2rem] bg-foreground text-white">
          <div className="grid lg:grid-cols-2">
            <div className="p-10 sm:p-14 lg:p-16 flex flex-col justify-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Sur mesure
              </p>
              <h2 className="font-serif mt-4 text-3xl sm:text-4xl font-medium leading-tight">
                Votre photo,
                <br />
                <span className="italic text-accent-light">votre tableau</span>
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-white/70 max-w-md">
                Mariage, famille, portrait… Envoyez votre photo, choisissez format et
                support, recevez votre œuvre encadrée.
              </p>
              <ul className="mt-8 space-y-3">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-white/80">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                      <Check className="h-3 w-3 text-white" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/photo-personnalisee"
                className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-semibold text-foreground transition hover:bg-accent-soft w-fit"
              >
                Créer mon tableau
              </Link>
            </div>
            <div className="relative min-h-[320px] lg:min-h-full">
              <Image
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80"
                alt="Photo personnalisée"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
