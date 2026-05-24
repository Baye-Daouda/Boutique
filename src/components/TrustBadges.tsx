import { CreditCard, ShieldCheck, Truck } from "lucide-react";

const items = [
  {
    icon: CreditCard,
    title: "Paiement à la livraison",
    desc: "Vous payez quand vous recevez",
  },
  {
    icon: ShieldCheck,
    title: "Qualité garantie",
    desc: "Impression HD sur toile premium",
  },
  {
    icon: Truck,
    title: "Livraison 24–48h",
    desc: "Partout au Sénégal",
  },
];

export default function TrustBadges() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-[1400px] px-5 py-10 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-3">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-4 sm:flex-col sm:text-center lg:flex-row lg:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <p className="font-medium text-foreground">{title}</p>
                <p className="mt-0.5 text-sm text-muted">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
