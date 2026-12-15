import type { Module } from "../types";
import { clip, teen, img, checklist, code, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

const m04: Module = {
  t: "Project 1: personal tool",
  s: "Build and deploy a real tool from spec to live link.",
  ch: [
    {
      t: "Build it",
      pg: [
        {
          t: "Pick and spec your tool",
          b: join(
            lead("Your first real app: a tool you'd actually use. You'll take it from an empty folder to a live link using everything from Modules 1 to 3. The reference build is a budget tracker, but you can choose your own."),
            goals(["Choose a first project small enough to finish this week", "Set up a Next.js project with your spec and rules", "Get a reviewed task plan before building"]),
            h("Choose your tool"),
            table(
              ["Idea", "Screens", "What it saves"],
              [
                ["Budget tracker (reference)", "Add · Summary · List", "Income and expenses"],
                ["Workout log", "Log workout · History · Personal bests", "Exercises, sets, weights"],
                ["Invoice generator", "Create invoice · Preview · Saved invoices", "Clients, line items"],
                ["Reading list", "Add book · To read · Finished", "Books, status, rating"],
                ["Bill splitter", "Add bill · People · Who owes who", "Bills, people, shares"],
                ["Meal planner", "Week view · Recipes · Shopping list", "Meals, ingredients"],
              ],
            ),
            note("Rules for Project 1: <b>three screens or fewer</b>, and save data <b>in the browser</b> (no accounts or database yet; that's Module 5)."),
            h("Set up the project"),
            p("Download the course materials (Resources page) and copy <code>project-1-budget-tracker/starter</code> somewhere you keep projects. It contains a ready-made <code>SPEC.md</code> and <code>CLAUDE.md</code>. Building your own idea? Write your spec with the Module 3 interview prompt instead."),
            code(`cd ~/Desktop
npx create-next-app@latest budget-tracker
cd budget-tracker
git init
git add -A && git commit -m "Start"`, "Create the project"),
            p("<code>create-next-app</code> asks <b>Would you like to use the recommended Next.js defaults?</b> Press Enter to choose <b>Yes, use recommended defaults</b>. It takes a minute to install. Then copy <code>SPEC.md</code> and <code>CLAUDE.md</code> into the new <code>budget-tracker</code> folder."),
            img("m04-create-next-app.png", "create-next-app asks one question. Press Enter to accept \"Yes, use recommended defaults\"."),
            h("Get the plan"),
            code(`claude`, "Start Claude Code in the project folder"),
            teen("Open the project folder in VS Code (<b>File → Open Folder</b>), open Copilot Chat in <b>Agent</b> mode, and send the planning prompt below. Mention <code>.github/copilot-instructions.md</code> where it says CLAUDE.md."),
            code(`Read SPEC.md and CLAUDE.md.
Plan the build as a numbered list of small tasks, each testable in 5 minutes.
Don't write code yet.`, "Planning prompt"),
            img("m04-plan.png", "Claude Code's plan for the budget tracker: small numbered tasks, each with a quick test, and nothing built yet. Yours will differ in the details."),
            p("Review the plan. A good one for the budget tracker looks roughly like: 1) layout and page title, 2) add-transaction form, 3) save to browser storage, 4) list of transactions, 5) monthly summary, 6) category bars, 7) delete, 8) month picker, 9) phone layout and polish."),
            tip("If the plan has more than 12 tasks or includes things from \"Out of scope\", tell it to trim the plan to match the spec."),
            h("A good first tool passes three tests"),
            ul(["<b>You'd use it weekly.</b> You'll notice what's wrong because you care.", "<b>One kind of data.</b> Expenses, workouts, recipes, books: one list, a few fields each.", "<b>Three screens or fewer.</b> Add, list, summary. Anything more goes on the later list."]),
            exercise("set up Project 1", ["Choose your tool (or use the budget tracker) and write its SPEC.md using the Module 3 headings.", "Create the project with the command in this lesson and add SPEC.md and CLAUDE.md to it.", "Ask Claude Code for a numbered task plan and save it as PLAN.md.", "Commit everything and push to a new private GitHub repository."], "30 min"),
            checklist(["The project runs with <code>npm run dev</code>", "SPEC.md, CLAUDE.md and PLAN.md are committed", "The plan has no task you can't test in one sentence"]),
            takeaways([
              "Project 1: three screens max, data saved in the browser.",
              "Start from the starter's SPEC.md and CLAUDE.md, or write your own.",
              "Review the AI's plan before any code is written.",
            ]),
          ),
          q: { q: "Which first project is best sized for this module?", o: ["A social network with profiles, posts and messaging", "A workout log with add, list and weekly summary screens", "A marketplace connecting buyers and sellers with payments", "An app that works like Uber for dog walkers in your city"], a: 1, w: "One kind of data and three screens is finishable in a week. The others need accounts, payments or many user types." },
        },
        {
          t: "Build task by task",
          b: join(
            lead("Now the build loop gets real. You'll work through the plan one task at a time, testing and committing as you go. Expect a few things to break; recovering calmly is exactly the skill you're building."),
            goals(["Run the build loop on every task in your plan", "Recover calmly when the AI gets stuck", "Keep a clean commit history you can roll back"]),
            h("Run the app"),
            p("Open a <b>second</b> terminal tab in the project folder (keep Claude Code running in the first) and start the app:"),
            code(`npm run dev`, "Start the app locally"),
            teen("Run <code>npm run dev</code> in VS Code's terminal (<b>Terminal → New Terminal</b>) and keep Copilot Chat open in the side panel. Same loop, one window."),
            p("Open <b>http://localhost:3000</b> in your browser. Leave this running; the page updates automatically as files change."),
            img("m04-two-tabs.png", "Two tabs, one project: Claude Code works in tab 1 while npm run dev keeps the app live in tab 2. Refresh the browser after each change."),
            h("The loop for each task"),
            steps([
              "Tell Claude Code: <i>\"Do task 1 only.\"</i>",
              "Read its summary of what changed.",
              "Test in the browser like a real user. Try to break it: empty fields, huge numbers, refreshing the page.",
              "Something wrong? Report it with what you did, expected and saw.",
              "Works? Commit: <i>\"Commit this with a clear message.\"</i>",
              "Next task.",
            ]),
            h("Writing good bug reports"),
            code(`Bug: I added an expense of 12.50 for Food, then refreshed the page.
Expected: the expense is still in the list.
Actual: the list is empty.
Find the cause before changing code.`, "Example bug report"),
            img("m04-budget-tracker.png", "The budget tracker running at localhost:3000: adding a transaction updates the summary, the category bars and the list."),
            h("When the AI gets stuck"),
            table(
              ["Sign", "What to do"],
              [
                ["Same error after 2 fixes", "Ask for a diagnosis first: \"List 3 possible causes and how to test each.\""],
                ["Things that worked now broken", "Roll back: \"Revert to the last commit.\" Then try a smaller step."],
                ["It changes unrelated files", "\"Undo that. Only change the summary component.\""],
              ],
            ),
            warn("Don't let a broken state pile up. If you're three tasks into a mess, going back to the last good commit is faster than untangling it."),
            mistakes([
              ["Testing only the happy path.", "Try empty, wrong and extreme inputs every time."],
              ["Not refreshing.", "Refresh after saving data to confirm it actually persists."],
            ]),
            note("Compare with <code>project-1-budget-tracker/finished</code> in the course materials if you're stuck for more than 15 minutes. Try first; that's where learning happens."),
            h("Your recovery ladder"),
            steps(["<b>Describe it better:</b> send a three-part bug report with the exact error text.", "<b>Ask for a diagnosis, not a fix:</b> <i>\"Don't change code yet. Explain what's causing this.\"</i>", "<b>Shrink the task:</b> ask for just the smallest piece that would prove progress.", "<b>Roll back:</b> <code>git restore .</code> to your last commit and try a smaller step.", "<b>Fresh session:</b> exit and restart Claude Code so it isn't stuck on its own earlier guesses."]),
            exercise("build your first five tasks", ["Work through tasks 1–5 of PLAN.md, one at a time.", "After each: test it in the browser, run <code>npm run build</code>, then commit with a clear message.", "When something breaks, use the recovery ladder in order. Note which rung fixed it.", "Check <code>git log --oneline</code> shows one commit per task."], "60–90 min"),
            checklist(["Tasks 1–5 work in the browser", "One commit per task with a clear message", "<code>npm run build</code> passes"]),
            takeaways([
              "Run npm run dev in a second tab and keep the browser open.",
              "One task → test (including bad inputs) → commit.",
              "Roll back instead of piling fixes on a broken state.",
            ]),
          ),
          q: { q: "The AI has tried four fixes and the error keeps coming back. What's the best next step?", o: ["Ask for a fifth fix with more detail about the error", "Roll back to your last commit and ask for a diagnosis first", "Delete the file that has the error and start that page over", "Copy the error into a search engine and paste the first answer"], a: 1, w: "Repeated failed fixes usually stack on each other. A clean rollback plus a diagnosis before any code breaks the loop." },
        },
      ],
    },
    {
      t: "Ship it",
      pg: [
        {
          t: "Deploy to Vercel",
          b: join(
            lead("Your app works on your computer. Now you'll put it on the internet with automatic updates: every time you push to GitHub, the live site updates within a minute."),
            goals(["Make sure your app builds before deploying", "Connect GitHub to Vercel for automatic deploys", "Read and fix a failed deploy"]),
            clip("m04-deploy-to-vercel", "Putting your app online with Vercel"),
            teen("Vercel accounts are for people <b>16 and older</b>. If you're 13 to 15, use <b>Netlify</b> instead (allowed from 13): sign up at <b>netlify.com</b> with your GitHub account, click <b>Add new project → Import an existing project</b>, pick your repo and click <b>Deploy</b>. It detects Next.js the same way and redeploys on every push. Wherever later lessons say Vercel, do the same step in Netlify: environment variables live under <b>Project configuration → Environment variables</b>, and you redeploy from <b>Deploys → Trigger deploy</b>. 16 or 17? Vercel is fine."),
            h("Step 1: Check it builds"),
            code(`npm run build`, "Production build check"),
            p("This creates the version that runs online. If it shows errors, paste them to Claude Code and fix them first; Vercel would fail the same way."),
            h("Step 2: Push to GitHub"),
            steps([
              "On github.com click <b>New repository</b>, name it <code>budget-tracker</code>, keep it Private, no README.",
              "Copy the commands under \"push an existing repository\" and run them in your terminal.",
              "Refresh GitHub to see your code.",
            ]),
            h("Step 3: Import into Vercel"),
            steps([
              "Go to vercel.com and sign up with your GitHub account.",
              "Click <b>Add New → Project</b>.",
              "Find <code>budget-tracker</code> and click <b>Import</b>. You may need to grant Vercel access to the repo.",
              "Leave the detected settings (Framework: Next.js) and click <b>Deploy</b>.",
              "After about a minute, click the preview to open your live site.",
            ]),
            img("m04-vercel-import.png", "Vercel's import screen. It detects Next.js for you: leave the settings as they are and click Deploy."),
            img("m04-vercel-deployed.png", "Deployed in about 20 seconds. Click Visit to open your live link, then copy it from the address bar to share."),
            h("Step 4: Watch auto-deploy"),
            p("Make a small change (e.g. the page title), commit, and push. Open Vercel's <b>Deployments</b> tab and watch it rebuild. Refresh your site: the change is live."),
            code(`git add -A && git commit -m "Change title" && git push`, "Push an update"),
            h("If the build fails on Vercel"),
            table(
              ["Cause", "Fix"],
              [
                ["Works locally, fails on Vercel", "Copy the build log into Claude Code; often a file wasn't committed"],
                ["Missing environment variable", "Add it in Vercel → Settings → Environment Variables, then redeploy"],
                ["Type errors", "Run npm run build locally, fix, push again"],
              ],
            ),
            tip("Every push also gets a unique preview link in Vercel, which is great for showing a change to someone before it's final."),
            h("Preview vs production"),
            p("Every push to <b>main</b> updates your live (production) site. Vercel also builds <b>preview</b> links for other branches, so you can test risky changes at a separate URL before they reach real users."),
            exercise("go live", ["Run <code>npm run build</code> locally and fix any errors.", "Push to GitHub, import the repo into Vercel and deploy.", "Change one visible word, commit and push. Watch Vercel redeploy and confirm the live site updated.", "Open the live link on your phone and run through every screen."], "20 min"),
            checklist(["Your app has a live .vercel.app link", "Pushing to GitHub updates it automatically", "It works on your phone"]),
            takeaways([
              "Run npm run build locally before deploying.",
              "Vercel + GitHub = every push goes live automatically.",
              "Failed builds: paste the log to the AI.",
            ]),
          ),
          q: { q: "The app works on your computer but the Vercel build fails with \"Module not found\". What's the most likely cause?", o: ["Vercel's servers are temporarily down", "A file wasn't committed and pushed to GitHub", "Your phone's browser blocks the new deploy", "The app needs a custom domain before it can build"], a: 1, w: "Vercel builds from GitHub, not your computer. A file that exists locally but was never committed is a top cause of \"works locally, fails on Vercel\"." },
        },
        {
          t: "Custom domain and polish",
          b: join(
            lead("The difference between a project and a product is often the last 10%: a real web address, a clean first impression, and no rough edges on a phone."),
            goals(["Connect a custom domain (optional)", "Run a professional polish checklist", "Submit a project you'd be proud to show"]),
            h("Add a custom domain (optional, about $10–20 a year)"),
            steps([
              "In Vercel, open your project → <b>Settings → Domains</b>.",
              "Search for a name and buy it there, or enter one you bought elsewhere (Namecheap, Cloudflare).",
              "If bought elsewhere, add the DNS records Vercel shows at your registrar. It can take from minutes to a few hours to work.",
              "Vercel sets up HTTPS (the padlock) automatically.",
            ]),
            img("m04-vercel-domains.png", "After you add a domain, Vercel shows Invalid Configuration until you copy this record (Type, Name, Value) into your registrar's DNS settings. It turns blue once it connects."),
            h("The polish checklist"),
            table(
              ["Check", "How"],
              [
                ["Works on a phone", "Open it on your phone, or narrow your browser to phone width"],
                ["Empty state", "Clear your data. Does a new user see a helpful message, not a blank page?"],
                ["Friendly errors", "Enter bad data. Do messages explain what to do?"],
                ["Page title and icon", "Check the browser tab shows a real name and a favicon"],
                ["Loading", "Nothing flashes or jumps when the page opens"],
                ["Spelling", "Read every word on every screen"],
              ],
            ),
            img("m04-empty-state-phone.png", "A good empty state on a phone: no data yet, so it tells a new user exactly what to do next."),
            code(`Walk through a polish check: phone layout at 360px, empty states,
error messages, page title, favicon. Fix anything that fails and report.`, "Polish prompt"),
            h("Submit your project"),
            p("Add your live link to the project gallery for review. Then take the unit test. You've built and shipped a real app."),
            note("Your data lives in your browser, so if you open the site on another device it'll be empty. That's expected; Module 5 adds accounts and a database so data follows the user."),
            mistakes([
              ["Skipping the empty state.", "It's the first thing every new user sees."],
              ["Never testing on a real phone.", "Simulators miss things; use your actual phone."],
            ]),
            h("First impressions checklist"),
            table(["Check", "Why it matters"], [["Page titles and a favicon", "Tabs and bookmarks look real, not \"Create Next App\""], ["Empty states", "A new user sees guidance, not a blank screen"], ["Error messages in plain English", "\"Enter an amount above 0\" beats \"Invalid input\""], ["Phone layout at 375px", "Most first visits are on phones"]]),
            exercise("polish and submit", ["Go through the polish checklist in this lesson on your live site.", "Ask a friend to use it for 3 minutes without help. Write down where they hesitate.", "Fix the top two problems they hit, then redeploy.", "Submit your live link in the course community."], "30–45 min"),
            checklist(["No default titles or icons remain", "A new user sees helpful empty states", "A friend used it without asking you questions"]),
            takeaways([
              "A custom domain makes it look real; Vercel handles HTTPS.",
              "Polish: phone, empty states, errors, title, spelling.",
              "Browser storage is per-device; accounts come next.",
            ]),
          ),
          q: { q: "A friend opens your budget tracker for the first time and sees a blank page. What's missing?", o: ["A loading spinner while data downloads", "An empty state that explains what to do first", "A custom domain so the page loads faster", "A larger font so the page doesn't look empty"], a: 1, w: "An empty state tells a new user what to do. Blank screens make people think the app is broken." },
        },
      ],
    },
  ],
  x: [
    { q: "How many screens should Project 1 have at most?", o: ["Three", "Six", "Ten", "Twelve"], a: 0 },
    { q: "Where does Project 1 save data?", o: ["In the browser", "In a Supabase database", "In a file on GitHub", "On Vercel's servers"], a: 0 },
    { q: "What command checks the production build before deploying?", o: ["npm run build", "git init", "cd ..", "npm uninstall"], a: 0 },
    { q: "When should you commit during the build?", o: ["After each working task", "Only at the end of the day", "Only once the app is finished", "Before each prompt, working or not"], a: 0 },
    { q: "Build fails on Vercel but works locally. A common cause is:", o: ["A file wasn't committed or an env variable is missing", "Vercel only supports projects written in plain HTML", "Your laptop is faster than Vercel's build servers", "The GitHub repository was set to private"], a: 0 },
    { q: "After connecting Vercel to GitHub, how does the live site update?", o: ["You upload the new files to Vercel by hand each time", "Every push to GitHub redeploys it", "It updates once a day on a fixed schedule", "You click Redeploy in GitHub after every change"], a: 1 },
    { q: "You're three tasks into a mess. Best move?", o: ["Keep asking the AI for fixes until it works again", "Revert to the last good commit and take a smaller step", "Start a brand-new project and rebuild from scratch", "Push it live anyway and fix it later if users complain"], a: 1 },
    { q: "Why is your Project 1 data missing on another device?", o: ["The app has a bug that deletes data overnight", "Browser storage is per device; accounts come in Module 5", "Vercel clears saved data every time you deploy", "GitHub hides your data from other devices"], a: 1 },
    { q: "Which error message is best for a user?", o: ["Invalid input", "Error 400", "Enter an amount above 0", "Something went wrong"], a: 2 },
    { q: "What's a preview deployment for?", o: ["Testing changes at a separate URL before they go live", "Showing customers a sneak peek of paid features", "Speeding up your live site for first-time visitors", "Backing up your database every night"], a: 0 },
  ],
};

export default m04;
