# TLINK NETWORK OPERATEUR

Site vitrine et portail d'accompagnement de **TLINK Network Operateur**, opérateur télécom spécialisé dans les solutions professionnelles B2B.

**Site officiel** : https://tlinkoperateur.com

## Présentation

Le site présente les offres et services de TLINK pour les entreprises :

- Téléphonie VoIP/SIP et téléphonie hébergée
- Téléphonie unifiée et centres d'appel
- Accès Internet xDSL et fibre
- VPN et solutions réseaux
- Équipements professionnels, PBX et solutions de sécurité
- Solutions mobiles, Wi-Fi, supervision et études de formation
- Support, création et suivi de tickets
- Interface d'administration pour la gestion des demandes

## Technologies

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- shadcn/ui et Radix UI
- TanStack Query
- Supabase
- Vitest et Testing Library
- jsPDF
- react-helmet-async

## Prérequis

- Node.js 18 ou supérieur
- npm
- Un projet Supabase configuré

## Installation

```sh
npm install
```

## Configuration

Créer un fichier `.env.local` à la racine du projet et renseigner les variables suivantes :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-cle-anonyme-supabase
```

Les clés utilisées côté navigateur doivent être publiées ou anonymes. Ne placez jamais de clé secrète Supabase dans ce fichier.

## Développement

```sh
npm run dev
```

Vite démarre ensuite l'application sur l'adresse locale indiquée dans le terminal.

## Commandes disponibles

```sh
npm run dev          # Lance le serveur de développement
npm run build        # Produit le build de production
npm run preview      # Prévisualise le build de production
npm run lint         # Analyse le code avec ESLint
npm run test         # Lance les tests en mode interactif
npm run test:run     # Lance tous les tests une fois
npm run test:report  # Génère public/test-results.json
```

## Structure principale

```text
src/
  components/    Composants, navigation et sections réutilisables
  pages/         Pages et routes de l'application
  assets/        Images et ressources du site
  lib/           Utilitaires, services email et Supabase
  app/           Styles globaux applicatifs
  tests/         Tests unitaires et d'intégration
supabase/
  functions/     Fonctions serveur Supabase
public/          Fichiers publics, sitemap et redirections
```

## Déploiement

Construire l'application avant le déploiement :

```sh
npm run build
```

Le dossier `dist` généré peut être déployé sur un hébergement compatible avec les applications React en SPA. Les règles de redirection configurées dans `public/_redirects` doivent être prises en charge par l'hébergeur afin que les routes React soient accessibles directement.

## Domaine

Le domaine public du projet est : https://tlinkoperateur.com
