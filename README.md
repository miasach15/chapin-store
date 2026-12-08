# Chapin Store

Preorders, limited drops, idea voting, and a manager dashboard for the Chapin School store.
A plain HTML/JS site (no build step) hosted on Vercel, with Supabase for sign-in and data.

## Who can do what
- **Anyone:** browse the shop.
- **Signed in with an @chapin.edu email:** save a preorder, see their pickup code and order status, post and vote on ideas.
- **Managers** (listed in the `staff` table): see every order, mark payments and pickups, run inventory.
- **Owner:** everything managers can do, plus store settings and launching drops.

These rules are enforced by the database (Supabase row level security), not just hidden in the page.

## Setup

### 1. Supabase
1. Create a project at supabase.com (free plan is fine).
2. Open `supabase/schema.sql`, change the emails at the bottom to yours (owner) and your managers', then paste the whole file into **SQL Editor > New query > Run**.
3. In **Project Settings > API**, copy the **Project URL** and the **anon public** key into `config.js`. Never use the `service_role` key.
4. In **Authentication > URL Configuration**, set **Site URL** to your live address (for example `https://chapinstore.club`) and add it under **Redirect URLs**.
5. Sign-in options (pick at least one):
   - **Email link:** on by default, but Supabase's built-in email only sends a few messages per hour. For real use, add your own email sender under **Authentication > Emails > SMTP** (for example Resend, free tier).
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
