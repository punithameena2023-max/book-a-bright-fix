## Application architecture

- Keep the public marketplace at top-level routes and account workspaces under the client-only authenticated layout, so public sharing and private sessions have separate boundaries.
- Read and mutate application data through validated TanStack server functions using the user-scoped client; booking creation and transitions use transactional database functions to enforce ownership, provider approval and idempotency.
- The office app in `admin/` is a separate static installable app with no server of its own: it reads and writes with the signed-in owner's Supabase session, so row level security and the database functions are its only boundary. Keep money figures in `booking_accounts`, never on rows that customers or providers can read.
- Store roles separately from profiles and never grant administrator privileges from registration metadata; authorized role assignment is an explicit owner provisioning action.
- Use the shared global design tokens and marketplace components, and keep photography in `public/images`.
- Seed only service catalogue definitions; providers, bookings, reviews and messages must originate from actual application activity.
- Change the database schema by adding a new file under `drizzle/migrations/`; do not edit an applied one.
- Do not put secret values in the repo.
