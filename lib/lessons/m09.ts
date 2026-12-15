import type { Module } from "../types";
import { teen, flow, doc, img, checklist, code, example, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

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
            goals(["Run a professional pre-launch security check", "Use the AI for a first pass without trusting it blindly", "Fix the issues beginners most often miss"]),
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
            doc("Audit report: 9 pass, 3 fail", `<table><thead><tr><th>#</th><th>Check</th><th>Result</th><th>Evidence</th></tr></thead><tbody><tr><td>1</td><td>Secret keys only in environment variables</td><td><span class="pass">PASS</span></td><td>No keys found in code; .env.local is in .gitignore</td></tr><tr><td>2</td><td>Every table has row-level security</td><td><span class="pass">PASS</span></td><td>bookings, profiles: RLS on, policies use auth.uid()</td></tr><tr><td>3</td><td>Users can only read their own data</td><td><span class="pass">PASS</span></td><td>Tested with second account: 0 rows returned</td></tr><tr><td>4</td><td>Paid features unlocked only by the webhook</td><td><span class="pass">PASS</span></td><td>app/api/stripe-webhook/route.ts verifies the signature</td></tr><tr><td>5</td><td>Forms validate on the backend too</td><td><span class="fail">FAIL</span></td><td>app/api/bookings/route.ts accepts a booking with no date</td></tr><tr><td>6</td><td>Error messages don't reveal internals</td><td><span class="fail">FAIL</span></td><td>Login error shows the raw database message</td></tr><tr><td>7</td><td>Admin pages require an admin role</td><td><span class="pass">PASS</span></td><td>middleware.ts checks role before /admin</td></tr><tr><td>8</td><td>File uploads limit type and size</td><td>N/A</td><td>No uploads in this app</td></tr><tr><td>9</td><td>Packages updated, no critical warnings</td><td><span class="pass">PASS</span></td><td>npm audit: 0 critical, 2 moderate</td></tr><tr><td>10</td><td>HTTPS everywhere</td><td><span class="pass">PASS</span></td><td>Vercel serves HTTPS on all pages</td></tr><tr><td>11</td><td>Spending limits on paid APIs</td><td><span class="fail">FAIL</span></td><td>No monthly limit set in the AI provider settings</td></tr><tr><td>12</td><td>Database backups enabled</td><td><span class="pass">PASS</span></td><td>Daily backups on in Supabase</td></tr></tbody></table><p class="docnote">Next step: fix the three FAILs one at a time, starting with #5 (anyone could create broken bookings), then re-run the audit.</p>`),
            p("Then fix failures one at a time, committing after each, and re-run the audit until all 12 pass."),
            flow([["AI audit", "pass or fail, with evidence"], ["You verify", "check three points yourself"], ["Fix one failure", "commit after each"]], "The security loop: audit, verify, fix, then audit again until all 12 pass.", "Repeat until all 12 pass"),
            warn("Points 2, 3 and 4 are non-negotiable. Failing any of them means real users could see each other's data or get your product free."),
            note("This list is in your Resources page as a printable checklist."),
            h("How to verify a point yourself"),
            p("For each point the AI marks as passing, ask for <b>evidence</b>: the file and line that enforces it, or a test that proves it. \"RLS is on\" should come with the policy text; \"admin pages are protected\" should come with what happens when a normal user visits them."),
            exercise("run the check on your app", ["Ask Claude Code to go through all 12 points for your Project 3 app and report pass/fail with evidence.", "Personally verify three points it marked as passing.", "Fix every failing point, one per commit.", "Re-run the check and keep the final report in your project as <code>SECURITY.md</code>."], "45 min"),
            teen("In Copilot Chat (<b>Agent</b> mode), type <code>#codebase</code> before the request so it reads your whole project, for example: <i>\"#codebase Go through all 12 points of this security checklist and report pass or fail for each, with the file and line as evidence.\"</i> Paste the checklist in the same message."),
            checklist(["All 12 points pass with evidence", "You personally verified at least three", "The report is saved in SECURITY.md"]),
            takeaways([
              "12 checks before any launch; most take a minute each.",
              "Let the AI audit with evidence, then fix one at a time.",
              "RLS, the two-account test and webhook-only unlocks are must-pass.",
            ]),
          ),
          q: { q: "The AI reports \"All admin pages are protected.\" What's the best way to confirm it?", o: ["Trust it, since it wrote the admin pages itself", "Log in as a normal user and try to open an admin page", "Ask the AI again in a more serious tone", "Check that the admin link is hidden in the menu"], a: 1, w: "Testing as a normal user is direct evidence. Hidden links aren't protection, and self-reports aren't proof." },
        },
        {
          t: "A second pair of eyes",
          b: join(
            lead("An AI reviewing its own work tends to approve it, just like people do. The fix is simple: get a fresh reviewer with no attachment to the code."),
            goals(["Run a review in a fresh AI session", "Triage findings by risk", "Fix high-risk issues before launch"]),
            h("The fresh-session review"),
            flow([["Build session", "wrote the code"], ["New session", "no memory of building it"], ["Review", "risks rated high, medium, low"], ["Fix high first", "back in the build session"]], "A fresh session reviews without the urge to approve its own work."),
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
            doc("Fresh-session review", `<h4><span class="fail">HIGH</span> A user can cancel another person's booking</h4><p><b>File:</b> app/api/bookings/[id]/route.ts. <b>Reproduce:</b> log in as user B and send DELETE for user A's booking id. <b>Fix:</b> check that the booking belongs to the logged-in user before deleting.</p><h4><span class="warn">MEDIUM</span> Webhook doesn't handle the same event twice</h4><p><b>File:</b> app/api/stripe-webhook/route.ts. <b>Reproduce:</b> resend a test event from Stripe. <b>Fix:</b> ignore event ids already processed.</p><h4><span class="low">LOW</span> No loading state on the booking button</h4><p><b>File:</b> components/BookingForm.tsx. <b>Reproduce:</b> double-click Book on a slow connection. <b>Fix:</b> disable the button while saving.</p>`),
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
            teen("For a fresh reviewer, start a <b>new chat</b> in Copilot (the <b>+</b> button at the top of the chat panel). If your plan lets you pick models, choose a <b>different</b> model for the review than the one you built with. A second model catches things the first one missed."),
            exercise("get your app reviewed", ["Exit Claude Code and start a fresh session in your project.", "Send the reviewer prompt from this lesson.", "Sort the findings into high, medium and low risk.", "Fix every high-risk finding before moving on, committing after each."], "40 min"),
            checklist(["The review ran in a fresh session", "Every finding is triaged by risk", "No high-risk findings remain"]),
            takeaways([
              "Builders approve their own work; reviewers don't.",
              "Fresh session + reviewer role + find problems.",
              "Fix high-risk findings before launch.",
            ]),
          ),
          q: { q: "Why run the code review in a fresh session instead of the one that built the feature?", o: ["A fresh session costs less to run than an old one", "A session that built the code tends to approve its own work", "Old sessions lose access to your files after an hour", "Fresh sessions run a stronger model by default"], a: 1, w: "Reviewers with no attachment to the code find more problems, for AI and people alike." },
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
            goals(["Add automated tests for your three most important flows", "Prove each test works by watching it fail", "Make testing part of every change"]),
            h("What to test first"),
            table(
              ["Flow", "Why"],
              [["Sign-up and login", "If this breaks, nobody gets in"], ["The core feature", "The reason people use your app"], ["Payment unlock", "If this breaks, you lose money or give things away"]],
            ),
            code(`Write automated tests for: sign-up/login, creating a booking, and the payment
webhook unlocking access. Run them and show me the results.
Then temporarily break the booking feature to prove the test fails, and undo it.`, "Prompt"),
            img("m09-tests.png", "Top: the double-booking check was removed on purpose, and exactly one test catches it. Bottom: the check is restored and all six tests pass."),
            h("A test that never fails proves nothing"),
            flow([["Write the test"], ["Break the feature", "the test must fail"], ["Undo the break", "the test passes"], ["Run before deploys", "npm test"]], "How to know a test is checking something real."),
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
            exercise("add your first three tests", ["Send the test prompt from this lesson for sign-up, your core feature and payment unlock.", "Run <code>npm test</code> and confirm all pass.", "Break one feature on purpose; confirm its test fails. Undo the break.", "Add the rule \"Run npm test before saying a task is done\" to CLAUDE.md."], "40 min"),
            checklist(["Three tests cover your most important flows", "You watched each test fail at least once", "CLAUDE.md requires tests before done"]),
            takeaways([
              "Test sign-up, the core feature and payments first.",
              "See every test fail once.",
              "Every fixed bug gets a test.",
            ]),
          ),
          q: { q: "A new test passes the first time you run it. What should you do before trusting it?", o: ["Nothing, a passing test is proof enough", "Break the feature on purpose and confirm the test fails", "Run it five more times to make sure it's stable", "Ask the AI if the test covers the feature"], a: 1, w: "A test only protects you if it fails when the feature breaks. Seeing it fail once proves it's actually checking something." },
        },
        {
          t: "Keep costs under control",
          b: join(
            lead("Most small apps run free or close to it. Costs only creep up from a few predictable places, and a weekly five-minute check keeps them from surprising you."),
            goals(["Know where an app's costs come from", "Cut AI costs with caching and smaller models", "Run a 5-minute weekly cost check"]),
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
            flow([["User asks"], ["Check saved answers"], ["New question", "call the AI, save the answer"], ["Repeat question", "reuse it: instant and free"]], "Caching: pay for an answer once, reuse it after that."),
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
            h("Know your free-tier limits"),
            table(["Service", "What usually triggers cost"], [["Hosting", "Heavy traffic or long-running functions"], ["Database", "Storage size and active projects"], ["AI API", "Tokens: long prompts, big models, repeated calls"], ["Email", "Monthly send volume"]]),
            exercise("do your first cost check", ["Open each service's billing or usage page and note this month's usage.", "Confirm a spending limit or budget alert is set on every paid service.", "Find your most frequent AI call and ask Claude Code whether its result can be cached.", "Put a recurring 5-minute weekly cost check in your calendar."], "20 min"),
            checklist(["Every paid service has a limit or alert", "You know your current monthly costs", "A weekly check is on your calendar"]),
            takeaways([
              "AI calls are usually the biggest variable cost.",
              "Spending limits, input caps and caching keep costs flat.",
              "Check dashboards weekly for the first month.",
            ]),
          ),
          q: { q: "Hundreds of users ask your AI feature the same five questions. What's the cheapest effective fix?", o: ["Switch to a bigger model so answers are better", "Cache the answers so repeated questions don't call the AI", "Remove the spending limit so the feature never stops", "Ask users to search the FAQ before using the feature"], a: 1, w: "Caching repeated answers removes most of the calls entirely. It's the single biggest saver for AI features." },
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
    { q: "A high-risk finding in review should be:", o: ["Fixed before launch", "Noted for after launch", "Fixed if users report it", "Hidden from the changelog"], a: 0 },
    { q: "How do you know a test actually works?", o: ["It passed the first time you ran it", "Break the feature on purpose and confirm the test fails", "The AI wrote it and said that it covers the feature", "It runs every time you push your code to GitHub"], a: 1 },
    { q: "When you fix a bug, you should also:", o: ["Add a test so it can't come back", "Write it in the README", "Start a fresh AI session", "Rename the file it was in"], a: 0 },
    { q: "Which reduces AI API costs?", o: ["Caching repeated answers", "Raising your spending limit", "Using the biggest model", "Sending longer prompts"], a: 0 },
    { q: "Why validate form input on the backend too?", o: ["The frontend can be bypassed", "It shows nicer error messages", "It makes the form load faster", "Browsers can't validate input"], a: 0 },
  ],
};

export default m09;
