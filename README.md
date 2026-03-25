## FRG Guide — V1

FRG Guide est un guide urbain mobile-first pour étudiants et jeunes actifs à
Paris. Le FRG Pass est un abonnement qui donnera bientôt –20% chez tous les
partenaires.

### Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Supabase (Auth + DB)
- Stripe Checkout (abonnement)

### Installation

```bash
npm install
```

### Variables d'environnement

Crée un fichier `.env.local` à partir de `.env.example` :

```bash
cp .env.example .env.local
```

Variables nécessaires :

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_ID`
- `STRIPE_WEBHOOK_SECRET` (optionnel si tu actives le webhook)
- `NEXT_PUBLIC_SITE_URL` (ex: `http://localhost:3000`)

### Supabase (schema + seed)

1. Exécute `supabase/schema.sql` dans l'éditeur SQL Supabase.
2. Optionnel : exécute `supabase/seed.sql` dans l'éditeur SQL.

Ou via script (utilise la service role key) :

```bash
npm run seed
```

Pour activer l'admin, mets `is_admin = true` dans la table `profiles`
pour l'utilisateur concerné.

### Stripe

1. Crée un produit + prix mensuel pour FRG Pass dans Stripe.
2. Copie le `STRIPE_PRICE_ID` dans `.env.local`.
3. (Optionnel) Configure un webhook Stripe pointant vers
   `https://<ton-domaine>/api/stripe/webhook`.

### Lancer le projet

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

### Structure des pages principales

- `/` — Landing
- `/discover` — Guide
- `/places/[slug]` — Détails d'une adresse
- `/pass` — FRG Pass
- `/login` / `/signup` — Auth
- `/profile` — Profil
- `/admin` — CRUD des adresses
 
Le code principal vit dans `src/app`.
trigger clean deploy
