# AI Builder Academy — the website

Live course site: landing page, free accounts, Module 0 free, Stripe checkout for the full course, saved progress, server-graded unit tests (75% to advance), and certificates anyone can verify at `/verify/<ID>`.

Stack: Next.js · Supabase (accounts + database) · Stripe (payments) · Vercel (hosting). All have free tiers to start.

---

## Go live in about 1 hour

### 1. Supabase (15 min)
1. Create a project at supabase.com.
2. **SQL Editor → New query →** paste `supabase/schema.sql` → **Run**.
3. **Authentication → URL Configuration:** set Site URL to your domain (later) and add `http://localhost:3000/**` and `https://YOUR-DOMAIN/**` to Redirect URLs.
4. **Settings → API:** copy the Project URL, the `anon` key and the `service_role` key.

### 2. Stripe (15 min, test mode first)
1. **Product catalog → Add product:** "AI Builder Academy — Full access", one-time price. Copy the **price ID** (`price_…`).
2. **Developers → API keys:** copy the secret key (`sk_test_…`).
3. Webhook comes in step 4, after you have a live URL.

### 3. Run it on your computer (10 min)
```bash
npm install
cp .env.example .env.local    # paste your keys
npm run dev                   # open http://localhost:3000
```
Put your own email in `ADMIN_EMAILS` to unlock every module for reviewing.

### 4. Deploy to Vercel (15 min)
1. Push this folder to a **private** GitHub repo.
2. Vercel → **Add New Project** → import it.
3. Add every variable from `.env.example` in **Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your live URL).
4. Deploy. Then in Stripe: **Developers → Webhooks → Add endpoint** → `https://YOUR-DOMAIN/api/stripe-webhook`, event `checkout.session.completed`. Copy the signing secret into `STRIPE_WEBHOOK_SECRET` on Vercel and redeploy.
5. **Domains:** add your domain in Vercel and follow the DNS steps.

### 5. Test before launch
- [ ] Sign up with a new email, confirm, land on Module 0
- [ ] Finish Module 0 pages, pass the unit test, refresh: progress is still there
- [ ] Module 1 shows "Enroll"; checkout with card `4242 4242 4242 4242`, any future date, any CVC
- [ ] After paying, Modules 1+ unlock (may take a few seconds)
- [ ] A second account can't see the first account's progress
- [ ] Switch Stripe to **live** keys and a live price, redeploy, buy once with a real card, refund yourself

---

## Editing lessons
All lesson text, knowledge checks and unit tests live in `lib/content.ts`.
- Each page: `t` title, `b` HTML body, `q` knowledge check (`a` = index of the right option, `w` = explanation).
- Each module's `x` = unit test questions. Answers stay on the server; students never see them until graded.

**Adding screenshots:** save images in `public/lessons/` named like `m05-l04-1.png`, then add to a page body:
`<figure><img src="/lessons/m05-l04-1.png" alt="Supabase RLS policy editor"><figcaption>Step 3: add the policy</figcaption></figure>`

**Adding a video:** upload to YouTube (unlisted) or Vimeo and paste the embed `<iframe>` into the module's first page body.

## How the pieces fit
| Path | Does |
|---|---|
| `app/page.tsx` | Landing page |
| `app/login` | Free sign-up and log in |
| `app/learn` → `components/CourseApp.tsx` | Course reader, progress meter, unit tests |
| `app/api/course` | Sends lessons (locks paid modules, strips test answers) |
| `app/api/test` | Grades unit tests, enforces 75% and module order, issues certificates |
| `app/api/checkout` + `app/api/stripe-webhook` | Payment and unlocking |
| `app/certificate`, `app/verify/[id]` | Student certificate and public verification |
| `supabase/schema.sql` | Tables + row-level security |
