# Party RSVP App Implementation Blueprint

## Overview

We will build a single-event RSVP application with a Spanish-first guest experience and an English technical structure. The app will run on Next.js App Router, deploy to Vercel, use Supabase for Postgres/Auth/Storage, and use Prisma as the ORM. Public guests interact through invitation tokens, while admin users sign in and manage families, RSVPs, and event configuration.

## Core Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Postgres
- Supabase Auth
- Prisma
- Zod
- Vercel

## Domain Model

Main entities:

- Admin
- Family
- Invitation
- Rsvp
- EventConfig
- Character

Suggested Prisma-level shape:

### Admin

- id
- email
- createdAt
- updatedAt

### Family

- id
- familyName
- contactName
- phone
- email
- notes
- maxAdults
- maxChildren
- createdAt
- updatedAt

### Invitation

- id
- familyId
- token
- status
- sentAt
- viewedAt
- createdAt
- updatedAt

### Rsvp

- id
- familyId
- status
- adultsCount
- childrenCount
- message
- respondedAt
- createdAt
- updatedAt

### EventConfig

- id
- slug
- eventName
- subtitle
- description
- language
- eventDate
- rsvpDeadlineAt
- locationName
- locationAddress
- mapsUrl
- heroImageUrl
- backgroundImageUrl
- primaryColor
- secondaryColor
- accentColor
- ctaLabel
- isActive
- createdAt
- updatedAt

### Character

- id
- eventConfigId
- name
- imageUrl
- altText
- sortOrder
- isActive
- createdAt
- updatedAt

## Status Rules

Stored RSVP statuses:

- pending
- confirmed
- declined

Derived admin-only status:

- ignored

Rule for ignored:

- if rsvp.status is pending and the current date is on or after eventConfig.rsvpDeadlineAt, display it as ignored

Invitation statuses:

- created
- sent
- viewed

## Route Map

Public routes:

- /invitation/[token]
- /invitation/[token]/rsvp
- /invitation/[token]/success

Admin routes:

- /admin/login
- /admin
- /admin/families
- /admin/families/new
- /admin/families/[id]
- /admin/event-config
- /admin/characters

Optional internal API routes:

- /api/invitation/[token]
- /api/rsvp/confirm
- /api/rsvp/decline
- /api/admin/families
- /api/admin/event-config
- /api/admin/characters

## Guest Flow

### /invitation/[token]

- Validate token
- Load invitation, family, eventConfig, and characters
- Mark invitation as viewed if this is the first visit
- Show event details in Spanish
- Show two actions:
  - Confirmar asistencia
  - No podremos asistir

If the guest clicks confirm, navigate to /invitation/[token]/rsvp.

### /invitation/[token]/rsvp

- Check token validity
- Check RSVP deadline
- If closed, show an RSVP closed message
- Show counts for adults and children
- Enforce:
  - adultsCount must be less than or equal to family.maxAdults
  - childrenCount must be less than or equal to family.maxChildren
- Submit creates or updates the family RSVP as confirmed

If the guest declines from the landing page:

- Save RSVP as declined
- Redirect to the success page

### /invitation/[token]/success

- Show a confirmation or decline message in Spanish
- If confirmed, summarize the counts
- If declined, show a polite thank-you message

## Guest Validation Rules

Token validation:

- invitation must exist
- invitation must belong to a valid family

RSVP validation:

- block submissions on or after rsvpDeadlineAt
- adultsCount must be greater than or equal to 0
- childrenCount must be greater than or equal to 0
- at least one attendee is required for confirmed
- counts must not exceed the family maximums

Decline validation:

- allowed only before the deadline

## Admin Flow

### /admin/login

- Supabase Auth login for admins only

### /admin

- Summary cards:
  - total families
  - confirmed
  - declined
  - pending
  - ignored
  - total adults confirmed
  - total children confirmed

### /admin/families

- Searchable family table
- Filters by effective status
- Columns:
  - familyName
  - contactName
  - invitation status
  - RSVP status
  - adultsCount
  - childrenCount
  - maxAdults
  - maxChildren
  - respondedAt

### /admin/families/new

- Create family
- Generate invitation token
- Set max adults and children

### /admin/families/[id]

- Edit family info
- Edit max attendees
- View invitation link
- Optionally override notes
- View current RSVP

### /admin/event-config

- Edit event content:
  - title
  - subtitle
  - date
  - RSVP deadline
  - location
  - maps URL
  - hero image URL
  - background image URL
  - colors
  - CTA label

