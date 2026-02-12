# FX Connectivity Matrix (Phase-1)

Internal enterprise FX Connectivity Matrix frontend: React 18, TypeScript, Vite, TailwindCSS, React Router, React Query, Axios. ION-style dark UI with role-based access and server-driven Functional and Client Usage matrices.

## Environment variables

| Variable         | Description                          | Default |
|------------------|--------------------------------------|---------|
| `VITE_BASE_URL`  | Base URL for the API (e.g. `http://localhost:3000`). When empty, the app uses **mock data** so Add Connection and CRUD work without a backend. | `""`    |
| `VITE_USE_MOCK`  | Set to `"true"` to force mock API even when `VITE_BASE_URL` is set. | —       |

Create a `.env` file in the project root:

```env
VITE_BASE_URL=http://localhost:3000
```

## Local development

```bash
npm install
npm run dev
```

Open the URL shown (e.g. `http://localhost:5173`).

## Build and preview

```bash
npm run build
npm run preview
```

## Tests

```bash
npm run test          # run once
npm run test:watch    # watch mode
npm run test:ui       # Vitest UI
```

## Keyboard shortcuts

| Shortcut | Action |
|----------|--------|
| `/`      | Focus global search (when in app) |
| `n`      | Open “Add Connection” (navigates to Functional Matrix and opens chooser) |
| `Esc`    | Close modal or drawer |

## Roles and permissions

| Role    | Login        | read | export | create | update | import | delete | reset | manage_permissions |
|---------|--------------|------|--------|--------|--------|--------|--------|-------|--------------------|
| viewer  | viewer / viewer123 | ✓ | ✓ | — | — | — | — | — | — |
| editor  | editor / editor123 | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — |
| admin   | admin / admin123  | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

- **viewer**: read and export only.
- **editor**: read, export, create, update, import (no delete/reset/permission management).
- **admin**: full access including delete, import, reset, and permission management.

## Backend API (expected)

- **Functional connections**: `GET/POST /api/functional-connections`, `GET/PUT/DELETE /api/functional-connections/:id`, `POST /api/functional-connections/import`, `GET /api/functional-connections/export.json|.csv`
- **Client usage**: same under `/api/client-usage*`
- **Admin**: `GET/PUT /api/admin/permissions`

List endpoints support query params: `search`, `venueType[]`, `tradingModel[]`, `productType[]`, `supports[oms]` (etc.), `limit`, `offset`, `sort=field:dir`.  
GET requests use `If-None-Match` (ETag) and `If-Modified-Since` for conditional caching when the backend sends `ETag` and `Last-Modified`.

## Project structure

- `src/api` – Axios client (ETag/Last-Modified), types, endpoints
- `src/auth` – Dummy login, JWT storage, RBAC (`useCan`), permissions
- `src/components/layout` – AppShell, top bar, nav
- `src/components/forms` – Functional and Client Usage drawer forms
- `src/components/table` – Add Connection chooser modal
- `src/components/ui` – Modal, Drawer, Chip, ConfirmModal, JsonModal, Toast, TableSkeleton, ImportSummaryModal
- `src/pages` – Login, Dashboard, Functional Matrix, Client Usage Matrix, Import/Export, Permission Management
- `src/queries` – React Query hooks and client
- `src/routes` – Router, RequireAuth
- `src/utils` – useDebouncedValue, rowTint, download, validation
