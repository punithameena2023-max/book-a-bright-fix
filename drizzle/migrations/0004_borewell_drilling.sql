-- The borewell service is drilling, not cleaning.
UPDATE public.service_categories
SET name = 'Borewell Drilling',
    description = 'New borewell drilling with small and large drilling vehicles.'
WHERE slug = 'borewell';