### /admin/characters

- Manage configurable characters
- Add, edit, or remove character name and image URL
- Reorder them
- Toggle active state

## Content and Theme System

The landing page should be fully data-driven. No party images or characters should be hardcoded in UI components.

Dynamic content sources:

- event text from EventConfig
- colors from EventConfig
- decorative and featured characters from Character
- image URLs from EventConfig and Character

UI strategy:

- default layout components are coded once
- content, images, and palette come from the database
- components consume config and render accordingly

## Spanish-First UX Content

Guest-facing copy should be Spanish-first:

- titles
- buttons
- validation messages
- success states
- RSVP closed state

Technical names remain English:

- route folders
- Prisma models
- server functions
- endpoint names
- database columns

## Authentication and Authorization

Admin:

- authenticate with Supabase Auth
- authorize by checking the admin email against the Admin table or an allowed-admin list

Guest:

- no login
- access controlled by invitation token only

Recommended protection:

- admin pages use server-side session checks
- write operations happen in server actions or protected route handlers
- public token pages only expose the family-specific invitation context

## Database and Prisma Strategy

Use Supabase Postgres as the source of truth. Prisma handles:

- schema
- migrations
- typed database access

Supabase also handles:

- admin auth
- optional storage for future uploads

Implementation approach:

- Prisma for application tables
- Supabase Auth for login and session
- optional future sync between auth users and Admin

## Suggested Prisma Relationships

- Family has one Invitation
- Family has zero or one Rsvp
- EventConfig has many Character

This keeps version 1 simple because each family only needs one invitation and one latest RSVP state.

## Derived Status Logic

Admin effective RSVP status function:

- confirmed if stored confirmed
- declined if stored declined
- pending if stored pending and before the deadline
- ignored if stored pending and after the deadline

This should be implemented centrally so dashboard cards, filters, and table badges all use the same logic.

## Server-Side Modules

Suggested app structure:

- src/lib/prisma.ts
- src/lib/supabase/server.ts
- src/lib/supabase/client.ts
- src/lib/auth.ts
- src/lib/rsvp.ts
- src/lib/status.ts
- src/lib/validation/
- src/app/(public)/invitation/[token]/
- src/app/(admin)/admin/

Suggested validation schemas:

- familySchema
- eventConfigSchema
- characterSchema
- confirmRsvpSchema
- declineRsvpSchema

## Component Plan

Public:

- InvitationHero
- EventDetailsCard
- CharacterShowcase
- RsvpDecisionCard
- AttendeeCounterForm
- RsvpClosedNotice

Admin:

- AdminSidebar
- DashboardStats
- FamiliesTable
- FamilyForm
- EventConfigForm
- CharactersForm

## Business Rules Summary

- one event only in phase 1
- one invitation per family
- one token per family
- families can confirm or decline before the deadline
- confirming requires attendee counts
- declining does not require counts
- no response remains pending until the deadline
- pending becomes effectively ignored after the deadline
- no guest responses allowed on or after the deadline
- family max adults and children are configurable from admin
- guest counts cannot exceed configured maximums

## Phase 1 Delivery Plan

1. Project scaffold
   - create Next.js app
   - configure Tailwind, Prisma, and Supabase environment variables

2. Data layer
   - define Prisma schema
   - run initial migration
   - seed a single EventConfig and admin

3. Auth
   - wire Supabase Auth for admin login
   - protect admin routes

4. Public invitation flow
   - token lookup
   - invitation landing page
   - confirm and decline actions
   - RSVP success page
   - deadline logic

5. Admin management
   - dashboard stats
   - family CRUD
   - invitation token visibility
   - max attendee config
   - event config editor
   - character editor

6. Polish
   - Spanish copy
   - pastel unicorn theme
   - mobile responsiveness
   - empty and error states

## Testing Priorities

- valid token loads the correct invitation
- invalid token shows a safe error page
- confirm flow saves attendee counts
- decline flow saves the declined status
- counts above the max are rejected
- RSVP is blocked after the deadline
- pending invitations display as ignored after the deadline
- admin auth blocks unauthenticated access
- dynamic event config renders correctly without hardcoded assets

## Recommended Seed Data

Initial seeded records:

- one EventConfig
- one admin user or admin email reference
- two or three sample families
- sample characters with image URLs

## Recommended Build Order

1. Prisma schema
2. Supabase auth wiring
3. Public invitation flow
4. Admin family management
5. Event config and characters
6. Visual polish
