# StudyMate AI — Web

Next.js frontend for StudyMate AI, an AI-assisted study-abroad application tracker. Students track university applications end-to-end; consultants manage assigned students; admins oversee the catalog.

## Tech stack

- Next.js 16 (App Router) + React 19
- Redux Toolkit for state, feature-sliced under `src/features`
- Tailwind CSS v4
- axios for API calls, zod for form validation
- sonner for toasts

## Prerequisites

- Node.js 20+
- The [StudyMate AI API](../server) running (defaults to `http://localhost:4000`)

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

App runs at `http://localhost:3000`.

### Environment variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the backend API (e.g. `http://localhost:4000/api/v1`) |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  app/          Route segments (login, register, onboarding, dashboard, admin, ...)
  features/     Redux slices + thunks + API calls, one folder per domain
  components/   Shared UI (components/ui) and feature-specific components
  store/        Redux store setup and typed hooks
  lib/          axios client, utils, validation schemas
  types/        Shared TypeScript types and enums
```

## Roles

The dashboard renders differently per authenticated role: `student`, `consultant`, `admin` (redirected to `/admin`).
