"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/boutique", label: "Collections" },
  { href: "/photo-personnalisee", label: "Votre photo" },
  { href: "/galerie", label: "Galerie" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || !isHome ? "glass-nav shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 lg:px-10 lg:py-5">
        <Link
          href="/"
          className="font-serif text-2xl font-semibold tracking-tight text-foreground lg:text-[1.65rem]"
        >
          Tableau Mural
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`btn-ghost ${pathname === "/" ? "text-foreground font-medium" : ""}`}
          >
            Accueil
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`btn-ghost ${pathname === link.href ? "text-foreground font-medium" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn-secondary hidden text-xs md:inline-flex">
            Devis gratuit
          </Link>
          <Link href="/panier" className="relative flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-white transition-transform hover:scale-105">
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-card px-5 py-6 lg:hidden animate-fade-in">
          <div className="flex flex-col gap-1">
            <Link href="/" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3.5 text-[15px] font-medium">
              Accueil
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3.5 text-[15px] ${pathname === link.href ? "bg-accent-soft text-accent font-medium" : "text-muted"}`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/panier" onClick={() => setOpen(false)} className="btn-primary mt-4 justify-center">
              Panier {count > 0 && `(${count})`}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
