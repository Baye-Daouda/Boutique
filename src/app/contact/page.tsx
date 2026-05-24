"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/utils";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Bonjour, je suis ${name}.\nTél: +221 ${phone}\n\n${message}`;
    window.open(buildWhatsAppLink(text), "_blank");
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-semibold">Contact</h1>
        <p className="mt-4 text-muted">
          Demandez un devis ou un conseil déco personnalisé — réponse rapide sur WhatsApp.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <a href="tel:+221772624996" className="card card-hover flex items-center gap-4 p-6 block">
            <Phone className="h-6 w-6 text-accent" />
            <div>
              <p className="font-medium">Téléphone</p>
              <p className="text-muted text-sm">+221 77 262 49 96</p>
            </div>
          </a>
          <a
            href="mailto:tableaumuralsenegal@gmail.com"
            className="card card-hover flex items-center gap-4 p-6 block"
          >
            <Mail className="h-6 w-6 text-accent" />
            <div>
              <p className="font-medium">Email</p>
              <p className="text-muted text-sm">tableaumuralsenegal@gmail.com</p>
            </div>
          </a>
          <div className="card flex items-center gap-4 p-6">
            <MapPin className="h-6 w-6 text-accent" />
            <div>
              <p className="font-medium">Livraison</p>
              <p className="text-muted text-sm">Partout au Sénégal · 24–48h</p>
            </div>
          </div>
          <a
            href={buildWhatsAppLink("Bonjour, je souhaite un conseil déco.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full justify-center"
          >
            Commander sur WhatsApp
          </a>
        </div>

        <form onSubmit={handleSubmit} className="card p-8 space-y-6">
          <h2 className="font-serif text-xl font-semibold">Demander un devis</h2>
          <div>
            <label className="text-sm font-medium">Nom</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field mt-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Téléphone (+221)</label>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field mt-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Message</label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="input-field mt-2 resize-none"
              placeholder="Décrivez votre projet, pièce, dimensions souhaitées…"
            />
          </div>
          <button type="submit" className="btn-primary w-full justify-center">
            Envoyer via WhatsApp
          </button>
          {sent && (
            <p className="text-sm text-success text-center">Redirection vers WhatsApp…</p>
          )}
        </form>
      </div>
    </div>
  );
}
