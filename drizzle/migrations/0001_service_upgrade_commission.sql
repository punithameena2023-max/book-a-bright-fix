UPDATE public.service_categories SET active=false WHERE slug IN ('taxi','cleaning','electrician','plumbing','ac','appliance','painting','carpenter');
INSERT INTO public.service_categories(slug,name,description,sort_order,active) VALUES
('water','Water Supply','Tanker water delivered to your home, site or function.',1,true),
('travel','Car, Van & Bus Travel','Cars, vans and buses for local trips, outstation travel and groups.',2,true),
('auto','Auto','Quick auto rides around town.',3,true),
('goods','Mini Vehicles, Semi Trucks & Lorries','Goods transport from small loads to full lorry loads.',4,true),
('heavy','Heavy Equipment','Tractors, backhoe loaders, excavators and hydra cranes for your work site.',5,true),
('septic','Borewell & Septic Tank Cleaning','Safe, hygienic cleaning for borewells and septic tanks.',6,true),
('marriage','Marriage Setup','Decoration, catering, makeup, photography and more for your wedding.',7,true),
('photography','Photography & Videography','Capture weddings, baby showers, shoots and events.',8,true),
('real-estate','Real Estate Agent','Help buying or selling houses and land.',9,true)
ON CONFLICT(slug) DO UPDATE SET name=EXCLUDED.name,description=EXCLUDED.description,sort_order=EXCLUDED.sort_order,active=true;
UPDATE public.service_categories SET name='Local Services',description='Mechanics, plumbers, electricians, painters, function services and more.',sort_order=10,active=true WHERE slug='local';

ALTER TABLE public.bookings ADD COLUMN service_option text NOT NULL DEFAULT '' CHECK(length(service_option)<=300);
ALTER TABLE public.bookings ADD COLUMN details jsonb NOT NULL DEFAULT '{}'::jsonb CHECK(jsonb_typeof(details)='object' AND length(details::text)<=4000);
ALTER TABLE public.bookings ADD COLUMN amount numeric(12,2) CHECK(amount IS NULL OR amount>=0);
ALTER TABLE public.bookings ADD COLUMN commission_rate numeric(5,2) CHECK(commission_rate IS NULL OR (commission_rate>=0 AND commission_rate<=100));
ALTER TABLE public.bookings ADD COLUMN settlement_status text NOT NULL DEFAULT 'not_due' CHECK(settlement_status IN ('not_due','due','received','waived'));
ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_vehicle_check;
ALTER TABLE public.bookings ADD CONSTRAINT bookings_vehicle_check CHECK(length(vehicle)<=100);
ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_status_check;
ALTER TABLE public.bookings ADD CONSTRAINT bookings_status_check CHECK(status IN ('pending','under_review','assigned','accepted','in_progress','completed','cancelled','rejected'));
CREATE INDEX IF NOT EXISTS bookings_status_idx ON public.bookings(status);

ALTER TABLE public.contact_submissions ADD COLUMN resolved boolean NOT NULL DEFAULT false;
GRANT UPDATE(resolved) ON public.contact_submissions TO authenticated;
CREATE POLICY contact_admin_update ON public.contact_submissions FOR UPDATE TO authenticated USING((select public.has_role((select auth.uid()),'admin'))) WITH CHECK((select public.has_role((select auth.uid()),'admin')));

CREATE TABLE public.platform_settings(id integer PRIMARY KEY DEFAULT 1 CHECK(id=1),commission_rate numeric(5,2) NOT NULL DEFAULT 5 CHECK(commission_rate>=0 AND commission_rate<=100),updated_at timestamptz NOT NULL DEFAULT now());
INSERT INTO public.platform_settings(id,commission_rate) VALUES(1,5);
GRANT SELECT,UPDATE(commission_rate,updated_at) ON public.platform_settings TO authenticated; GRANT ALL ON public.platform_settings TO service_role;
ALTER TABLE public.platform_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY settings_admin_read ON public.platform_settings FOR SELECT TO authenticated USING((select public.has_role((select auth.uid()),'admin')) OR EXISTS(SELECT 1 FROM public.providers WHERE user_id=(select auth.uid()) AND approval='approved'));
CREATE POLICY settings_admin_update ON public.platform_settings FOR UPDATE TO authenticated USING((select public.has_role((select auth.uid()),'admin'))) WITH CHECK((select public.has_role((select auth.uid()),'admin')));

CREATE OR REPLACE FUNCTION public.create_booking(payload jsonb) RETURNS public.bookings LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE result public.bookings; uid uuid:=auth.uid(); BEGIN
IF uid IS NULL THEN RAISE EXCEPTION 'Sign in to book a service'; END IF;
SELECT * INTO result FROM public.bookings WHERE customer_id=uid AND request_key=(payload->>'request_key')::uuid; IF FOUND THEN RETURN result; END IF;
IF (payload->>'service_date')::date < (now() AT TIME ZONE 'Asia/Kolkata')::date THEN RAISE EXCEPTION 'Choose today or a future date'; END IF;
IF NOT EXISTS(SELECT 1 FROM public.service_categories WHERE slug=payload->>'category_slug' AND active) THEN RAISE EXCEPTION 'Service unavailable'; END IF;
IF coalesce(payload->>'service_option','')='' THEN RAISE EXCEPTION 'Select a service option'; END IF;
INSERT INTO public.bookings(customer_id,category_slug,customer_name,phone,email,pickup,drop_location,vehicle,service_option,details,service_date,pickup_time,requirements,request_key)
VALUES(uid,payload->>'category_slug',trim(payload->>'customer_name'),payload->>'phone',payload->>'email',trim(payload->>'pickup'),coalesce(payload->>'drop_location',''),'',left(payload->>'service_option',300),coalesce(payload->'details','{}'::jsonb),(payload->>'service_date')::date,(payload->>'pickup_time')::time,coalesce(payload->>'requirements',''),(payload->>'request_key')::uuid)
ON CONFLICT(customer_id,request_key) DO NOTHING RETURNING * INTO result;
IF result.id IS NULL THEN SELECT * INTO result FROM public.bookings WHERE customer_id=uid AND request_key=(payload->>'request_key')::uuid; END IF;
RETURN result; END $$;

