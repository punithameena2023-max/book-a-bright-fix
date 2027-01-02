-- The office's own app: bookings taken by phone, providers without a website
-- account, and what each job is quoted and earns.

-- A booking taken by phone has no customer account behind it, and often no email.
ALTER TABLE public.bookings ALTER COLUMN customer_id DROP NOT NULL;
--> statement-breakpoint
ALTER TABLE public.bookings ADD COLUMN source text NOT NULL DEFAULT 'website' CHECK (source IN ('website','phone'));
--> statement-breakpoint
CREATE UNIQUE INDEX bookings_phone_request_idx ON public.bookings (request_key) WHERE customer_id IS NULL;
--> statement-breakpoint
ALTER TABLE public.bookings ALTER COLUMN email SET DEFAULT '';
--> statement-breakpoint
ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_email_check;
--> statement-breakpoint
ALTER TABLE public.bookings ADD CONSTRAINT bookings_email_check CHECK (email = '' OR (length(email) <= 255 AND position('@' in email) > 1));
--> statement-breakpoint

-- Providers the office adds itself have no account.
ALTER TABLE public.providers ALTER COLUMN user_id DROP NOT NULL;
--> statement-breakpoint
CREATE POLICY providers_admin_insert ON public.providers FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()),'admin')));
--> statement-breakpoint
-- Only providers who applied themselves are listed publicly.
CREATE OR REPLACE VIEW public.featured_providers AS
  SELECT id,business_name,category_slug,city,bio,available FROM public.providers
  WHERE approval = 'approved' AND user_id IS NOT NULL;
--> statement-breakpoint

