import Link from "next/link";
import { Package, User } from "lucide-react";

export const metadata = {
  title: "Mon compte | Tableau Mural Sénégal",
};

export default function MonComptePage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <User className="h-16 w-16 text-accent mx-auto mb-6" />
      <h1 className="font-serif text-3xl font-semibold">Mon compte</h1>
      <p className="mt-4 text-muted leading-relaxed">
        La connexion et l&apos;historique des commandes seront disponibles prochainement.
        En attendant, passez commande via WhatsApp ou consultez votre panier.
      </p>
      <div className="mt-8 flex flex-col gap-3">
        <Link href="/panier" className="btn-primary justify-center">
          <Package className="h-4 w-4" /> Voir mon panier
        </Link>
        <Link href="/boutique" className="btn-secondary justify-center">
          Continuer mes achats
        </Link>
      </div>
    </div>
  );
}
