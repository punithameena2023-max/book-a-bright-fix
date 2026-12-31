-- Custom SQL migration file, put your code below! ---- Spell the town "Aruppukottai", as the business does.
ALTER TABLE public.profiles ALTER COLUMN city SET DEFAULT 'Aruppukottai';
--> statement-breakpoint
ALTER TABLE public.providers ALTER COLUMN city SET DEFAULT 'Aruppukottai';
--> statement-breakpoint
UPDATE public.profiles SET city = 'Aruppukottai' WHERE city = 'Aruppukkottai';
--> statement-breakpoint
UPDATE public.providers SET city = 'Aruppukottai' WHERE city = 'Aruppukkottai';
