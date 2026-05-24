import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { catalogProducts } from "@/lib/data";
import ProductCard from "./ProductCard";
import SectionHeader from "./SectionHeader";

export default function PopularProducts() {
  const popular = catalogProducts.slice(0, 8);

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <SectionHeader
          badge="Sélection"
          title="Produits populaires"
          subtitle="Les tableaux préférés de nos clients au Sénégal."
        >
          <Link href="/boutique" className="btn-secondary shrink-0 hidden sm:inline-flex">
            Tout voir
            <ArrowRight className="h-4 w-4" />
          </Link>
        </SectionHeader>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {popular.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-10 text-center sm:hidden">
          <Link href="/boutique" className="btn-secondary">
            Voir toute la boutique
          </Link>
        </div>
      </div>
    </section>
  );
}
