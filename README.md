# Sri Rajyalakshmi Automobiles

Precision Engine Machine Shop & Rebuild Specialists — Autonagar, Vijayawada (`16°30'09.4"N 80°40'27.4"E`).

- **Mobile / WhatsApp:** `+91 93921 21391`
- **Services:** Engine Reboring, Crank Shaft Grinding, Crank Polish, Magnetic Particle Crack Checking, MIG/TIG Welding & Fabrication, Cylinder Head Overhaul
- **Backend:** Supabase PostgreSQL (`supabase/schema.sql`)
- **Developed by:** Thirumani IT Solutions

## Deployment

- **GitHub Pages:** Root [`index.html`](./index.html) and [`favicon.svg`](./favicon.svg) work directly on GitHub Pages with live Supabase integration.
- **Next.js Local Development:**
  ```powershell
  npm install
  npm run dev
  ```

## Supabase Database Setup

Open **Supabase Dashboard → SQL Editor**, paste the contents of `supabase/schema.sql`, and click **Run** to create the `services`, `bookings`, `workshop_gallery`, and `contact_messages` tables with Row Level Security (RLS).
