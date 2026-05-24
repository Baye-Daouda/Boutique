import type { Collection, HandPainted, Product, Testimonial } from "./types";

export const collections: Collection[] = [
  {
    slug: "gainde-timis",
    name: "Gainde Timis",
    description: "Icônes du Sénégal · Sous verre",
    emoji: "⭐",
    tag: "Exclusif",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
  },
  {
    slug: "islamique",
    name: "Islamique",
    description: "Calligraphie islamique · Premium",
    emoji: "🤲",
    tag: "Spirituel",
    image: "https://images.unsplash.com/photo-1564769625905-50e93615fcd3?w=600&q=80",
  },
  {
    slug: "savane-africaine",
    name: "Savane Africaine",
    description: "Lion · Girafe · Éléphant",
    emoji: "🦁",
    tag: "Nouveau",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80",
  },
  {
    slug: "skyline",
    name: "Skyline",
    description: "Dakar · New York · Dubai · Paris",
    emoji: "🌆",
    tag: "Tendance",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&q=80",
  },
  {
    slug: "coucher-soleil",
    name: "Coucher de Soleil",
    description: "Toile sur châssis · Canva",
    emoji: "🌅",
    tag: "Populaire",
    image: "https://images.unsplash.com/photo-1495616811223-4d98dd6a9c04?w=600&q=80",
  },
  {
    slug: "tropical",
    name: "Tropical",
    description: "Nature · Végétation",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&q=80",
  },
  {
    slug: "safari-elegance",
    name: "Safari Élégance",
    description: "Savane & faune",
    emoji: "🦒",
    image: "https://images.unsplash.com/photo-1546182990-d4af86ef1399?w=600&q=80",
  },
  {
    slug: "blue-sky",
    name: "Blue Sky",
    description: "Ciel & lumière",
    emoji: "🌤️",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
];

export const heroProducts: Product[] = [
  {
    id: 1,
    name: "Renaissance Africaine",
    collection: "gainde-timis",
    support: "sous-verre",
    badge: "Exclusif",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80",
  },
  {
    id: 2,
    name: "Baobab Sacré",
    collection: "gainde-timis",
    support: "canva",
    badge: "Populaire",
    priceFrom: 15000,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
  {
    id: 3,
    name: "Lion d'Afrique",
    collection: "savane-africaine",
    support: "sous-verre",
    badge: "Nouveau",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1546182990-d4af86ef1399?w=800&q=80",
  },
  {
    id: 4,
    name: "Île de Gorée",
    collection: "gainde-timis",
    support: "sous-verre",
    badge: "Bestseller",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
  },
  {
    id: 5,
    name: "Éléphants au Coucher",
    collection: "savane-africaine",
    support: "sous-verre",
    badge: "Tendance",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
  },
  {
    id: 6,
    name: "Grande Mosquée de Touba",
    collection: "islamique",
    support: "sous-verre",
    badge: "Exclusif",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1564769625905-50e93615fcd3?w=800&q=80",
  },
  {
    id: 7,
    name: "Pirogue Sénégal",
    collection: "gainde-timis",
    support: "sous-verre",
    badge: "Culturel",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=80",
  },
  {
    id: 8,
    name: "Monument du Millénaire",
    collection: "gainde-timis",
    support: "sous-verre",
    badge: "Populaire",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
  },
  {
    id: 9,
    name: "Girafe Africaine",
    collection: "savane-africaine",
    support: "sous-verre",
    badge: "Nouveau",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1547721064-da079978f686?w=800&q=80",
  },
  {
    id: 10,
    name: "Mosquée de Touba",
    collection: "islamique",
    support: "sous-verre",
    badge: "Spirituel",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1580418827493-f2b062c0a1b0?w=800&q=80",
  },
  {
    id: 11,
    name: "Gorée — Liberté",
    collection: "gainde-timis",
    support: "sous-verre",
    badge: "Exclusif",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
  },
  {
    id: 12,
    name: "Skyline Dakar",
    collection: "skyline",
    support: "sous-verre",
    badge: "Premium",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
  },
  {
    id: 13,
    name: "Coucher de Soleil",
    collection: "coucher-soleil",
    support: "canva",
    badge: "Tendance",
    priceFrom: 15000,
    image: "https://images.unsplash.com/photo-1495616811223-4d98dd6a9c04?w=800&q=80",
  },
  {
    id: 14,
    name: "Car Rapide",
    collection: "gainde-timis",
    support: "sous-verre",
    badge: "Culturel",
    priceFrom: 18000,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80",
  },
];

export const catalogProducts: Product[] = [
  ...heroProducts,
  {
    id: 71,
    name: "Lac Rose — Pirogue",
    collection: "blue-sky",
    support: "sous-verre",
    badge: "Populaire",
    priceFrom: 18000,
    description:
      "Le Lac Retba dans toute sa splendeur rose — une pirogue solitaire flotte sur les eaux emblématiques du Sénégal sous un ciel bleu pur.",
    formats: ["30×40", "40×60", "60×80", "80×120"],
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=80",
  },
  {
    id: 72,
    name: "Lac Rose — Barque",
    collection: "blue-sky",
    support: "sous-verre",
    badge: "Populaire",
    priceFrom: 18000,
    description:
      "Une barque colorée aux couleurs du Sénégal glisse sur les eaux roses du Lac Retba.",
    formats: ["30×40", "40×60", "60×80", "80×120"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
];

export const handPaintedWorks: HandPainted[] = [
  {
    id: 101,
    title: "Rythmes d'Afrique",
    artist: "B. Thiombane",
    medium: "Acrylique sur toile",
    dimensions: "110 × 90 cm",
    price: 600000,
    description:
      "Une composition vibrante mêlant violon et djembés sur fond doré — l'âme musicale du Sénégal capturée au pinceau.",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80",
  },
  {
    id: 102,
    title: "Le Maître du Rythme",
    artist: "Linoussar",
    medium: "Acrylique sur toile",
    dimensions: "110 × 110 cm",
    price: 400000,
    description:
      "Une figure puissante au djembé, portée par des couleurs profondes et texturées — l'expression brute du rythme sénégalais.",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&q=80",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Aminata D.",
    rating: 5,
    text: "Tableau magnifique, livré en 24h à Dakar. Qualité impressionnante !",
    date: "2025-03-12",
  },
  {
    id: 2,
    name: "Moussa S.",
    rating: 5,
    text: "J'ai commandé une photo personnalisée pour mon mariage. Résultat parfait.",
    date: "2025-02-28",
  },
  {
    id: 3,
    name: "Fatou B.",
    rating: 5,
    text: "Service client au top via WhatsApp. Je recommande vivement.",
    date: "2025-01-15",
  },
];

export const supports = [
  {
    id: "sous-verre" as const,
    name: "Sous verre",
    badge: "👑 VIP",
    description: "Cadre élégant · Vitre protectrice · Premium",
    priceFrom: 18000,
  },
  {
    id: "canva" as const,
    name: "Canva",
    badge: "⭐ Populaire",
    description: "Toile sur châssis · Effet 3D · Moderne",
    priceFrom: 15000,
  },
  {
    id: "forex" as const,
    name: "Forex / PVC",
    badge: "💚 Économique",
    description: "Léger · Résistant · Livraison rapide",
    priceFrom: 5000,
  },
  {
    id: "peint-main" as const,
    name: "Peint à la main",
    badge: "✦ Exclusif",
    description: "Œuvre originale · Unique · Signé",
    priceFrom: 600000,
  },
];

export const blogPosts = [
  {
    slug: "decorer-salon-tableau",
    title: "Comment choisir un tableau pour votre salon",
    excerpt: "Conseils déco pour sublimer votre espace de vie avec l'art mural.",
    date: "2025-04-01",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80",
  },
  {
    slug: "supports-comparaison",
    title: "Sous verre vs Canva vs Forex : lequel choisir ?",
    excerpt: "Guide complet des supports pour votre tableau mural.",
    date: "2025-03-15",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
  },
  {
    slug: "art-senegalais-interieur",
    title: "L'art sénégalais dans votre intérieur",
    excerpt: "Inspirations et tendances déco avec l'art local.",
    date: "2025-02-20",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80",
  },
];

export function getCollectionName(slug: string): string {
  return collections.find((c) => c.slug === slug)?.name ?? slug;
}
