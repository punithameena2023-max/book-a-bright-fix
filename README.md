# Quick Service

Booking website for local services in Aruppukottai: water tankers, vehicles, tractors,
wedding crews and tradespeople. English and Tamil. Live at https://quickservicesapk.in.

Built with TanStack Start, React, Tailwind CSS and Supabase. Hosted on Vercel.

## Run it

```sh
npm install
npm run dev
```

The site opens at http://localhost:8080. Without a database it still works, and offers
booking by WhatsApp and phone. With one in `.env.local`, whatever you submit locally is
saved in that database.

## Check it

```sh
npm test
npx tsc --noEmit
npm run build
```

## Project layout

```
admin/                the office app for the owner (installs on a phone)
drizzle/migrations/   database changes, applied in order
public/images/        photos, illustrations and logo files
src/
  components/         page sections and shared pieces
    home/             home page only
    layout/           header, footer and page frame
    ui/               buttons, dialogs and other basic controls
  integrations/       Supabase clients and database types
  lib/                business details, services, translations, rules, server functions
  routes/             one file per page (`routeTree.gen.ts` is generated from these)
  styles/             `index.css` loads the rest
  test/               booking rules and page routing tests
```

Rules for changing the code are in `AGENTS.md`.

## Common changes

| To change                                     | Edit                  |
| --------------------------------------------- | --------------------- |
| Phone, email, address, hours, reviews, photos | `src/lib/business.ts` |
| Services and their options                    | `src/lib/catalog.ts`  |
| Tamil wording                                 | `src/lib/ta.ts`       |

## Connect a database

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. Create the tables: `npx drizzle-kit migrate` (with `POSTGRES_URL_NON_POOLING` set in
   your terminal).
4. In Supabase, set the site's address under Authentication > URL Configuration.

## Office app

The owner's phone app, in `admin/`. It shows website bookings as they arrive, takes phone
bookings, assigns providers, and keeps each job's quote and commission. It uses the same
database and only opens for administrator accounts. Live at https://admin.quickservicesapk.in.

```sh
npm run admin:dev     # http://localhost:8081
npm run admin:build   # output in admin/dist
```

Copy `admin/.env.example` to `admin/.env.local` first. To publish, build it and deploy the
`admin/dist` folder as its own static project. On the phone, open it in Chrome and choose
"Add to Home screen". It alerts while it is open or in the background, not once closed.

## Sign in

Customers and the owner sign in with a mobile number and password. No SMS code is sent, so
numbers are not verified. Accounts made earlier with an email address can still type that
email in the mobile number box.

## Make someone an administrator

Ask them to sign up on the site, then run this in the Supabase SQL editor with their sign-in
address (for a mobile account that is `91XXXXXXXXXX@mobile.quickservicesapk.in`):

```sql
insert into public.user_roles (user_id, role)
select id, 'admin' from auth.users where email = 'owner@example.com'
on conflict (user_id, role) do nothing;
```

Nothing is emailed or messaged to the business when a booking arrives, so keep the office
app open or check it daily.

## Publish

The hosting project needs the values from `.env.example` (not `POSTGRES_URL_NON_POOLING`).

```sh
vercel pull --environment=production
NITRO_PRESET=vercel vercel build --prod
vercel deploy --prebuilt --prod
```

## Password reset

"Forgot password?" is hidden because Supabase's built-in sender does not reach customers.
After setting up your own email sender in Supabase, set `passwordReset: true` in
`src/lib/business.ts`.
