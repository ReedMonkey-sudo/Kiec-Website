# KIEC Student Management Frontend

A React, TypeScript, Tailwind CSS, and Vite frontend for the KIEC Student Management System.

## Requirements

- Node.js 20 or newer
- A running backend API

## Setup

```powershell
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

Set `VITE_API_URL` in `.env` to the backend API base URL. The default is:

```text
VITE_API_URL=http://localhost:3000/api/v1
```

## Commands

```powershell
npm.cmd run dev
npm.cmd run typecheck
npm.cmd run build
npm.cmd run lint
npm.cmd run preview
```

## Architecture

- `src/components` - shared layout and protected routes
- `src/features` - dynamic form implementation
- `src/hooks` - TanStack Query hooks
- `src/services` - Axios API services
- `src/stores` - Zustand stores
- `src/types` - shared strict TypeScript types
- `src/pages` - route-level pages