CREATE OR REPLACE FUNCTION public.change_booking(_id uuid,_status text,_provider_id uuid DEFAULT NULL) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE b public.bookings; uid uuid:=auth.uid(); is_prov boolean; rate numeric; BEGIN
IF uid IS NULL THEN RAISE EXCEPTION 'Sign in required'; END IF;
SELECT * INTO b FROM public.bookings WHERE id=_id FOR UPDATE; IF NOT FOUND THEN RAISE EXCEPTION 'Booking not found'; END IF;
IF b.status IN('completed','rejected','cancelled') THEN RAISE EXCEPTION 'Booking already closed'; END IF;
IF public.has_role(uid,'admin') THEN
  IF _status NOT IN('under_review','assigned','in_progress','completed','cancelled','rejected') THEN RAISE EXCEPTION 'Invalid status'; END IF;
  IF _status='assigned' AND NOT EXISTS(SELECT 1 FROM public.providers WHERE id=_provider_id AND approval='approved' AND available AND category_slug=b.category_slug) THEN RAISE EXCEPTION 'Choose an approved available provider for this service'; END IF;
  IF _status IN('in_progress','completed') AND b.status NOT IN('accepted','in_progress') THEN RAISE EXCEPTION 'The provider must accept the booking first'; END IF;
  UPDATE public.bookings SET status=_status,provider_id=CASE WHEN _status='assigned' THEN _provider_id WHEN _status='under_review' THEN NULL ELSE provider_id END WHERE id=_id;
ELSIF b.customer_id=uid THEN
  IF _status<>'cancelled' OR b.status NOT IN('pending','under_review','assigned','accepted') THEN RAISE EXCEPTION 'This booking can no longer be cancelled here. Please contact support.'; END IF;
  UPDATE public.bookings SET status='cancelled' WHERE id=_id;
ELSE
  is_prov:=EXISTS(SELECT 1 FROM public.providers WHERE id=b.provider_id AND user_id=uid AND approval='approved');
  IF NOT is_prov THEN RAISE EXCEPTION 'Not authorized'; END IF;
  IF b.status='assigned' AND _status='accepted' THEN UPDATE public.bookings SET status='accepted' WHERE id=_id;
  ELSIF b.status='assigned' AND _status='rejected' THEN UPDATE public.bookings SET status='under_review',provider_id=NULL WHERE id=_id;
    INSERT INTO public.notifications(user_id,booking_id,title,body) SELECT user_id,_id,'Provider declined',b.reference||' needs a new provider' FROM public.user_roles WHERE role='admin';
  ELSIF b.status='accepted' AND _status='in_progress' THEN UPDATE public.bookings SET status='in_progress' WHERE id=_id;
  ELSIF b.status='in_progress' AND _status='completed' THEN UPDATE public.bookings SET status='completed' WHERE id=_id;
  ELSE RAISE EXCEPTION 'Not authorized'; END IF;
END IF;
IF _status='completed' THEN SELECT commission_rate INTO rate FROM public.platform_settings WHERE id=1;
  UPDATE public.bookings SET commission_rate=coalesce(commission_rate,rate,5),settlement_status=CASE WHEN amount IS NOT NULL THEN 'due' ELSE settlement_status END WHERE id=_id; END IF;
END $$;

CREATE FUNCTION public.set_booking_amount(_id uuid,_amount numeric,_settlement text DEFAULT NULL) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Not authorized'; END IF;
IF _amount IS NOT NULL AND (_amount<0 OR _amount>100000000) THEN RAISE EXCEPTION 'Invalid amount'; END IF;
IF _settlement IS NOT NULL AND _settlement NOT IN('not_due','due','received','waived') THEN RAISE EXCEPTION 'Invalid settlement status'; END IF;
UPDATE public.bookings SET amount=_amount,settlement_status=coalesce(_settlement,CASE WHEN status='completed' AND _amount IS NOT NULL AND settlement_status='not_due' THEN 'due' ELSE settlement_status END) WHERE id=_id;
IF NOT FOUND THEN RAISE EXCEPTION 'Booking not found'; END IF; END $$;
REVOKE ALL ON FUNCTION public.set_booking_amount(uuid,numeric,text) FROM public,anon; GRANT EXECUTE ON FUNCTION public.set_booking_amount(uuid,numeric,text) TO authenticated;

CREATE FUNCTION public.my_booking_providers() RETURNS TABLE(booking_id uuid,business_name text,phone text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
SELECT b.id,p.business_name,p.phone FROM public.bookings b JOIN public.providers p ON p.id=b.provider_id WHERE b.customer_id=auth.uid() AND b.status IN('accepted','in_progress','completed') $$;
REVOKE ALL ON FUNCTION public.my_booking_providers() FROM public,anon; GRANT EXECUTE ON FUNCTION public.my_booking_providers() TO authenticated;