# 1A Opportunities — Kern-MVP

Marktplatz, der Schüler:innen, Unternehmen und lokale Partner rund um Abiturjahrgänge verbindet.
Dieses Repo ist das Kern-MVP (Master-Prompt Abschnitt 51, Punkte 1–19): Landingpage, Auth,
Schüler-Dashboard, Opportunity-Feed & Bewerbungsflow, Admin-Dashboard, Abikasse, Deals,
Notifications, Rollen, DB, Security-Grundlagen, Responsive Design.

**Bewusst noch nicht enthalten** (spätere Ausbaustufe): Stripe/Stripe-Connect-Zahlungsabwicklung,
Unternehmens-Self-Service-Dashboard, KI-Matching, Gamification/Referral-System.

## Setup

Läuft gegen eine echte Postgres-Datenbank (Supabase empfohlen, siehe unten).

```bash
npm install
cp .env.example .env      # DATABASE_URL auf deine Supabase-Connection-String setzen
npm run db:seed           # erstellt Tabellen (drizzle-kit push) + Demo-Daten
npm run dev
```

### Supabase-Datenbank einrichten

1. Auf [supabase.com](https://supabase.com) ein (kostenloses) Projekt anlegen.
2. Project Settings -> Database -> Connection string -> Modus "Transaction" (Port 6543,
   Serverless-tauglich) kopieren und als `DATABASE_URL` in `.env` eintragen.

Öffne [http://localhost:3000](http://localhost:3000).

## Demo-Zugänge

| Rolle    | E-Mail                  | Passwort   |
|----------|-------------------------|------------|
| Schüler  | demo.student@1a.dev     | demo1234   |
| Admin    | demo.admin@1a.dev       | demo1234   |

## Tech-Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Auth.js v5 (Credentials) ·
Drizzle ORM + Postgres (Supabase, via `postgres`-js-Treiber) · Server Actions für sämtliche
Mutationen · Deploy auf Vercel.

## Zentrale Business-Regel: Preistrennung

Jede Opportunity hat drei getrennte Beträge: `internalClientPrice` (Kunde zahlt an 1A),
`internalMargin` (1A behält) und `studentPayout` (Schüler erhalten). Die internen Felder
(`internalClientPrice`, `internalStudentCost`, `internalMargin`) werden in
`src/lib/actions/opportunities.ts` an jeder schüler-seitigen Stelle explizit herausgefiltert
und existieren nur in den Admin-only-Funktionen in `src/lib/actions/admin.ts`
(gated via `requireRole("admin")`). Unternehmen sehen nie Daten anderer Unternehmen oder interne
Margen.

## Projektstruktur (Auszug)

- `src/lib/db/schema.ts` – Drizzle-Schema, alle Tabellen + Relationen
- `src/lib/db/seed.ts` – Demo-Daten
- `src/auth.ts` / `src/auth.config.ts` – Auth.js-Setup (Config in zwei Dateien gesplittet,
  damit die Edge-Middleware kein natives DB-Modul laden muss)
- `src/lib/actions/*.ts` – Server Actions je Domäne (Registrierung, Opportunities, Bewerbungen,
  Abikasse/Fundraising, Deals, Notifications, Admin)
- `src/app/(auth)` – Login/Registrierung (6-Schritte-Wizard)
- `src/app/dashboard` – Schüler-Bereich (mobile Bottom-Nav)
- `src/app/admin` – Admin-Bereich
- `src/app/company` – Platzhalter für spätere Unternehmens-Self-Service-Ansicht

## Deploy auf Vercel

1. Repo zu Vercel importieren (oder `vercel` CLI).
2. Environment Variables setzen: `DATABASE_URL` (Supabase Connection String, Port 6543,
   Modus "Transaction"), `AUTH_SECRET` (`openssl rand -base64 32`), `AUTH_TRUST_HOST=true`.
3. Vor dem ersten Deploy einmal lokal `npm run db:seed` gegen die Supabase-DB laufen lassen,
   damit Tabellen + Demo-Daten existieren (falls noch nicht geschehen).
4. Stripe/Stripe-Connect-Keys ergänzen, sobald automatisierte Auszahlungen gebraucht werden
   (aktuell: Admin löst Auszahlungen manuell in `/admin/payouts` aus).
