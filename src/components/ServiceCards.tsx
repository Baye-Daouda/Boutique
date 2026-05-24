import Link from "next/link";
import { Palette, Sparkles } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Conseil déco gratuit",
    description:
      "Envoyez une photo de votre mur — on vous recommande le tableau idéal selon votre espace.",
    href: "/contact",
    cta: "Obtenir un conseil",
  },
  {
    icon: Sparkles,
    title: "Galerie clients",
    description:
      "Visualisez nos tableaux dans de vrais intérieurs sénégalais avant de commander.",
    href: "/galerie",
    cta: "Voir la galerie",
  },
];

export default function ServiceCards() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map(({ icon: Icon, title, description, href, cta }) => (
            <Link
              key={title}
              href={href}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-10 shadow-[var(--shadow)] transition-all duration-300 hover:shadow-[var(--shadow-lg)] hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif mt-8 text-2xl font-medium">{title}</h3>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
                {description}
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent group-hover:gap-3 transition-all">
                {cta} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
