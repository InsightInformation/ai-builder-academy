import type { Module } from "../types";
import { code, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, warn } from "../h";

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
            p("When <code>create-next-app</code> asks questions, accept the recommended defaults. Then copy <code>SPEC.md</code> and <code>CLAUDE.md</code> into the new folder."),
            shot("create-next-app questions in the terminal with defaults selected"),
            h("Get the plan"),
            code(`claude`, "Start Claude Code in the project folder"),
            code(`Read SPEC.md and CLAUDE.md.
Plan the build as a numbered list of small tasks, each testable in 5 minutes.
Don't write code yet.`, "Planning prompt"),
            shot("Claude Code's numbered plan for the budget tracker"),
            p("Review the plan. A good one for the budget tracker looks roughly like: 1) layout and page title, 2) add-transaction form, 3) save to browser storage, 4) list of transactions, 5) monthly summary, 6) category bars, 7) delete, 8) month picker, 9) phone layout and polish."),
            tip("If the plan has more than 12 tasks or includes things from \"Out of scope\", tell it to trim the plan to match the spec."),
            takeaways([
              "Project 1: three screens max, data saved in the browser.",
              "Start from the starter's SPEC.md and CLAUDE.md, or write your own.",
              "Review the AI's plan before any code is written.",
            ]),
          ),
          q: { q: "Why ask for a numbered task list before any code?", o: ["It makes the AI write code faster and with fewer tokens", "You can check and adjust the plan before work starts", "The AI is not able to write code without a numbered list", "GitHub requires a task list before you can make a commit"], a: 1, w: "Reviewing the plan first is cheaper than undoing wrong code later." },
        },
        {
          t: "Build task by task",
          b: join(
            lead("Now the build loop gets real. You'll work through the plan one task at a time, testing and committing as you go. Expect a few things to break; recovering calmly is exactly the skill you're building."),
            h("Run the app"),
            p("Open a <b>second</b> terminal tab in the project folder (keep Claude Code running in the first) and start the app:"),
            code(`npm run dev`, "Start the app locally"),
            p("Open <b>http://localhost:3000</b> in your browser. Leave this running; the page updates automatically as files change."),
            shot("Two terminal tabs: Claude Code in one, npm run dev in the other"),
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
            shot("The budget tracker after the add-transaction task works"),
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
            takeaways([
              "Run npm run dev in a second tab and keep the browser open.",
              "One task → test (including bad inputs) → commit.",
              "Roll back instead of piling fixes on a broken state.",
            ]),
          ),
          q: { q: "A good bug report to the AI includes:", o: ["A short note that the page is broken", "What you did, what you expected and what happened", "A screenshot of the whole screen with no words", "The full project folder so it can look around"], a: 1, w: "These three facts let the AI find the cause instead of guessing." },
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
            shot("Vercel import screen with the repository selected"),
            shot("Vercel deploy success with the live URL"),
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
            takeaways([
              "Run npm run build locally before deploying.",
              "Vercel + GitHub = every push goes live automatically.",
              "Failed builds: paste the log to the AI.",
            ]),
          ),
          q: { q: "After connecting Vercel to GitHub, how does the live site update?", o: ["You upload the new files to Vercel by hand each time", "Every push to GitHub redeploys it", "It updates once a day on a fixed schedule", "You click Redeploy in GitHub after every change"], a: 1, w: "Push-to-deploy means your live site follows your latest commit." },
        },
        {
          t: "Custom domain and polish",
          b: join(
            lead("The difference between a project and a product is often the last 10%: a real web address, a clean first impression, and no rough edges on a phone."),
            h("Add a custom domain (optional, about $10–20 a year)"),
            steps([
              "In Vercel, open your project → <b>Settings → Domains</b>.",
              "Search for a name and buy it there, or enter one you bought elsewhere (Namecheap, Cloudflare).",
              "If bought elsewhere, add the DNS records Vercel shows at your registrar. It can take from minutes to a few hours to work.",
              "Vercel sets up HTTPS (the padlock) automatically.",
            ]),
            shot("Vercel Domains settings showing DNS records to add"),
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
            shot("The budget tracker's empty state on a phone"),
            code(`Walk through a polish check: phone layout at 360px, empty states,
error messages, page title, favicon. Fix anything that fails and report.`, "Polish prompt"),
            h("Submit your project"),
            p("Add your live link to the project gallery for review. Then take the unit test. You've built and shipped a real app."),
            note("Your data lives in your browser, so if you open the site on another device it'll be empty. That's expected; Module 5 adds accounts and a database so data follows the user."),
            mistakes([
              ["Skipping the empty state.", "It's the first thing every new user sees."],
              ["Never testing on a real phone.", "Simulators miss things; use your actual phone."],
            ]),
            takeaways([
              "A custom domain makes it look real; Vercel handles HTTPS.",
              "Polish: phone, empty states, errors, title, spelling.",
              "Browser storage is per-device; accounts come next.",
            ]),
          ),
          q: { q: "What is an 'empty state'?", o: ["A page that failed to load because of an error", "What a new user sees before adding any data", "A database table that has been deleted", "A placeholder site shown before you buy a domain"], a: 1, w: "First impressions happen in the empty state, so design it on purpose." },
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
    { q: "Which is part of the polish checklist?", o: ["It works on a phone", "It has at least ten pages", "It uses an animated logo", "It has a custom domain"], a: 0 },
    { q: "You're three tasks into a mess. Best move?", o: ["Keep asking the AI for fixes until it works again", "Revert to the last good commit and take a smaller step", "Start a brand-new project and rebuild from scratch", "Push it live anyway and fix it later if users complain"], a: 1 },
    { q: "Why is your Project 1 data missing on another device?", o: ["The app has a bug that deletes data overnight", "Browser storage is per device; accounts come in Module 5", "Vercel clears saved data every time you deploy", "GitHub hides your data from other devices"], a: 1 },
  ],
};

export default m04;
