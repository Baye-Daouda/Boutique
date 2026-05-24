import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { getCollectionName } from "@/lib/data";
import { formatPriceShort, SUPPORT_LABELS } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  href?: string;
}

export default function ProductCard({ product, href }: ProductCardProps) {
  const link = href ?? `/boutique?product=${product.id}`;

  return (
    <Link href={link} className="group block">
      <article className="card card-hover overflow-hidden">
        <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground shadow-sm">
              {product.badge}
            </span>
          )}
          <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-foreground opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <div className="p-5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
            {getCollectionName(product.collection)}
          </p>
          <h3 className="mt-1 font-serif text-lg font-medium leading-snug group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs text-muted">{SUPPORT_LABELS[product.support]}</p>
            <p className="text-sm font-semibold text-foreground">
              {formatPriceShort(product.priceFrom)}
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}
