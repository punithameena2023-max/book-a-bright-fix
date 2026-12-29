# Quick Service

Booking website for local services in Aruppukkottai: water tankers, vehicles, tractors,
wedding crews and tradespeople. English and Tamil.

Built with TanStack Start, React, Tailwind CSS and Supabase. Hosted on Vercel.

## Run it

```sh
npm install
npm run dev
```

The site opens at http://localhost:8080. Without a database it still works, and offers
booking by WhatsApp and phone.

## Connect a database

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. Create the tables: `npx drizzle-kit migrate` (with `POSTGRES_URL_NON_POOLING` set in
   your terminal).
4. In Supabase, set the site's address under Authentication > URL Configuration.

## Business details

Phone, address, prices, reviews and photos are edited in `src/lib/business.ts`.
