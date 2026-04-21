# Party RSVP App Implementation Blueprint

Version `0.0.1`

## Overview

This document now reflects the implemented baseline, not only the original proposal. The project is a single-event family RSVP application with a Spanish-first guest experience and an English technical structure. It uses `Next.js` App Router, `Prisma`, and `Supabase Postgres`, and is intended to be deployed on `Vercel`.

The current build already supports real database-backed admin editing for event configuration and invited families. Invitation links remain public by token. Admin authentication is planned but not wired yet.

## Implemented In 0.0.1

- Next.js project scaffold with App Router and TypeScript
- Prisma schema and migrations
- Supabase Postgres database connectivity through Prisma
- seed script with one event config, one admin record, sample families, sample invitations, and a sample pending RSVP
- public invitation page that reads real `EventConfig` and `Invitation` data from the database
- admin dashboard that reads real family and RSVP aggregates from the database
- admin family CRUD:
  - list
  - create
  - edit
  - delete
- automatic invitation token generation when a family is created
- admin event config editor backed by Prisma
- derived RSVP status logic for `ignored`
- consistent shared palette across the app, with a distinct decorative title font on the principal invitation page

## Not Implemented Yet

- guest RSVP writes to the database
- guest decline writes to the database
- RSVP deadline enforcement on submit actions
- Supabase Auth login flow for admins
- authorization checks against the `Admin` table
- invitation sending workflow
- reminder workflow

## Core Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma
- Supabase Postgres
- Supabase Auth planned for admin login
- Zod
- Vercel

## Current Domain Model

### Admin

- `id`
- `email`
- `createdAt`
- `updatedAt`

### Family

- `id`
- `familyName`
- `contactName`
- `phone`
- `email`
- `notes`
- `maxAdults`
- `maxChildren`
- `createdAt`
- `updatedAt`

### Invitation

- `id`
- `familyId`
- `token`
- `status`
- `sentAt`
- `viewedAt`
- `createdAt`
- `updatedAt`

### Rsvp

- `id`
- `familyId`
- `status`
- `adultsCount`
- `childrenCount`
- `message`
- `respondedAt`
- `createdAt`
- `updatedAt`

### EventConfig

- `id`
- `slug`
- `eventName`
- `subtitle`
- `eventDate`
- `rsvpDeadlineAt`
- `locationName`
- `locationAddress`
- `mapsUrl`
- `heroImageUrl`
- `primaryColor`
- `secondaryColor`
- `accentColor`
- `ctaLabel`
- `createdAt`
- `updatedAt`

## Removed From Scope

The earlier planning version included configurable characters and a larger content-system shape. That is no longer part of the app.

Removed from the active design:

- `Character` table
- character admin editor
- character-driven invitation rendering
- extra content fields that were not necessary for a simple admin workflow

## Current Route Map

### Public

- `/`
- `/invitation/[token]`
- `/invitation/[token]/rsvp`
- `/invitation/[token]/decline`
- `/invitation/[token]/success`

### Admin

- `/admin/login`
- `/admin`
- `/admin/families`
- `/admin/families/new`
- `/admin/families/[id]`
- `/admin/event-config`

## Current Guest Flow

### `/invitation/[token]`

Implemented:

- validates token against the database
- loads the event config from the database
- loads the invitation and family from the database
- marks the invitation as viewed
- renders the principal invitation page with:
  - event title
  - subtitle
  - event date
  - event time
  - location
  - Google Maps link
  - principal image
  - configured CTA label
  - configured palette

Current limitation:

- the confirm and decline routes still lead to scaffolded forms/screens, not yet to persisted RSVP actions

### `/invitation/[token]/rsvp`

Current state:

- UI scaffold only
- not yet writing `Rsvp` records

### `/invitation/[token]/decline`

Current state:

- UI scaffold only
- not yet writing `Rsvp` records

## Current Admin Flow

### `/admin`

Implemented:

- real database-backed dashboard stats
- total families
- confirmed
- pending
- ignored
- declined
- adults confirmed
- children confirmed

### `/admin/families`

Implemented:

- reads real family data from Prisma
- shows invitation status
- shows RSVP status
- shows confirmed counts
- links to edit page

### `/admin/families/new`

Implemented:

- creates a family
- creates an invitation token automatically
- creates a default pending RSVP record

### `/admin/families/[id]`

Implemented:

- edit family info
- edit max adults and max children
- edit notes/contact info
- delete family
- display token and invitation URL
- display current RSVP status

### `/admin/event-config`

Implemented:

- reads real event config from Prisma
- updates real event config in Prisma
- edits title, subtitle, dates, location, maps URL, main image, colors, and CTA label

## Status Rules

Stored RSVP statuses:

- `pending`
- `confirmed`
- `declined`

Derived application-only status:

- `ignored`

Rule:

- if RSVP is `pending` and the current time is on or after `rsvpDeadlineAt`, treat it as `ignored`

Invitation statuses:

- `created`
- `sent`
- `viewed`

## Theme System

The app now uses a simplified shared palette model.

Database-driven palette fields:

- `primaryColor`
- `secondaryColor`
- `accentColor`

These colors are used across:

- principal invitation page
- admin UI buttons
- admin surfaces
- shared text accents

Special rule:

- the handwritten/decorative font treatment is used only for the principal invitation title

## Server-Side Implementation

Current important modules:

- `src/lib/prisma.ts`
- `src/lib/status.ts`
- `src/lib/rsvp.ts`
- `src/lib/formatters.ts`
- `src/lib/admin-formatters.ts`
- `src/lib/tokens.ts`
- `src/lib/validation/event-config.ts`
- `src/lib/validation/family.ts`
- `src/lib/validation/rsvp.ts`
- `src/app/(admin)/admin/actions.ts`

Admin writes currently use server actions.

Implemented actions:

- create family
- update family
- delete family
- update event config

## Testing Priorities For 0.0.1

- valid token loads the correct invitation
- invalid token fails safely
- opening an invitation marks it as viewed
- event config edits change the public invitation page
- creating a family generates an invitation token
- editing a family persists changes
- deleting a family removes it from the admin list
- dashboard stats reflect real DB data

## Current Setup Workflow

1. Install dependencies

```bash
npm install
```

2. Ensure Prisma reads environment variables from `.env`

Required:

- `DATABASE_URL`
- `DIRECT_URL`

3. Generate Prisma client

```bash
npx prisma generate
```

4. Run migrations

```bash
npx prisma migrate dev --name init
```

or, after subsequent schema changes:

```bash
npx prisma migrate dev --name your-change-name
```

5. Seed the database

```bash
npm run db:seed
```

6. Start the app

```bash
npm run dev
```

## Recommended Next Steps After 0.0.1

1. Wire real RSVP submit and decline actions.
2. Add RSVP deadline enforcement in guest submit flows.
3. Add admin authentication with Supabase Auth.
4. Restrict admin routes to authenticated admins from the `Admin` table.
5. Replace the remaining scaffolded guest response pages with real persisted flows.
