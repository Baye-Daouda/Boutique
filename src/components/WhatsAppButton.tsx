"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/utils";

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppLink("Bonjour, je souhaite commander un tableau.")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-xl shadow-[#25D366]/25 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={1.75} />
    </a>
  );
}
