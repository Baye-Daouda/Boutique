import type { SupportType } from "./types";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("fr-SN", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(amount) + " Fr CFA";
}

export function formatPriceShort(amount: number): string {
  return new Intl.NumberFormat("fr-SN", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(amount) + " Fr";
}

export const SUPPORT_LABELS: Record<SupportType, string> = {
  "sous-verre": "Sous verre",
  canva: "Canva",
  forex: "Forex / PVC",
  "peint-main": "Peint à la main",
};

export const SUPPORT_PRICES: Record<SupportType, number> = {
  "sous-verre": 18000,
  canva: 15000,
  forex: 5000,
  "peint-main": 600000,
};

export function calculateCustomPrice(
  width: number,
  height: number,
  support: SupportType
): number {
  const area = width * height;
  const baseRate =
    support === "sous-verre" ? 15 : support === "canva" ? 12 : 4;
  const minPrice = SUPPORT_PRICES[support];
  return Math.max(minPrice, Math.round(area * baseRate / 100) * 100);
}

export const WHATSAPP_NUMBER = "221772624996";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
