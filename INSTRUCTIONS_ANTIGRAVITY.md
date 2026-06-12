# Instructions pour Antigravity - FAYAMA.AI Site

## Statut actuel ✅

### Complété
1. **Logo FAYAMA intégré** (`public/logo.png`)
   - Visible dans la navbar en haut à gauche
   - Utilisé dans l'intro overlay (animation 6s au chargement)

2. **Intro overlay animée** (`src/components/ui/intro-overlay.tsx`)
   - Animation 6 secondes au premier chargement (stockée en sessionStorage)
   - 3 scènes : logo, texte + "Grow Smarter with AI", closing "Intelligence for a Food-Secure Africa"
   - Couleurs FAYAMA (vert #1b5e20, or #f9a825)

3. **Site Next.js production-ready**
   - Build réussi
   - Serveur lancé sur port 3000
   - Tous les composants fonctionnels

## Problème actuel ⚠️

**Carte Afrique** (`src/components/africa-map.tsx`)
- Besoin de remplacer la version actuelle
- Les options explorées :
  - ❌ SVG custom → trop basique, non professionnel
  - ❌ react-map-gl → nécessite clé Mapbox
  - ❌ Leaflet → problèmes SSR (DOM au build)

## Prochaines étapes 👉

### Option A : Carte interactive Leaflet (recommandé)
1. Installer dépendances client-side uniquement :
   ```bash
   npm install leaflet react-leaflet
   npm install --save-dev @types/leaflet
   ```

2. Wrapper AfricaMap dans dynamic SSR=false :
   ```tsx
   const AfricaMapDynamic = dynamic(() => import('./africa-map'), { ssr: false })
   ```

3. Implémenter dans `ecosystem-hub.tsx` :
   ```tsx
   {mapMode === "africa" ? (
     <AfricaMapDynamic currentLang={lang} />
   ) : (
     <SenegalMap currentLang={lang} />
   )}
   ```

### Option B : Grille de cartes pays (plus rapide)
1. Remplacer le composant par une grille de cartes cliquables
2. Chaque carte = un pays avec :
   - Nom + statut (couleur codée)
   - Description expandable au click
   - Légende des statuts

## Build & Serveur

```bash
# Build
cd "C:\Users\USER\Documents\Formation data science\SITE WEB\fayama-ai"
npm run build

# Serveur production (port 3000)
npm run start

# Accès
http://localhost:3000
```

## Fichiers clés

- `src/app/page.tsx` - Page principale (importe IntroOverlay)
- `src/components/ui/intro-overlay.tsx` - Animations intro
- `src/components/sections/navbar.tsx` - Navbar avec logo
- `src/components/sections/ecosystem-hub.tsx` - Carte Afrique à améliorer
- `src/components/africa-map.tsx` - **À implémenter**
- `public/logo.png` - Logo FAYAMA (1024×1024)

## Design FAYAMA

```
Couleurs primaires :
- Vert foncé (HQ) : #1b5e20
- Vert actif (Déploiement) : #43a047
- Vert clair (Pilote) : #81c784
- Or (Planifié) : #f9a825
- Fond : #0c130e (dark) / #ffffff (light)

Typographie :
- Heading : Poppins Bold
- Body : Poppins Regular
- Mono : IBM Plex Mono
```

## Commit précédent
- Logo intégré navbar + intro overlay
- Intro animée 6s (logo → texte → closing)
- Build Next.js production OK
- Prêt pour implémenter carte interactive Afrique

---

**Résumé :** Le site est fonctionnel. Il reste à choisir entre Leaflet (interactif) ou grille de cartes (simple) et l'implémenter dans `africa-map.tsx`.
