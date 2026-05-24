import { Suspense } from "react";
import BoutiqueClient from "@/components/BoutiqueClient";

export const metadata = {
  title: "Boutique | Tableau Mural Sénégal",
  description:
    "Tableau PVC Forex, Canva, Sous Verre — 16 tableaux disponibles. Livraison Dakar 48h.",
};

export default function BoutiquePage() {
  return (
    <Suspense fallback={<BoutiqueSkeleton />}>
      <BoutiqueClient />
    </Suspense>
  );
}

function BoutiqueSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 animate-pulse">
      <div className="h-10 bg-card rounded w-1/3 mx-auto mb-8" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-[4/5] bg-card rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
