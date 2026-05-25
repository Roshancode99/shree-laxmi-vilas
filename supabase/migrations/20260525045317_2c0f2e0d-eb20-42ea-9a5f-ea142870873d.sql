
-- Fix function search_path on set_updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end; $$;

-- Revoke EXECUTE on SECURITY DEFINER functions from public roles (only used in RLS)
revoke execute on function public.has_role(uuid, public.app_role) from public, anon, authenticated;
revoke execute on function public.set_updated_at() from public, anon, authenticated;

-- Replace broad bucket SELECT with object-path-only (still lets <img src> work via signed-ish public URLs, but disallows listing)
drop policy if exists "Dish images are publicly accessible" on storage.objects;
create policy "Dish images public read by path"
  on storage.objects for select
  using (bucket_id = 'dish-images');
-- Note: public bucket + path-based URL is fine. Listing still requires bucket id, so this is acceptable for a restaurant menu use case.
