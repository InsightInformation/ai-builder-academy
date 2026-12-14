import type { Module } from "../types";
import { img, checklist, code, example, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, warn } from "../h";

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
            goals(["Model your app's data as tables, columns and rows", "Link data to its owner with relations", "Choose sensible column types"]),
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
            img("m05-supabase-table.png", "The bookings table in Supabase's Table Editor. The user_id column (highlighted) links each booking to the person who made it."),
            example("A habit tracker has three tables: <b>users</b>; <b>habits</b> (each with a user_id); <b>check_ins</b> (each with a habit_id and date). Relations connect them: user → habits → check-ins."),
            tip("Describe your data in plain English and let the AI design the tables: \"Design Supabase tables for [idea]. Each user owns their [things]. Give me the SQL.\""),
            mistakes([
              ["Storing everything in one giant table.", "Separate things (users, bookings, payments) into their own tables."],
              ["Forgetting the owner column.", "Every row a user creates needs their user_id."],
            ]),
            h("Column types you'll actually use"),
            table(["Type", "Use it for", "Example"], [["text", "Names, notes, emails", "\"Rex\""], ["integer / numeric", "Counts and money in cents", "4500 (= $45.00)"], ["boolean", "Yes/no flags", "paid = true"], ["timestamptz", "Dates and times with time zone", "2026-12-14 09:00"], ["uuid", "IDs and links to other rows", "user_id"]]),
            tip("Store money as whole cents (an integer), not decimals. It avoids rounding errors that show up as \"$44.999999\"."),
            exercise("model your data", ["List every \"thing\" your Project 2 app stores (for bookings: profiles, bookings).", "For each, list its columns with a type from the table above.", "Add a <code>user_id</code> column to anything that belongs to a person.", "Ask Claude: <i>\"Review this data model for a beginner app. What's missing or risky?\"</i> and apply its fixes."], "15 min"),
            checklist(["Every table has an id and created_at", "Anything owned by a person has user_id", "Money is stored in cents"]),
            takeaways([
              "Tables hold rows; columns hold facts; ids are unique.",
              "A relation (like user_id) links rows across tables.",
              "Every user-created row stores who owns it.",
            ]),
          ),
          q: { q: "Your bookings table needs to show who made each booking. What's the right design?", o: ["Store the person's name as text in each booking", "Add a user_id column that points to the user's row", "Create a separate bookings table for every user", "Keep bookings in the browser so each person has their own"], a: 1, w: "A user_id relation links each booking to exactly one account, and it's what security rules use to keep data private." },
        },
        {
          t: "Connect Supabase",
          b: join(
            lead("Supabase gives you a database, user logins and file storage in one service, with a free tier. In this lesson you'll connect your app and watch real rows appear."),
            goals(["Create a Supabase project and your first table", "Connect your app safely with environment variables", "Prove data is really being saved"]),
            h("Step 1: Create the project"),
            steps([
              "Sign up at supabase.com and click <b>New project</b>.",
              "Name it, set a strong database password (save it in a password manager), pick the region closest to your users.",
              "Wait about a minute while it sets up.",
            ]),
            h("Step 2: Create your table"),
            p("Open <b>SQL Editor → New query</b>, paste the schema from the Project 2 starter (<code>supabase/schema.sql</code>), and click <b>Run</b>. You should see \"Success. No rows returned.\""),
            img("m05-supabase-sql.png", "The starter schema pasted into SQL Editor. Click Run (top right) and look for \"Success. No rows returned.\""),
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
            img("m05-supabase-rows.png", "Saved bookings appear in Table Editor → bookings. If your app says \"Saved!\" but nothing shows up here, the data never arrived."),
            note("Older tutorials call the publishable key the \"anon key\" and the secret key the \"service_role key\". Same idea, new names."),
            h("Which key goes where"),
            table(["Key", "Where it goes", "Why"], [["Project URL", "<code>NEXT_PUBLIC_SUPABASE_URL</code>", "Safe to be public"], ["Publishable (anon) key", "<code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>", "Safe to be public; RLS protects data"], ["Secret (service role) key", "Server-only variable, never <code>NEXT_PUBLIC_</code>", "Bypasses all security rules"]]),
            exercise("save your first row", ["Create the Supabase project and table from this lesson.", "Put the URL and publishable key in <code>.env.local</code>, then restart <code>npm run dev</code>.", "Add an item through your app's form.", "Open Supabase → Table Editor and find the exact row you just created."], "25 min"),
            checklist(["A row created in your app appears in the Table Editor", "Keys live in .env.local, not in code", "The secret key is not used anywhere in frontend code"]),
            takeaways([
              "Supabase = database + logins + storage.",
              "Project URL and publishable key go in .env.local.",
              "The secret key is server-only, never in frontend code.",
            ]),
          ),
          q: { q: "Your form says \"Saved!\" but the Supabase Table Editor is empty. What's the most useful first check?", o: ["Ask the AI if the save code looks correct", "Open the browser's Network tab and check the request's status", "Delete the table and create it again", "Wait a few hours for the database to sync"], a: 1, w: "The Network tab shows whether the request reached Supabase and what it answered, such as a 401 or 403. That tells you exactly which step failed." },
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
            goals(["Add email sign-up and login with Supabase Auth", "Configure redirect URLs so confirmation links work", "Test the full account cycle like a real user"]),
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
            img("m05-supabase-urls.png", "Authentication → URL Configuration: your live address as the Site URL, plus both redirect URLs (localhost for testing, your live site for real users)."),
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
            h("The session, in plain English"),
            p("When someone logs in, Supabase gives their browser a signed <b>session token</b>. Every request your app makes carries it, so the backend knows who's asking. Logging out deletes the token. That's why a refreshed page should keep you logged in, and why the token is what security rules check."),
            exercise("test the account cycle", ["Sign up with a real email address you can check.", "Click the confirmation email link. Confirm it opens your app, not localhost on someone else's machine.", "Log out, log in again, refresh the page. You should stay logged in.", "Try a wrong password. Confirm you see a clear error message."], "20 min"),
            checklist(["Confirmation emails open your live site", "Refreshing keeps you logged in", "Wrong passwords show a clear message"]),
            takeaways([
              "Supabase Auth handles passwords, emails and sessions.",
              "Set Site URL and Redirect URLs or confirmation links break.",
              "Every row a user creates saves their user_id.",
            ]),
          ),
          q: { q: "Users click the confirmation email and land on \"localhost refused to connect\". What's wrong?", o: ["The user's email app blocks links from new senders", "Supabase's Site URL is still set to localhost", "The database ran out of space for new users", "The user typed their password incorrectly"], a: 1, w: "Supabase builds email links from the Site URL. Set it to your live domain and add your redirect URLs." },
        },
        {
          t: "Row-level security",
          b: join(
            lead("This is the most important security lesson in the course. Without it, any logged-in user could read, or delete, every other user's data. With it, the database itself enforces privacy."),
            goals(["Understand why apps without RLS leak data", "Turn on RLS with owner-only policies", "Prove privacy with the two-account test"]),
            h("The problem"),
            p("Your publishable key is in the browser, by design. Anyone can find it. If your tables have no rules, someone could use that key to ask for <i>every</i> booking, not just their own."),
            h("The fix: row-level security (RLS)"),
            p("RLS is a rule attached to a table that says, for example: <b>users can only see and change rows where user_id equals their own id</b>. Because the database enforces it, no frontend trick can get around it."),
            code(`alter table public.bookings enable row level security;

create policy "Users read own bookings" on public.bookings
  for select using (auth.uid() = user_id);

create policy "Users create own bookings" on public.bookings
  for insert with check (auth.uid() = user_id);`, "RLS policies (SQL)"),
            img("m05-supabase-rls.png", "Database → Policies. A \"Disable RLS\" button means RLS is ON. Each policy says what it allows: SELECT is reading, INSERT is creating."),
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
            h("What a policy says"),
            code("-- Users can only read their own bookings\ncreate policy \"own bookings\" on bookings\n  for select using (auth.uid() = user_id);", "Example policy (SQL)"),
            p("Read it as: <i>a row is visible only when the logged-in user's id equals the row's user_id.</i> You need one policy per action you allow (select, insert, update, delete). No policy means no access, which is the safe default."),
            exercise("run the two-account test", ["Turn on RLS for every table that holds user data, with owner-only policies.", "In a normal window, log in as account A and create a booking.", "In a private window, log in as account B. Confirm A's booking is invisible.", "As B, try to load A's booking by its ID (ask the AI how). Confirm it's refused."], "25 min"),
            checklist(["RLS is on for every table with user data", "Account B can't see or change account A's rows", "Your app still works normally for each user"]),
            takeaways([
              "RLS makes the database enforce who can see which rows.",
              "Policies usually compare auth.uid() to user_id.",
              "Always run the two-account test before launch.",
            ]),
          ),
          q: { q: "RLS is on for the bookings table but there are no policies yet. What can logged-in users do with it?", o: ["Read and write every row until policies are added", "Nothing: with no policies, all access is denied", "Read rows but not write or delete any of them", "Only read rows that they created themselves"], a: 1, w: "With RLS on, access is denied unless a policy allows it. That's why you add owner-only policies for each action you want to allow." },
        },
      ],
    },
  ],
  x: [
    { q: "In a database table, each row is:", o: ["One item", "One type of fact", "One table setting", "One user's whole account"], a: 0 },
    { q: "What is a relation?", o: ["A column pointing to a row in another table", "A login that connects two user accounts", "A setting that links your domain to a host", "A copy of a table kept as a backup"], a: 0 },
    { q: "How should you store a $45.00 price?", o: ["As 4500 cents in an integer column", "As the text \"$45.00\"", "As 45.0 in a decimal text field", "In the user's browser only"], a: 0 },
    { q: "Which Supabase key must never be in frontend code?", o: ["The publishable key", "The secret key", "The project URL", "The anon key"], a: 1 },
    { q: "After editing .env.local you should:", o: ["Restart npm run dev", "Commit it to GitHub", "Delete node_modules", "Clear your browser cache"], a: 0 },
    { q: "Confirmation emails open 'localhost' and fail. What's wrong?", o: ["The Site URL in Supabase is still the default", "The email provider blocks links in new accounts", "The user's browser does not allow email links", "The database has run out of free storage space"], a: 0 },
    { q: "After refreshing the page, a logged-in user should:", o: ["Be asked to log in again", "Stay logged in", "See a fresh empty account", "Get a new confirmation email"], a: 1 },
    { q: "RLS is on with no policies. What happens to requests?", o: ["All access is denied", "All access is allowed", "Only reads are allowed", "Only admins are blocked"], a: 0 },
    { q: "Why test with two accounts?", o: ["To prove one user can't see another's data", "To check the app works on two browsers", "To make sure signups are counted correctly", "To test that payments work for every user"], a: 0 },
    { q: "What's the best proof your app saves data?", o: ["The AI confirms the save feature is finished", "Rows appear in the Supabase table editor", "The form shows a success message after saving", "No one has reported an error for a week"], a: 1 },
  ],
};

export default m05;
