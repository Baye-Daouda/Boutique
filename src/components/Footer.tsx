import Link from "next/link";
import { collections } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-serif text-2xl font-medium text-white">
              Tableau Mural
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Des tableaux d&apos;exception pour sublimer votre intérieur. Art africain et
              impressions premium, livrés chez vous.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Boutique
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {collections.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/boutique?collection=${c.slug}`} className="hover:text-white transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/photo-personnalisee" className="text-accent-light hover:text-white">
                  Photo personnalisée
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Inspiration
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li><Link href="/galerie" className="hover:text-white">Galerie</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog déco</Link></li>
              <li><Link href="/contact" className="hover:text-white">Conseil déco</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Contact
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li><a href="tel:+221772624996" className="hover:text-white">+221 77 262 49 96</a></li>
              <li>
                <a href="mailto:tableaumuralsenegal@gmail.com" className="hover:text-white">
                  tableaumuralsenegal@gmail.com
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink("Bonjour, je souhaite commander un tableau.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:underline"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© 2025 Tableau Mural Sénégal</p>
          <p>Livraison 24–48h · Paiement à la livraison</p>
        </div>
      </div>
    </footer>
  );
}
