<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Commands

```bash
pnpm dev      # Start development server
pnpm build    # Production build
pnpm lint     # ESLint check (no test suite configured)
```

No test framework is set up. Lint is the only automated check.

## Architecture

**MediRecuerda** is a Spanish-language medication reminder app. It is entirely client-side — no backend, no database. All state resets on page refresh.

### State

All global state lives in [lib/app-context.tsx](lib/app-context.tsx) via a single React Context (`useApp()`). The key types are:

- `Medication` — id, name, time (HH:MM), days (array), createdAt
- `MedicationHistoryEntry` — id, medicationNames, scheduledTime, actionTime, status (`"taken" | "snoozed" | "missed"`)
- `PendingReminder` — medications[], triggeredAt, snoozeCount
- `User` — name, email (mock auth, no real backend)

The context runs a `setInterval` every 60 seconds to compare current time + weekday against scheduled medications and fires the reminder modal when a match is found. Snooze uses a 5-minute `setTimeout`.

### Routing

Three routes using Next.js App Router:

- `/` — landing page with hero + features
- `/auth/sign-in` and `/auth/sign-up` — mock auth (calls `login()` on context, no API)
- `/dashboard` — protected; redirects to `/` if no user in context

Session guard is in [lib/session.tsx](lib/session.tsx) (`checkSession()`), called in `useEffect` on each page.

### Notification system (known issues)

Two custom notification components are mounted globally in [app/layout.tsx](app/layout.tsx):

- [components/notifications/reminder-modal.tsx](components/notifications/reminder-modal.tsx) — modal that fires when a reminder triggers; uses Web Speech API for Spanish voice alerts; built from scratch (not using shadcn Dialog)
- [components/notifications/success-toast.tsx](components/notifications/success-toast.tsx) — custom toast watching `history` for new "taken" entries; built from scratch (not using Sonner or shadcn Toast)

Both of these have known issues and are candidates for replacement with proper shadcn primitives. The project already has `sonner` and all relevant shadcn components installed in [components/ui/](components/ui/).

### Styling

Tailwind CSS v4 via `@tailwindcss/postcss`. Color system uses OKLCH throughout (`globals.css`). Theme tokens are CSS custom properties; dark mode via `.dark` class. Shadcn config in `components.json` uses the "new-york" style with neutral base and lucide icons.

### Shadcn

Components are in [components/ui/](components/ui/) (58 components). Add new ones with:

```bash
pnpm dlx shadcn@latest add <component>
```

Path alias `@/*` resolves to the project root, so imports use `@/components/ui/...`, `@/lib/...`, etc.
