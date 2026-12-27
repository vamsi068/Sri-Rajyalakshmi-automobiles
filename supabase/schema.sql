-- =============================================================================
-- Sri Rajyalakshmi Automobiles — Supabase PostgreSQL Schema & RLS Policies
-- Run this entire script in your Supabase Dashboard -> SQL Editor
-- =============================================================================

-- 1. SERVICES CATALOG
create table if not exists public.services (
  id bigint generated always as identity primary key,
  code text not null,
  slug text not null unique,
  title text not null,
  subtitle text not null,
  short_description text not null,
  description text not null,
  badge text,
  features text[] not null default '{}',
  starting_price numeric(10, 2) not null check (starting_price >= 0),
  price_unit text not null,
  image_url text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_services_active_order
  on public.services (is_active, sort_order);

-- 2. WORKSHOP BOOKINGS / QUOTE REQUESTS
create table if not exists public.bookings (
  id bigint generated always as identity primary key,
  booking_ref text not null unique,
  full_name text not null check (char_length(trim(full_name)) >= 2),
  phone text not null check (char_length(trim(phone)) >= 7),
  vehicle text not null check (char_length(trim(vehicle)) >= 2),
  engine_type text not null check (
    engine_type in ('Petrol', 'Diesel', 'CNG', 'Hybrid', 'Heavy Commercial Diesel')
  ),
  service_slug text not null,
  service_title text not null,
  preferred_date date not null,
  preferred_time text not null,
  vehicle_registration text,
  notes text,
  status text not null default 'pending' check (
    status in ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_bookings_status_created
  on public.bookings (status, created_at desc);

create index if not exists idx_bookings_preferred_date
  on public.bookings (preferred_date);

-- 3. WORKSHOP GALLERY
create table if not exists public.workshop_gallery (
  id bigint generated always as identity primary key,
  title text not null,
  category text not null,
  description text not null,
  machine_spec text,
  badge text,
  image_url text not null,
  sort_order integer not null default 0,
  is_featured boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_gallery_featured_order
  on public.workshop_gallery (is_featured, sort_order);

-- 4. CONTACT MESSAGES
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  full_name text not null check (char_length(trim(full_name)) >= 2),
  phone text not null check (char_length(trim(phone)) >= 7),
  email text,
  subject text not null check (char_length(trim(subject)) >= 2),
  message text not null check (char_length(trim(message)) >= 5),
  status text not null default 'unread' check (status in ('unread', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_messages_status_created
  on public.contact_messages (status, created_at desc);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) & LEAST-PRIVILEGE GRANTS
-- =============================================================================

alter table public.services enable row level security;
alter table public.bookings enable row level security;
alter table public.workshop_gallery enable row level security;
alter table public.contact_messages enable row level security;

-- Explicit minimal privileges for Data API roles
grant usage on schema public to anon, authenticated;

-- Public catalog read-only grants
grant select on public.services to anon, authenticated;
grant select on public.workshop_gallery to anon, authenticated;

-- Public lead/booking submission (INSERT only — prevents exposing customer PII)
grant insert on public.bookings to anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;

-- Authenticated admin read/update grants (still gated by RLS app_metadata role check)
grant select, update on public.bookings to authenticated;
grant select, update on public.contact_messages to authenticated;
grant insert, update, delete on public.services to authenticated;
grant insert, update, delete on public.workshop_gallery to authenticated;

-- Services policies
drop policy if exists "Public can view active services" on public.services;
create policy "Public can view active services"
  on public.services
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Admins can manage services" on public.services;
create policy "Admins can manage services"
  on public.services
  for all
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'))
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

-- Gallery policies
drop policy if exists "Public can view featured gallery items" on public.workshop_gallery;
create policy "Public can view featured gallery items"
  on public.workshop_gallery
  for select
  to anon, authenticated
  using (is_featured = true);

drop policy if exists "Admins can manage gallery" on public.workshop_gallery;
create policy "Admins can manage gallery"
  on public.workshop_gallery
  for all
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'))
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

-- Bookings policies (public INSERT only, admin SELECT/UPDATE)
drop policy if exists "Public can submit workshop bookings" on public.bookings;
create policy "Public can submit workshop bookings"
  on public.bookings
  for insert
  to anon, authenticated
  with check (
    status = 'pending'
    and char_length(trim(full_name)) >= 2
    and char_length(trim(phone)) >= 7
    and char_length(trim(vehicle)) >= 2
  );

drop policy if exists "Admins can view bookings" on public.bookings;
create policy "Admins can view bookings"
  on public.bookings
  for select
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

drop policy if exists "Admins can update bookings" on public.bookings;
create policy "Admins can update bookings"
  on public.bookings
  for update
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'))
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

-- Contact messages policies (public INSERT only, admin SELECT/UPDATE)
drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    status = 'unread'
    and char_length(trim(full_name)) >= 2
    and char_length(trim(phone)) >= 7
  );

drop policy if exists "Admins can view contact messages" on public.contact_messages;
create policy "Admins can view contact messages"
  on public.contact_messages
  for select
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

drop policy if exists "Admins can update contact messages" on public.contact_messages;
create policy "Admins can update contact messages"
  on public.contact_messages
  for update
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'))
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

-- =============================================================================
-- SEED DATA — SRI RAJYALAKSHMI AUTOMOBILES
-- =============================================================================

insert into public.services (
  code,
  slug,
  title,
  subtitle,
  short_description,
  description,
  badge,
  features,
  starting_price,
  price_unit,
  image_url,
  sort_order,
  is_active
) values
  (
    '01',
    'engine-reboring',
    'Engine Reboring',
    'Cylinder Boring Machine',
    'Precision boring to standard & oversize for maximum performance.',
    'Precision cylinder boring & honing to exact oversize tolerances. Restores factory compression, oil control, and engine performance.',
    null,
    array[
      'Bore capacity up to 140mm',
      'Cross-hatch cylinder honing included',
      'Block inspection & deck flatness check'
    ],
    4500.00,
    'block',
    '/images/service-reboring.jpg',
    1,
    true
  ),
  (
    '02',
    'crankshaft-grinding',
    'Crank Shaft Grinding',
    'Precision Grinding',
    'Accurate grinding & polishing to factory OEM specifications.',
    'Regrind main and connecting-rod crank journals to exact OEM dimensions for smooth oil clearance and long engine life.',
    null,
    array[
      'All car, SUV & commercial diesel models',
      'Undersize grinding up to -0.50mm / -0.75mm',
      'Micrometer journal measurement report'
    ],
    3800.00,
    'crankshaft',
    '/images/service-crank-grinding.jpg',
    2,
    true
  ),
  (
    '03',
    'crank-polish',
    'Crank Polish',
    'Micro-Finish Polishing',
    'Journal polishing & finishing for longer bearing and engine life.',
    'Fine micro-polishing to remove light surface wear, scoring, and chatter marks while restoring a smooth mirror-bearing finish.',
    null,
    array[
      'Mirror-grade Ra surface finish',
      'Removes light scoring & oxidation',
      'Ideal for standard-size journals'
    ],
    1500.00,
    'crankshaft',
    '/images/service-crank-polish.jpg',
    3,
    true
  ),
  (
    '04',
    'crack-checking',
    'Crack Checking',
    'Magnetic Particle & Dye Penetrant Testing',
    'Magnetic particle & dye penetrant non-destructive inspection.',
    'Non-destructive magnetic particle and UV fluorescent inspection to detect hairline stress fractures in critical cast-iron and alloy components before assembly.',
    'MAGNETIC PARTICLE',
    array[
      'Engine blocks & cylinder heads',
      'Crankshafts & connecting rods',
      'Rods, pistons & bearing caps',
      'Detailed inspection pass report'
    ],
    1200.00,
    'part',
    '/images/service-crack-checking.jpg',
    4,
    true
  ),
  (
    '05',
    'welding-fabrication',
    'Welding & Fabrication',
    'Custom Fabrication & Engine Repair',
    'Aluminium & cast iron repair by certified industrial welders.',
    'Strong, stress-relieved TIG & MIG welds and custom metal fabrication for cracked engine blocks, cylinder heads, manifolds, brackets, and structural mounts.',
    'MIG / TIG WELDING',
    array[
      'Precision MIG & TIG welding',
      'Cast iron, alloy & aluminium repair',
      'Custom engine brackets & mounts',
      'Pre-heated structural block repairs'
    ],
    1800.00,
    'job',
    '/images/service-welding.jpg',
    5,
    true
  ),
  (
    '06',
    'cylinder-head-overhaul',
    'Cylinder Head Overhaul',
    'Surface Skimming & Valve Seat Cutting',
    'Expert valve seat grinding, pressure testing & head resurfacing.',
    'Complete cylinder head reconditioning including CNC deck skimming, valve guide replacement, multi-angle valve seat cutting, and hot pressure leak testing.',
    'OEM HEAD REBUILD',
    array[
      'Precision CNC head resurfacing',
      'Valve seat cutting & vacuum sealing',
      'Guide replacement & pressure test',
      'Ready-to-bolt assembly finish'
    ],
    3200.00,
    'head',
    '/images/workshop-hero.jpg',
    6,
    true
  )
on conflict (slug) do nothing;

insert into public.workshop_gallery (
  title,
  category,
  description,
  machine_spec,
  badge,
  image_url,
  sort_order,
  is_featured
) values
  (
    'Crankshaft Grinding',
    'Grinding',
    'Precision machining with heavy-duty cylindrical grinding technology for flawless journal geometry and exact OEM oil-clearance tolerance.',
    'Capacity up to 1200mm length • ±0.002mm concentricity',
    'LIVE FROM OUR WORKSHOP',
    '/images/workshop-crank.jpg',
    1,
    true
  ),
  (
    'CNC Cylinder Block Reboring',
    'Engine Reboring',
    'Vertical CNC cylinder boring and diamond cross-hatch honing for passenger cars, SUVs, and heavy commercial diesel blocks.',
    'Bore range 45mm – 140mm • ±0.001mm roundness',
    'CNC PRECISION BORING',
    '/images/service-reboring.jpg',
    2,
    true
  ),
  (
    'Micro-Finish Crank Polishing',
    'Polishing',
    'Final-stage precision journal polishing to achieve mirror bearing smoothness and eliminate friction hot-spots.',
    'Surface roughness < 0.2 Ra • All journals measured',
    'MICRO-FINISH',
    '/images/service-crank-polish.jpg',
    3,
    true
  ),
  (
    'UV Magnetic Particle Crack Detection',
    'Inspection',
    'Fluorescent non-destructive testing on cylinder heads, blocks, and forged steel crankshafts to guarantee zero hidden fractures.',
    'UV-A Wet Fluorescent MPI • Certified inspection',
    'MAGNETIC PARTICLE',
    '/images/service-crack-checking.jpg',
    4,
    true
  ),
  (
    'Cast Iron & Aluminium TIG Welding',
    'Welding',
    'Controlled pre-heat cast-iron and aluminium TIG/MIG welding for cracked water jackets, lugs, and custom workshop fabrication.',
    'AC/DC Pulse TIG & MIG • Post-weld machining',
    'MIG / TIG WELDING',
    '/images/service-welding.jpg',
    5,
    true
  ),
  (
    'Complete Engine Machine Bay',
    'Machine Shop',
    'Inside Sri Rajyalakshmi Automobiles — equipped with calibrated CNC boring bars, hydraulic presses, and micrometer inspection benches.',
    'ISO 9001:2015 Process Standards • 25+ Years Expertise',
    'ISO CERTIFIED BAY',
    '/images/workshop-hero.jpg',
    6,
    true
  )
on conflict do nothing;
