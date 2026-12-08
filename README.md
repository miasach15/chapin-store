# Chapin Store

Preorders, limited drops, idea voting, and a manager dashboard for the Chapin School store.
A plain HTML/JS site (no build step) hosted on Vercel, with Supabase for sign-in and data.

## Who can do what
- **Shoppers (no sign-in):** browse, save a preorder, see their pickup code and order status, post and vote on ideas.
  Behind the scenes each browser gets an invisible anonymous Supabase session, so a shopper's order stays tied to that browser.
- **Managers** (listed in the `staff` table): see every order, mark payments and pickups, run inventory.
- **Owner:** everything managers can do, plus store settings and launching drops.

These rules are enforced by the database (Supabase row level security), not just hidden in the page.

## Setup

### 1. Supabase
1. Create a project at supabase.com (free plan is fine).
2. Paste the whole of `supabase/schema.sql` into **SQL Editor > New query > Run**. Then run one more query to make yourself the owner:
   ```sql
   insert into public.staff (email, role) values ('your@email.com', 'owner');
   ```
3. In **Authentication > Sign In / Providers**, turn on **Allow anonymous sign-ins** (this is what lets shoppers order without signing in).
4. In **Project Settings > API**, copy the **Project URL** and the **anon public** key into `config.js`. Never use the `service_role` key.
5. In **Authentication > URL Configuration**, set **Site URL** to your live address (for example `https://chapinstore.club`) and add it under **Redirect URLs**.
6. Staff sign-in options (pick at least one). Only emails in the `staff` table can sign in:
   - **Email link:** on by default, but fine for a few staff, since Supabase's built-in email sends a few messages per hour.
   - **Google:** turn on the Google provider in **Authentication > Providers** (needs a Google Cloud OAuth client). Then keep `googleSignIn: true` in `config.js`; otherwise set it to `false`.

### 2. Vercel
1. Import this GitHub repo at vercel.com/new. Framework preset: **Other**. No build command.
2. Add your domain in **Project > Settings > Domains** and copy the DNS records it shows into your domain registrar.

### Adding or removing managers
Run in the Supabase SQL editor:
```sql
insert into public.staff (email, role) values ('name@chapin.edu', 'manager');
delete from public.staff where email = 'name@chapin.edu';
```

## Good to know
- Shoppers can change or cancel their order only from the same browser they ordered on. Staff can see and manage every order.
- Because shoppers don't sign in, anyone with the link can place an order. Staff can delete fake ones in Supabase (Table Editor > preorders).
