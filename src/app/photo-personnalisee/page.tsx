"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Upload, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  buildWhatsAppLink,
  calculateCustomPrice,
  formatPrice,
} from "@/lib/utils";
import type { SupportType } from "@/lib/types";

export default function PhotoPersonnaliseePage() {
  const { addItem } = useCart();
  const fileRef = useRef<HTMLInputElement>(null);
  const [width, setWidth] = useState(40);
  const [height, setHeight] = useState(60);
  const [support, setSupport] = useState<SupportType>("sous-verre");
  const [quantity, setQuantity] = useState(1);
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const price = useMemo(
    () => calculateCustomPrice(width, height, support),
    [width, height, support]
  );

  const total = price * quantity;

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleOrder = () => {
    if (!phone.trim()) {
      alert("Veuillez entrer votre numéro de téléphone.");
      return;
    }
    addItem({
      name: `Tableau personnalisé ${width}×${height} cm`,
      support,
      price: total,
      quantity: 1,
      customPhoto: true,
      width,
      height,
    });
    const msg = `Bonjour, je souhaite commander un tableau personnalisé.\nDimensions: ${width}×${height} cm\nSupport: ${support}\nQuantité: ${quantity}\nPrix: ${formatPrice(total)}\nTéléphone: +221 ${phone}\n${description ? `Description: ${description}` : ""}`;
    window.open(buildWhatsAppLink(msg), "_blank");
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-semibold">Votre photo en tableau</h1>
        <p className="mt-4 text-muted">
          Dimensions libres · Min 30 × 40 cm · Prix calculé automatiquement
        </p>
      </div>

      <div className="card p-6 sm:p-8 space-y-8">
        <div>
          <h2 className="font-medium mb-4">Vos dimensions (en cm)</h2>
          <p className="text-xs text-muted mb-4">Format min : 30 × 40 cm</p>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="text-xs text-muted">Largeur (min 30)</label>
              <input
                type="number"
                min={30}
                max={200}
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                className="input-field mt-1"
              />
            </div>
            <span className="text-muted mt-6">×</span>
            <div className="flex-1">
              <label className="text-xs text-muted">Hauteur (min 40)</label>
              <input
                type="number"
                min={40}
                max={300}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="input-field mt-1"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-medium mb-4">Type de cadre</h2>
          <div className="flex flex-wrap gap-2">
            {(["sous-verre", "canva", "forex"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSupport(s)}
                className={`rounded-full px-4 py-2 text-sm capitalize ${
                  support === s ? "bg-accent text-stone-900" : "bg-card border border-border"
                }`}
              >
                {s === "forex" ? "PVC" : s === "sous-verre" ? "Sous verre" : "Canva"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-medium mb-4">Quantité</h2>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="btn-ghost rounded-full"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="btn-ghost rounded-full"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-accent/10 p-6 text-center">
          <p className="text-sm text-muted">Prix total estimé</p>
          <p className="text-3xl font-bold text-accent mt-1">{formatPrice(total)}</p>
        </div>

        <div>
          <h2 className="font-medium mb-4">Vos photos</h2>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/heic"
            className="hidden"
            onChange={handleFile}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-full rounded-xl border-2 border-dashed border-border p-12 text-center hover:border-accent/50 transition-colors"
          >
            {preview ? (
              <div className="relative mx-auto h-48 w-full max-w-xs">
                <Image src={preview} alt="Aperçu" fill className="object-contain rounded-lg" />
              </div>
            ) : (
              <>
                <Upload className="h-10 w-10 text-muted mx-auto mb-3" />
                <p className="font-medium">Appuyez pour charger vos photos</p>
                <p className="text-xs text-muted mt-1">JPG, PNG, HEIC acceptés</p>
              </>
            )}
          </button>
        </div>

        <div>
          <label className="font-medium">Votre numéro de téléphone</label>
          <div className="flex mt-2 gap-2">
            <span className="input-field w-auto flex items-center shrink-0">🇸🇳 +221</span>
            <input
              type="tel"
              placeholder="77 000 00 00"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field flex-1"
            />
          </div>
        </div>

        <div>
          <label className="font-medium">Description (optionnel)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="input-field mt-2 resize-none"
            placeholder="Précisions sur votre commande…"
          />
        </div>

        <button type="button" onClick={handleOrder} className="btn-primary w-full justify-center text-base py-4">
          Passer ma commande
        </button>

        <p className="text-center text-sm text-muted">
          💛 Wave · 🟠 Orange Money
        </p>

        {submitted && (
          <p className="text-center text-success text-sm">
            Commande envoyée ! Consultez WhatsApp pour finaliser.
          </p>
        )}
      </div>
    </div>
  );
}
