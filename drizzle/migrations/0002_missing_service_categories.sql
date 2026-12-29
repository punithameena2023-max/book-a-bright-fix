-- Every service the website offers, so bookings for it are accepted.
INSERT INTO public.service_categories(slug,name,description,sort_order,active) VALUES
('water','Water Supply','Tanker water delivered to your home, site or function.',1,true),
('travel','Car, Van & Bus Travel','Cars, vans and buses for local trips, outstation travel and groups.',2,true),
('auto','Auto','Quick auto rides around town.',3,true),
('goods','Mini Vehicles, Semi Trucks & Lorries','Goods transport from small loads to full lorry loads.',4,true),
('heavy','Heavy Equipment','Backhoe loaders, excavators and hydra cranes for your work site.',5,true),
('tractor','Tractor Service','Tractor services for agricultural work, land preparation and transport.',6,true),
('borewell','Borewell Cleaning','Professional borewell cleaning services with small and large service vehicles.',7,true),
('septic','Septic Tank Cleaning','Professional septic tank cleaning services with small and large vacuum tanker vehicles.',8,true),
('photography','Photography & Videography','Capture weddings, baby showers, shoots and events.',9,true),
('real-estate','Real Estate Agent','Help buying or selling houses and land.',10,true),
('acting-drivers','Acting Drivers','Hire a professional driver to drive your own car for local trips and outstation journeys.',11,true),
('marriage','Marriage Services','Marriage photography, bridal makeup, mehendi, pandhal and traditional wedding arrangements.',12,true),
('local','Local Services','Painting, plumbing, electrical, mehandi, makeup and AC mechanic services.',13,true)
ON CONFLICT(slug) DO UPDATE SET name=excluded.name,description=excluded.description,sort_order=excluded.sort_order,active=true;
