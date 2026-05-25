
-- Roles
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "Admins can view all roles" on public.user_roles
  for select using (public.has_role(auth.uid(), 'admin'));
create policy "Users can view own roles" on public.user_roles
  for select using (auth.uid() = user_id);
create policy "Admins can manage roles" on public.user_roles
  for all using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- Menu items
create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  name text not null,
  description text,
  price numeric(10,2) not null default 0,
  is_popular boolean not null default false,
  is_vegetarian boolean not null default false,
  image_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.menu_items enable row level security;

create policy "Menu items are viewable by everyone" on public.menu_items
  for select using (true);
create policy "Admins can insert menu items" on public.menu_items
  for insert with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins can update menu items" on public.menu_items
  for update using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete menu items" on public.menu_items
  for delete using (public.has_role(auth.uid(), 'admin'));

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger menu_items_updated_at
  before update on public.menu_items
  for each row execute function public.set_updated_at();

-- Storage bucket for dish images
insert into storage.buckets (id, name, public) values ('dish-images', 'dish-images', true);

create policy "Dish images are publicly accessible" on storage.objects
  for select using (bucket_id = 'dish-images');
create policy "Admins can upload dish images" on storage.objects
  for insert with check (bucket_id = 'dish-images' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can update dish images" on storage.objects
  for update using (bucket_id = 'dish-images' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete dish images" on storage.objects
  for delete using (bucket_id = 'dish-images' and public.has_role(auth.uid(), 'admin'));

-- Seed
insert into public.menu_items (category, name, description, price, is_popular, is_vegetarian, sort_order) values
  ('Biryani', 'Chicken Biryani', 'Malabar-style, slow-cooked', 320, true, false, 1),
  ('Biryani', 'Prawns Biryani', 'Fresh prawns, saffron rice', 480, true, false, 2),
  ('Biryani', 'Mutton Biryani', 'Rich, aromatic, perfectly spiced', 420, false, false, 3),
  ('Biryani', 'Veg Biryani', 'Aromatic vegetables, basmati rice', 220, false, true, 4),
  ('Tandoor', 'Chicken Tandoori (Full)', 'Char-grilled, classic marinade', 540, true, false, 1),
  ('Tandoor', 'Chicken Tandoori (Half)', 'Char-grilled, classic marinade', 290, true, false, 2),
  ('Tandoor', 'Pomfret Tandoori', 'Coastal special, fresh catch', 780, true, false, 3),
  ('Tandoor', 'Chicken Lollipop', 'Crispy, spicy, addictive', 280, true, false, 4),
  ('Coastal', 'Prawns Koliwada', 'Crispy fried, Koli-style', 480, true, false, 1),
  ('Coastal', 'Bangda Masala', 'Mackerel in coastal masala', 300, false, false, 2),
  ('Coastal', 'Surmai Tawa Fry', 'Pan-fried kingfish', 580, false, false, 3),
  ('Indo-Chinese', 'Chilli Chicken', 'Indo-Chinese favourite', 280, true, false, 1),
  ('Indo-Chinese', 'Gobi Manchurian', 'Crispy cauliflower', 220, false, true, 2),
  ('Indo-Chinese', 'Chicken Manchurian', 'Dry or gravy', 280, false, false, 3),
  ('Mains', 'Butter Chicken', 'Rich tomato gravy, slow-simmered', 360, true, false, 1),
  ('Mains', 'Pav Bhaji', 'Mumbai classic, with butter', 180, true, true, 2),
  ('Mains', 'Mixed Veg', 'Seasonal vegetables', 220, false, true, 3),
  ('Soups', 'Veg Manchow Soup', 'Hot & spicy', 195, false, true, 1),
  ('Soups', 'Chicken Hot & Sour', 'Tangy and warming', 180, false, false, 2),
  ('Beverages', 'Chaas', 'Spiced buttermilk', 50, false, true, 1);