-- Money is kept apart from the booking, which its customer and provider can read.
CREATE TABLE public.booking_accounts (
  booking_id uuid PRIMARY KEY REFERENCES public.bookings(id) ON DELETE CASCADE,
  provider_quote numeric(12,2) CHECK (provider_quote BETWEEN 0 AND 100000000),
  commission numeric(12,2) CHECK (commission BETWEEN 0 AND 100000000),
  commission_received boolean NOT NULL DEFAULT false,
  note text NOT NULL DEFAULT '' CHECK (length(note) <= 1000),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
REVOKE ALL ON public.booking_accounts FROM anon, authenticated;
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE ON public.booking_accounts TO authenticated;
--> statement-breakpoint
GRANT ALL ON public.booking_accounts TO service_role;
--> statement-breakpoint
ALTER TABLE public.booking_accounts ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY booking_accounts_admin ON public.booking_accounts FOR ALL TO authenticated
  USING ((select public.has_role((select auth.uid()),'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()),'admin')));
--> statement-breakpoint

CREATE FUNCTION public.admin_create_booking(payload jsonb) RETURNS public.bookings
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE result public.bookings;
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Not authorized'; END IF;
  SELECT * INTO result FROM public.bookings WHERE customer_id IS NULL AND request_key=(payload->>'request_key')::uuid;
  IF FOUND THEN RETURN result; END IF;
  INSERT INTO public.bookings(source,category_slug,customer_name,phone,email,pickup,drop_location,service_option,details,service_date,pickup_time,requirements,request_key)
  VALUES('phone',payload->>'category_slug',trim(payload->>'customer_name'),payload->>'phone',coalesce(payload->>'email',''),trim(payload->>'pickup'),
    coalesce(payload->>'drop_location',''),left(coalesce(payload->>'service_option',''),300),coalesce(payload->'details','{}'::jsonb),
    (payload->>'service_date')::date,(payload->>'pickup_time')::time,coalesce(payload->>'requirements',''),(payload->>'request_key')::uuid)
  RETURNING * INTO result;
  RETURN result;
END $$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION public.admin_create_booking(jsonb) FROM public, anon;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION public.admin_create_booking(jsonb) TO authenticated;
--> statement-breakpoint

-- Same as before, with the email optional for people who sign in by mobile number.
CREATE OR REPLACE FUNCTION public.create_booking(payload jsonb) RETURNS public.bookings
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE result public.bookings; uid uuid:=auth.uid();
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Sign in to book a service'; END IF;
  SELECT * INTO result FROM public.bookings WHERE customer_id=uid AND request_key=(payload->>'request_key')::uuid;
  IF FOUND THEN RETURN result; END IF;
  IF (payload->>'service_date')::date < (now() AT TIME ZONE 'Asia/Kolkata')::date THEN RAISE EXCEPTION 'Choose today or a future date'; END IF;
  IF NOT EXISTS(SELECT 1 FROM public.service_categories WHERE slug=payload->>'category_slug' AND active) THEN RAISE EXCEPTION 'Service unavailable'; END IF;
  IF coalesce(payload->>'service_option','')='' THEN RAISE EXCEPTION 'Select a service option'; END IF;
  INSERT INTO public.bookings(customer_id,category_slug,customer_name,phone,email,pickup,drop_location,vehicle,service_option,details,service_date,pickup_time,requirements,request_key)
  VALUES(uid,payload->>'category_slug',trim(payload->>'customer_name'),payload->>'phone',coalesce(payload->>'email',''),trim(payload->>'pickup'),
    coalesce(payload->>'drop_location',''),'',left(payload->>'service_option',300),coalesce(payload->'details','{}'::jsonb),
    (payload->>'service_date')::date,(payload->>'pickup_time')::time,coalesce(payload->>'requirements',''),(payload->>'request_key')::uuid)
  ON CONFLICT(customer_id,request_key) DO NOTHING RETURNING * INTO result;
  IF result.id IS NULL THEN SELECT * INTO result FROM public.bookings WHERE customer_id=uid AND request_key=(payload->>'request_key')::uuid; END IF;
  RETURN result;
END $$;
--> statement-breakpoint

-- The office can run a job from start to finish on the phone, and a provider
-- with an account can start the job it was given.
CREATE OR REPLACE FUNCTION public.change_booking(_id uuid,_status text,_provider_id uuid DEFAULT NULL) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE b public.bookings; uid uuid:=auth.uid();
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Sign in required'; END IF;
  SELECT * INTO b FROM public.bookings WHERE id=_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Booking not found'; END IF;
  IF b.status IN('completed','rejected','cancelled') THEN RAISE EXCEPTION 'Booking already closed'; END IF;

  IF public.has_role(uid,'admin') THEN
    IF _status NOT IN('under_review','accepted','assigned','in_progress','completed','cancelled','rejected') THEN RAISE EXCEPTION 'Invalid status'; END IF;
    IF _status='accepted' AND b.status NOT IN('pending','under_review','assigned') THEN RAISE EXCEPTION 'This booking is already past that step'; END IF;
    IF _status='assigned' AND NOT EXISTS(SELECT 1 FROM public.providers WHERE id=_provider_id AND approval='approved' AND available AND category_slug=b.category_slug) THEN RAISE EXCEPTION 'Choose an approved available provider for this service'; END IF;
    IF _status IN('in_progress','completed') AND b.provider_id IS NULL THEN RAISE EXCEPTION 'Assign a provider first'; END IF;
    UPDATE public.bookings SET status=_status,
      provider_id=CASE WHEN _status='assigned' THEN _provider_id WHEN _status='under_review' THEN NULL ELSE provider_id END
    WHERE id=_id;
  ELSIF b.customer_id=uid THEN
    IF _status<>'cancelled' OR b.status NOT IN('pending','under_review','assigned','accepted') THEN RAISE EXCEPTION 'This booking can no longer be cancelled here. Please contact support.'; END IF;
    UPDATE public.bookings SET status='cancelled' WHERE id=_id;
  ELSE
    IF NOT EXISTS(SELECT 1 FROM public.providers WHERE id=b.provider_id AND user_id=uid AND approval='approved') THEN RAISE EXCEPTION 'Not authorized'; END IF;
    IF b.status='assigned' AND _status='rejected' THEN
      UPDATE public.bookings SET status='under_review',provider_id=NULL WHERE id=_id;
      INSERT INTO public.notifications(user_id,booking_id,title,body) SELECT user_id,_id,'Provider declined',b.reference||' needs a new provider' FROM public.user_roles WHERE role='admin';
    ELSIF (b.status='assigned' AND _status IN('accepted','in_progress'))
       OR (b.status='accepted' AND _status='in_progress')
       OR (b.status='in_progress' AND _status='completed') THEN
      UPDATE public.bookings SET status=_status WHERE id=_id;
    ELSE RAISE EXCEPTION 'Not authorized'; END IF;
  END IF;
END $$;
--> statement-breakpoint

-- Phone bookings have no customer to tell; providers with an account hear about new jobs.
CREATE OR REPLACE FUNCTION public.booking_notifications() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
  IF TG_OP='INSERT' THEN
    IF NEW.source='website' THEN
      INSERT INTO public.notifications(user_id,booking_id,title,body)
      SELECT user_id,NEW.id,'New booking request',NEW.reference||' · '||NEW.customer_name FROM public.user_roles WHERE role='admin';
    END IF;
  ELSE
    IF NEW.status<>OLD.status AND NEW.customer_id IS NOT NULL THEN
      INSERT INTO public.notifications(user_id,booking_id,title,body)
      VALUES(NEW.customer_id,NEW.id,'Booking update',NEW.reference||' is now '||replace(NEW.status,'_',' '));
    END IF;
    IF NEW.status='assigned' AND NEW.provider_id IS NOT NULL AND (NEW.status<>OLD.status OR NEW.provider_id IS DISTINCT FROM OLD.provider_id) THEN
      INSERT INTO public.notifications(user_id,booking_id,title,body)
      SELECT user_id,NEW.id,'New job assigned',NEW.reference||' · '||NEW.service_date FROM public.providers WHERE id=NEW.provider_id AND user_id IS NOT NULL;
    END IF;
  END IF;
  RETURN NEW;
END $$;
