"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppLink, formatPrice, SUPPORT_LABELS } from "@/lib/utils";

export default function PanierPage() {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart();

  const handleCheckout = () => {
    const lines = items.map(
      (i) =>
        `• ${i.name} (${SUPPORT_LABELS[i.support]}) x${i.quantity} — ${formatPrice(i.price * i.quantity)}`
    );
    const msg = `Bonjour, je souhaite commander:\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(total)}`;
    window.open(buildWhatsAppLink(msg), "_blank");
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <p className="text-6xl mb-6">🛒</p>
        <h1 className="font-serif text-2xl font-semibold">Votre panier est vide</h1>
        <p className="mt-4 text-muted">Découvrez nos collections de tableaux.</p>
        <Link href="/boutique" className="btn-primary mt-8 inline-flex">
          Voir la boutique →
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <h1 className="font-serif text-3xl font-semibold mb-8">Mon panier</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="card p-4 flex gap-4">
            {item.image && (
              <div className="relative h-20 w-20 shrink-0 rounded-lg overflow-hidden">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{item.name}</p>
              <p className="text-xs text-muted">{SUPPORT_LABELS[item.support]}</p>
              {item.width && item.height && (
                <p className="text-xs text-muted">
                  {item.width} × {item.height} cm
                </p>
              )}
              <p className="text-accent font-semibold mt-1">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="btn-ghost p-1"
                  disabled={item.quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center text-sm">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="btn-ghost p-1"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="text-muted hover:text-red-400 p-1"
                aria-label="Supprimer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-6 mt-8">
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span className="text-accent">{formatPrice(total)}</span>
        </div>
        <p className="text-xs text-muted mt-2">Paiement à la livraison · Wave · Orange Money</p>
        <button
          type="button"
          onClick={handleCheckout}
          className="btn-primary w-full justify-center mt-6 py-4"
        >
          Commander sur WhatsApp
        </button>
        <button
          type="button"
          onClick={clearCart}
          className="btn-ghost w-full justify-center mt-3 text-sm"
        >
          Vider le panier
        </button>
      </div>
    </div>
  );
}
