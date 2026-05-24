# Tableau Mural Sénégal — Boutique en ligne

Site e-commerce inspiré de [tableaumuralsenegal.com](https://tableaumuralsenegal.com/), construit avec **Next.js 16**, **TypeScript** et **Tailwind CSS**.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Accueil (hero, produits, galerie, témoignages…) |
| `/boutique` | Catalogue, collections, filtres |
| `/photo-personnalisee` | Commande photo personnalisée |
| `/galerie` | Œuvres peintes à la main |
| `/blog` | Articles déco |
| `/contact` | Devis & contact WhatsApp |
| `/panier` | Panier + commande WhatsApp |
| `/mon-compte` | Espace client (à venir) |

## Démarrage

```bash
cd /Users/bayedaouda/Desktop/Boutique
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Personnalisation

- **Produits & collections** : `src/lib/data.ts`
- **WhatsApp** : `src/lib/utils.ts` (`WHATSAPP_NUMBER`)
- **Styles** : `src/app/globals.css` (couleurs or / fond sombre)

## Déploiement

```bash
npm run build
# Puis déployer sur Vercel : vercel deploy
```

## Prochaines étapes

- Remplacer les images Unsplash par vos vraies photos
- Base de données (Supabase) pour produits et commandes
- Paiement Wave / Orange Money intégré
- Authentification « Mon compte »
