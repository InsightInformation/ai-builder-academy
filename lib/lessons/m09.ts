import type { Module } from "../types";
import { code, example, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

const m09: Module = {
  t: "Security, cost and quality checks",
  s: "The pre-launch review every app passes before real users arrive.",
  ch: [
    {
      t: "Security review",
      pg: [
        {
          t: "The 12-point check",
          b: join(
            lead("Before real people trust your app with their data and money, it passes this check. Every point is something beginners commonly miss, and every one can be checked in minutes."),
            table(
              ["#", "Check", "How to verify"],
              [
                ["1", "No secret keys in code or Git history", "Search the repo for <code>sk_</code>, <code>sb_secret</code>, <code>key=</code>"],
                ["2", "RLS on every table with user data", "Supabase table list shows no \"RLS disabled\" warnings"],
                ["3", "Two-account test passes", "Account B can't see or change A's data"],
                ["4", "Payments unlock only by verified webhook", "Visiting the success URL without paying unlocks nothing"],
                ["5", "Forms validate on the backend too", "Send bad data directly; the server rejects it"],
                ["6", "Error messages don't reveal internals", "No database errors or stack traces shown to users"],
                ["7", "Admin pages require an admin role", "Log in as a normal user and try the admin URL"],
                ["8", "File uploads limit type and size", "Try uploading a huge or wrong file type"],
                ["9", "Packages updated, no critical warnings", "Run <code>npm audit</code>"],
                ["10", "HTTPS everywhere", "Padlock in the address bar on every page"],
                ["11", "Spending limits on paid APIs", "Check each provider's billing settings"],
                ["12", "Database backups enabled", "Supabase → Database → Backups"],
              ],
            ),
            h("Let the AI do the first pass"),
            code(`Act as a strict security reviewer. Audit this project against these 12 points:
[paste the list]. For each, report PASS or FAIL with evidence (file and line).
Don't fix anything yet.`, "Audit prompt"),
            shot("The AI's audit report with pass/fail per point"),
            p("Then fix failures one at a time, committing after each, and re-run the audit until all 12 pass."),
            warn("Points 2, 3 and 4 are non-negotiable. Failing any of them means real users could see each other's data or get your product free."),
            note("This list is in your Resources page as a printable checklist."),
            takeaways([
              "12 checks before any launch; most take a minute each.",
              "Let the AI audit with evidence, then fix one at a time.",
              "RLS, the two-account test and webhook-only unlocks are must-pass.",
            ]),
          ),
          q: { q: "Why validate form input on the backend too?", o: ["The frontend can be bypassed", "It shows nicer error messages", "It makes the form load faster", "Browsers can't validate input"], a: 0, w: "Anyone can send requests directly to your backend, skipping your frontend checks." },
        },
        {
          t: "A second pair of eyes",
          b: join(
            lead("An AI reviewing its own work tends to approve it, just like people do. The fix is simple: get a fresh reviewer with no attachment to the code."),
            h("The fresh-session review"),
            steps([
              "Exit Claude Code and start a <b>new session</b>, so it has no memory of building the app.",
              "Give it the reviewer role and ask it to find problems, not confirm success.",
              "For each finding, ask for the file, the risk, and how to reproduce it.",
              "Fix findings back in your normal build session, one at a time, committing after each.",
            ]),
            code(`You're a senior engineer reviewing a junior's app before launch.
Your job is to find problems, not to be encouraging.
Check security, data privacy, payments and error handling.
For each issue: file, risk (high/medium/low), how to reproduce it, suggested fix.`, "Reviewer prompt"),
            shot("Fresh-session review listing findings by risk"),
            h("Triage the findings"),
            table(
              ["Risk", "Action"],
              [["High", "Fix before launch, no exceptions"], ["Medium", "Fix before running ads or scaling"], ["Low", "Add to your \"later\" list"]],
            ),
            tip("Ask a friend to try to break your app for 15 minutes. Real people find problems no checklist predicts."),
            example("A builder's own session said checkout was \"fully secure\". A fresh review found the success page unlocked the course without checking payment. It took one prompt to fix, and it would have cost every sale."),
            h("What fresh reviews usually find"),
            ul([
              "A page or API route that works without logging in when it shouldn't.",
              "A table missing row-level security, so one user can read another's data.",
              "Secret keys used in frontend code or printed in error messages.",
              "Payment or unlock logic that trusts the browser instead of the webhook.",
              "Forms that accept anything, like empty names or a price of zero.",
            ]),
            p("If your review finds none of these, run it once more with a different angle: <i>\"Pretend you're a user trying to get the paid features for free. How would you do it?\"</i>"),
            takeaways([
              "Builders approve their own work; reviewers don't.",
              "Fresh session + reviewer role + find problems.",
              "Fix high-risk findings before launch.",
            ]),
          ),
          q: { q: "Why use a fresh session for code review?", o: ["A fresh session costs less to run than an old one", "A session that built the code tends to approve its own work", "Old sessions lose access to your files after an hour", "Fresh sessions run a stronger model by default"], a: 1, w: "A reviewer with no stake in the work finds more problems." },
        },
      ],
    },
    {
      t: "Quality and cost",
      pg: [
        {
          t: "Tests the AI writes for you",
          b: join(
            lead("Every change risks breaking something that worked yesterday. Automated tests are small programs that check your most important flows in seconds, every time, so you don't have to click through the whole app by hand."),
            h("What to test first"),
            table(
              ["Flow", "Why"],
              [["Sign-up and login", "If this breaks, nobody gets in"], ["The core feature", "The reason people use your app"], ["Payment unlock", "If this breaks, you lose money or give things away"]],
            ),
            code(`Write automated tests for: sign-up/login, creating a booking, and the payment
webhook unlocking access. Run them and show me the results.
Then temporarily break the booking feature to prove the test fails, and undo it.`, "Prompt"),
            shot("Test run output: one failing test, then all passing"),
            h("A test that never fails proves nothing"),
            p("The last line of that prompt matters. If you break the feature and the test still passes, the test isn't checking anything real. Always see a test fail once."),
            h("Make it a habit"),
            steps([
              "Run tests before every deploy: <code>npm test</code>.",
              "Add a test whenever you fix a bug, so it can't come back.",
              "Add this to CLAUDE.md: <i>\"Run npm test before saying a task is done.\"</i>",
            ]),
            mistakes([
              ["Testing everything at once.", "Start with the three flows that matter most."],
              ["Trusting tests you've never seen fail.", "Break the feature once to prove the test works."],
            ]),
            example("You ask the AI to change the booking form's layout. It also quietly renames a field the save code depends on. Without tests you'd find out when a customer's booking vanished. With tests, <code>npm test</code> fails in seconds and tells you exactly which flow broke."),
            takeaways([
              "Test sign-up, the core feature and payments first.",
              "See every test fail once.",
              "Every fixed bug gets a test.",
            ]),
          ),
          q: { q: "How do you know a test actually works?", o: ["It passed the first time you ran it", "Break the feature on purpose and confirm the test fails", "The AI wrote it and said that it covers the feature", "It runs every time you push your code to GitHub"], a: 1, w: "A test is only useful if it fails when the thing it checks breaks." },
        },
        {
          t: "Keep costs under control",
          b: join(
            lead("Most small apps run free or close to it. Costs only creep up from a few predictable places, and a weekly five-minute check keeps them from surprising you."),
            table(
              ["Source", "What drives cost", "How to control it"],
              [
                ["AI APIs", "Number and length of requests, model size", "Spending limit, input caps, caching, smaller models"],
                ["Database (Supabase)", "Data stored, active users, plan level", "Delete old data; upgrade only when needed"],
                ["Hosting (Vercel)", "Bandwidth, function usage", "Optimize images; watch usage alerts"],
                ["Email", "Number of emails sent", "Free tiers cover most early apps"],
                ["Stripe", "A percentage of each sale", "Built into your pricing"],
              ],
            ),
            h("Caching: the biggest saver"),
            p("If many users ask the same question, or you summarize the same document twice, save the first answer and reuse it. Caching can cut AI costs dramatically for repeated requests."),
            code(`Look at how this app calls paid APIs. Where could costs spike?
Add caching for repeated AI requests and a per-user daily limit.`, "Cost review prompt"),
            h("Weekly check (5 minutes)"),
            steps([
              "AI provider usage page: anything unusual?",
              "Supabase usage: database size and active users.",
              "Vercel usage: bandwidth and functions.",
              "Compare to last week.",
            ]),
            shot("AI provider usage dashboard showing daily spend"),
            tip("Do the math once: if each customer costs you $0.40 a month in AI calls and pays $19, you're fine. If they cost $15, you need limits or a higher price."),
            takeaways([
              "AI calls are usually the biggest variable cost.",
              "Spending limits, input caps and caching keep costs flat.",
              "Check dashboards weekly for the first month.",
            ]),
          ),
          q: { q: "A simple, repeated AI task is costing too much. A good fix is:", o: ["Switch to a bigger model so it gets it right the first time", "Cache repeated answers or use a smaller model", "Remove the spending limit so the feature never stops", "Run the task more often so each call is smaller"], a: 1, w: "Caching and right-sized models cut costs without hurting simple tasks." },
        },
      ],
    },
  ],
  x: [
    { q: "Which belongs on the pre-launch security check?", o: ["RLS on every table with user data", "A faster page load on mobile phones", "A privacy policy written by the AI", "A longer password for your GitHub"], a: 0 },
    { q: "Admin pages should:", o: ["Require an admin role", "Use a secret, unlisted URL", "Be hidden from the menu", "Require any logged-in user"], a: 0 },
    { q: "Error messages shown to users should:", o: ["Not reveal internal details", "Include the full error stack", "Show the database query", "Include the server's file paths"], a: 0 },
    { q: "When asking for an AI security review, ask it to:", o: ["Find problems, with file, risk and reproduction", "Confirm the app is secure so you can launch", "Rewrite the whole app using safer code", "Check only the pages that users can see"], a: 0 },
    { q: "Which command checks your packages for known vulnerabilities?", o: ["npm audit", "git push", "cd ..", "npm run dev"], a: 0 },
    { q: "Which reduces AI API costs?", o: ["Caching repeated answers", "Raising your spending limit", "Using the biggest model", "Sending longer prompts"], a: 0 },
    { q: "A high-risk finding in review should be:", o: ["Fixed before launch", "Noted for after launch", "Fixed if users report it", "Hidden from the changelog"], a: 0 },
    { q: "When you fix a bug, you should also:", o: ["Add a test so it can't come back", "Write it in the README", "Start a fresh AI session", "Rename the file it was in"], a: 0 },
  ],
};

export default m09;
