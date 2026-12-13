import type { Module } from "../types";
import { code, example, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, warn } from "../h";

const m05: Module = {
  t: "Data and accounts",
  s: "Add a real database, logins and per-user data with Supabase.",
  ch: [
    {
      t: "Databases",
      pg: [
        {
          t: "Tables, rows and relations",
          b: join(
            lead("A database is where your app remembers things, on a server, so data follows the user to any device. If you've used a spreadsheet, you already understand most of it."),
            h("Spreadsheet → database"),
            table(
              ["Spreadsheet", "Database", "Example"],
              [
                ["A sheet (tab)", "A <b>table</b>", "bookings"],
                ["A row", "A <b>row</b> (one item)", "One booking"],
                ["A column", "A <b>column</b> (one fact about it)", "date, time, status"],
                ["A row number", "An <b>id</b> (unique, never reused)", "8f2c…"],
              ],
            ),
            h("A real table"),
            table(
              ["Column", "Type", "Meaning"],
              [
                ["id", "uuid", "Unique ID for each booking"],
                ["user_id", "uuid", "Who made it (points to the users table)"],
                ["service", "text", "e.g. 30-minute walk"],
                ["date", "date", "When"],
                ["status", "text", "pending, confirmed or cancelled"],
                ["created_at", "timestamp", "When the row was created"],
              ],
            ),
            h("Relations"),
            p("The <code>user_id</code> column is a <b>relation</b>: it points to a row in another table. That's how one user can own many bookings, and how the app knows whose booking is whose. Most apps are just a handful of tables connected this way."),
            shot("Supabase table editor showing the bookings table with user_id"),
            example("A habit tracker has three tables: <b>users</b>; <b>habits</b> (each with a user_id); <b>check_ins</b> (each with a habit_id and date). Relations connect them: user → habits → check-ins."),
            tip("Describe your data in plain English and let the AI design the tables: \"Design Supabase tables for [idea]. Each user owns their [things]. Give me the SQL.\""),
            mistakes([
              ["Storing everything in one giant table.", "Separate things (users, bookings, payments) into their own tables."],
              ["Forgetting the owner column.", "Every row a user creates needs their user_id."],
            ]),
            takeaways([
              "Tables hold rows; columns hold facts; ids are unique.",
              "A relation (like user_id) links rows across tables.",
              "Every user-created row stores who owns it.",
            ]),
          ),
          q: { q: "In a bookings table, what links each booking to the person who made it?", o: ["A created_at column showing when the booking was made", "A user_id column pointing to the users table", "A name column where the person types their name", "A separate bookings table for each person"], a: 1, w: "A column that points to another table's row is a relation." },
        },
        {
          t: "Connect Supabase",
          b: join(
            lead("Supabase gives you a database, user logins and file storage in one service, with a free tier. In this lesson you'll connect your app and watch real rows appear."),
            h("Step 1: Create the project"),
            steps([
              "Sign up at supabase.com and click <b>New project</b>.",
              "Name it, set a strong database password (save it in a password manager), pick the region closest to your users.",
              "Wait about a minute while it sets up.",
            ]),
            h("Step 2: Create your table"),
            p("Open <b>SQL Editor → New query</b>, paste the schema from the Project 2 starter (<code>supabase/schema.sql</code>), and click <b>Run</b>. You should see \"Success. No rows returned.\""),
            shot("Supabase SQL editor after running the schema"),
            h("Step 3: Get your keys"),
            p("Click the green <b>Connect</b> button (or Settings → API Keys). You need two values for this project:"),
            table(
              ["Supabase shows", "Put it in .env.local as", "Safe to expose?"],
              [
                ["Project URL", "<code>NEXT_PUBLIC_SUPABASE_URL</code>", "Yes"],
                ["Publishable key (<code>sb_publishable_…</code>)", "<code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>", "Yes, with RLS on (next chapter)"],
              ],
            ),
            code(`NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...`, ".env.local"),
            warn("Supabase also shows a <b>secret key</b> (<code>sb_secret_…</code>). It bypasses all security rules. Never put it in frontend code or anything starting with <code>NEXT_PUBLIC_</code>. It's only for server code."),
            h("Step 4: Connect the app"),
            code(`Connect this app to Supabase using the values in .env.local
(install @supabase/supabase-js). When the user submits the booking form,
insert a row into the bookings table. Show a friendly error if it fails.`, "Prompt"),
            p("Restart <code>npm run dev</code> (env files are read at startup), submit the form, then open Supabase's <b>Table Editor</b>. Your row is there. Seeing data land is the best proof it works."),
            shot("A new row appearing in the Supabase table editor"),
            note("Older tutorials call the publishable key the \"anon key\" and the secret key the \"service_role key\". Same idea, new names."),
            takeaways([
              "Supabase = database + logins + storage.",
              "Project URL and publishable key go in .env.local.",
              "The secret key is server-only, never in frontend code.",
            ]),
          ),
          q: { q: "Where do the Supabase URL and key belong?", o: ["Hard-coded in a component", "In .env.local", "In the README", "In a comment at the top of the page"], a: 1, w: "Environment files keep configuration out of your code and out of GitHub." },
        },
      ],
    },
    {
      t: "Accounts and security",
      pg: [
        {
          t: "Sign-up and login",
          b: join(
            lead("Accounts turn a tool into a product: each person gets their own data, on any device. Supabase handles the hard parts: passwords, confirmation emails and sessions."),
            h("Add authentication"),
            code(`Add email + password sign-up and login with Supabase Auth.
- Show the login form when logged out, the app when logged in.
- Users stay logged in after refreshing.
- Show clear errors for wrong passwords and short passwords.
- Add a log out button.
- Every new booking saves the logged-in user's id in user_id.`, "Prompt"),
            h("Set the redirect URLs"),
            p("Confirmation emails link back to your site. Tell Supabase where your site lives:"),
            steps([
              "Supabase → <b>Authentication → URL Configuration</b>.",
              "<b>Site URL:</b> your live address (e.g. <code>https://yourapp.vercel.app</code>).",
              "<b>Redirect URLs:</b> add <code>http://localhost:3000/**</code> and <code>https://yourapp.vercel.app/**</code>.",
            ]),
            warn("If confirmation links open \"localhost\" and fail, the Site URL is still the default. Fix it here."),
            shot("Supabase URL Configuration with Site URL and redirect URLs filled in"),
            h("Test the full cycle yourself"),
            table(
              ["Test", "Expected"],
              [
                ["Sign up with a new email", "\"Check your email\" message"],
                ["Click the confirmation link", "Lands on your app, logged in"],
                ["Log out, log back in", "Your data is still there"],
                ["Wrong password", "Clear error, no crash"],
                ["Refresh the page", "Still logged in"],
                ["Open on your phone and log in", "Same data as your computer"],
              ],
            ),
            tip("During development you can turn off \"Confirm email\" (Authentication → Sign In / Providers → Email) to test faster. Turn it back on before launch."),
            takeaways([
              "Supabase Auth handles passwords, emails and sessions.",
              "Set Site URL and Redirect URLs or confirmation links break.",
              "Every row a user creates saves their user_id.",
            ]),
          ),
          q: { q: "After refreshing the page, a logged-in user should:", o: ["Be asked to log in again", "Stay logged in", "See a fresh empty account", "Get a new confirmation email"], a: 1, w: "Sessions should survive a refresh; if not, the login flow is incomplete." },
        },
        {
          t: "Row-level security",
          b: join(
            lead("This is the most important security lesson in the course. Without it, any logged-in user could read, or delete, every other user's data. With it, the database itself enforces privacy."),
            h("The problem"),
            p("Your publishable key is in the browser, by design. Anyone can find it. If your tables have no rules, someone could use that key to ask for <i>every</i> booking, not just their own."),
            h("The fix: row-level security (RLS)"),
            p("RLS is a rule attached to a table that says, for example: <b>users can only see and change rows where user_id equals their own id</b>. Because the database enforces it, no frontend trick can get around it."),
            code(`alter table public.bookings enable row level security;

create policy "Users read own bookings" on public.bookings
  for select using (auth.uid() = user_id);

create policy "Users create own bookings" on public.bookings
  for insert with check (auth.uid() = user_id);`, "RLS policies (SQL)"),
            shot("Supabase table editor showing RLS enabled and the policies list"),
            h("Prove it: the two-account test"),
            steps([
              "Sign up as <b>account A</b> and create two bookings.",
              "Log out. Sign up as <b>account B</b>.",
              "Confirm B sees <b>none</b> of A's bookings.",
              "Create a booking as B, log back in as A, and confirm A doesn't see it.",
            ]),
            warn("This test is required before any app with accounts goes live. If B can see A's data, stop and fix RLS before anything else."),
            example("Real breaches often come from exactly this mistake: a table left without rules, readable by anyone with the public key."),
            mistakes([
              ["RLS on, but no policies.", "Then nobody can read anything. Add select/insert/update/delete policies."],
              ["Using the secret key in the browser to \"fix\" a permission error.", "Never. Fix the policy instead."],
            ]),
            note("Supabase shows a warning badge on tables without RLS. Treat it like a smoke alarm."),
            takeaways([
              "RLS makes the database enforce who can see which rows.",
              "Policies usually compare auth.uid() to user_id.",
              "Always run the two-account test before launch.",
            ]),
          ),
          q: { q: "What does row-level security prevent?", o: ["Pages loading slowly when many users are online", "Users reading or changing other users' data", "Hackers guessing a user's password by trying many times", "Your site going down when a deploy fails"], a: 1, w: "RLS enforces data ownership in the database itself, where the frontend can't bypass it." },
        },
      ],
    },
  ],
  x: [
    { q: "In a database table, each row is:", o: ["One item", "One type of fact", "One table setting", "One user's whole account"], a: 0 },
    { q: "What is a relation?", o: ["A column pointing to a row in another table", "A login that connects two user accounts", "A setting that links your domain to a host", "A copy of a table kept as a backup"], a: 0 },
    { q: "Which Supabase key must never be in frontend code?", o: ["The publishable key", "The secret key", "The project URL", "The anon key"], a: 1 },
    { q: "Confirmation emails open 'localhost' and fail. What's wrong?", o: ["The Site URL in Supabase is still the default", "The email provider blocks links in new accounts", "The user's browser does not allow email links", "The database has run out of free storage space"], a: 0 },
    { q: "Why test with two accounts?", o: ["To prove one user can't see another's data", "To check the app works on two browsers", "To make sure signups are counted correctly", "To test that payments work for every user"], a: 0 },
    { q: "RLS should be turned on for:", o: ["Every table holding user data", "Only the users table", "Only tables with payments", "Only tables you plan to make public"], a: 0 },
    { q: "What's the best proof your app saves data?", o: ["The AI confirms the save feature is finished", "Rows appear in the Supabase table editor", "The form shows a success message after saving", "No one has reported an error for a week"], a: 1 },
    { q: "After editing .env.local you should:", o: ["Restart npm run dev", "Commit it to GitHub", "Delete node_modules", "Clear your browser cache"], a: 0 },
  ],
};

export default m05;
