# Party RSVP App

Version `0.0.1`

Single-event family RSVP web app built with `Next.js`, `Prisma`, `Supabase Postgres`, and `Vercel` in mind. The guest side is Spanish-first and uses public invitation links by token. The admin side manages event settings and invited families.

## Current Scope

Implemented in `0.0.1`:

- Prisma schema connected to Supabase Postgres
- Prisma migrations committed in `prisma/migrations`
- seed script for event config, admin record, sample families, and sample invitations
- public invitation page backed by the database
- admin dashboard backed by the database
- admin event config editor backed by the database
- admin family list backed by the database
- create, edit, and delete invited families
- automatic invitation token generation for new families
- consistent shared pink/red palette across admin and public UI

Not implemented yet:

- real guest RSVP submit flow
- admin authentication with Supabase Auth
- reminder sending
- invitation sending workflow

## Tech Stack

- `Next.js` App Router
- `TypeScript`
- `Tailwind CSS`
- `Prisma`
- `Supabase Postgres`
- `Supabase Auth` planned for admin login
- `Zod`

## Data Model

Current Prisma models:

- `Admin`
- `Family`
- `Invitation`
- `Rsvp`
- `EventConfig`

Key business rules:

- one event only
- one invitation per family
- one token per family
- admin can configure max adults and max children per family
- RSVP statuses are `pending`, `confirmed`, `declined`
- `ignored` is derived in the app when `pending` passes the RSVP deadline

## Setup

Install dependencies:

```bash
npm install
```

Create local env files. Prisma reads `.env`, so copy your Supabase values there:

```bash
cp .env.local .env
```

Required variables:

```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR_ANON_KEY"
SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE_KEY"
```

## Database Commands

Generate Prisma client:

```bash
npx prisma generate
```

Run migrations:

```bash
npx prisma migrate dev --name init
```

Seed the database:

```bash
npm run db:seed
```

Open Prisma Studio:

```bash
npx prisma studio
```

## Run Locally

Start the app:

```bash
npm run dev
```

Useful routes:

- `http://localhost:3000/`
- `http://localhost:3000/invitation/sample-token-1`
- `http://localhost:3000/admin`
- `http://localhost:3000/admin/families`
- `http://localhost:3000/admin/event-config`

## Admin Features In `0.0.1`

### Event Config

The admin event page reads and updates:

- event name
- subtitle
- event date/time
- RSVP deadline
- location name
- location address
- Google Maps URL
- hero image URL
- primary color
- secondary color
- accent color
- CTA button text

### Families

The admin family section supports:

- list families
- create family
- edit family
- delete family
- view invitation token
- view invitation URL
- view current RSVP status

## Public Invitation

The principal invitation page currently reads from the database:

- event name
- subtitle
- event date/time
- location
- Google Maps link
- main invitation image
- CTA button label
- palette colors

Invitation links are public for now and are identified by token:

- `/invitation/[token]`


## Next Steps

1. Wire the guest RSVP form to save real `Rsvp` records.
2. Add Supabase Auth for admin-only access.
3. Replace remaining mock-only public RSVP success/decline flows with real persistence.
4. Add invitation send/share workflow.
