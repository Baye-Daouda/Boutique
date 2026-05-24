"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

export default function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(92, Math.max(8, x)));
  };

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <SectionHeader
          badge="Transformation"
          title="La différence est immédiate"
          subtitle="Glissez pour voir l'impact d'un tableau sur votre mur."
          align="center"
        />

        <div
          ref={containerRef}
          className="before-after-container relative mx-auto max-w-4xl aspect-[16/10]"
          onMouseMove={(e) => handleMove(e.clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        >
          <Image
            src="https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=80"
            alt="Avant"
            fill
            className="object-cover"
            sizes="896px"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=80"
              alt="Après"
              fill
              className="object-cover"
              sizes="896px"
            />
          </div>
          <div className="before-after-handle" style={{ left: `${position}%` }} />
          <span className="absolute bottom-5 left-5 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold shadow">
            Avant
          </span>
          <span className="absolute bottom-5 right-5 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold shadow">
            Après
          </span>
        </div>

        <div className="text-center mt-10">
          <Link href="/boutique" className="btn-primary">
            Choisir mon tableau
          </Link>
        </div>
      </div>
    </section>
  );
}
