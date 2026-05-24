import Link from "next/link";

export default function DeliveryBanner() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card px-8 py-14 sm:px-14 sm:py-16 text-center shadow-[var(--shadow)]">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-soft blur-3xl" />
          <p className="relative text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            Livraison nationale
          </p>
          <h2 className="relative font-serif mt-4 text-3xl sm:text-4xl font-medium">
            Partout au Sénégal
          </h2>
          <p className="relative mt-4 text-muted max-w-lg mx-auto">
            Dakar, Thiès, Saint-Louis, Ziguinchor, Touba, Kaolack et toutes les régions.
          </p>
          <div className="relative mt-10 flex justify-center gap-12 sm:gap-16">
            {[
              { value: "24–48h", label: "Délai" },
              { value: "10+", label: "Villes" },
              { value: "0 F", label: "Port" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-serif text-3xl font-medium">{s.value}</p>
                <p className="mt-1 text-xs text-muted uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
          <Link href="/boutique" className="btn-primary relative mt-10">
            Voir la boutique
          </Link>
        </div>
      </div>
    </section>
  );
}
