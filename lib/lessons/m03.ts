import type { Module } from "../types";
import { teen, img, doc, checklist, code, example, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul } from "../h";

const m03: Module = {
  t: "Talking to AI like an engineer",
  s: "Plan before you build: specs, instruction files and small tasks.",
  ch: [
    {
      t: "Plan first",
      pg: [
        {
          t: "The one-page spec",
          b: join(
            lead("A spec is a one-page plan the AI follows. It's the single biggest difference between people who finish apps and people who get stuck in endless back-and-forth. Writing one takes 15 minutes."),
            goals(["Write a one-page spec with the six standard headings", "Use \"Out of scope\" to stop features creeping in", "Let the AI interview you to fill gaps"]),
            h("Why AI needs a spec"),
            p("Without a plan, the AI fills every gap with a guess. Guesses pile up: a login you didn't want, a database shaped wrong, a feature that sprawls. A spec removes the guessing, so each prompt builds on a clear target."),
            h("The six headings"),
            table(
              ["Heading", "Answer in", "Example (budget tracker)"],
              [
                ["<b>Goal</b>", "One sentence: who it's for and what they get", "One person tracks income and spending by month and sees where their money goes."],
                ["<b>Users</b>", "Who logs in and what each can do", "One user, no login; data stays in their browser."],
                ["<b>Screens</b>", "Every page, in a short list", "Add transaction · Monthly summary · Transaction list"],
                ["<b>Data</b>", "What's saved and its details", "Transaction: amount, type, category, note, date"],
                ["<b>Out of scope</b>", "What you're <i>not</i> building yet", "Accounts, budgets, exports, recurring items"],
                ["<b>Done means</b>", "Checks that prove it works", "Refreshing keeps data · empty amount shows an error · works on a phone"],
              ],
            ),
            doc("SPEC.md for the budget tracker", `<h4>Goal</h4><p>One person tracks income and spending by month and sees where their money goes.</p><h4>Users</h4><p>One user, no login. Data stays in their browser.</p><h4>Screens</h4><p>One page, three areas:</p><ol><li>Add a transaction: income or expense, amount, category, optional note, date.</li><li>Monthly summary: income, spent, money left, spending by category as bars.</li><li>Transaction list for the selected month, newest first, with delete.</li></ol><h4>Data</h4><p>Transaction: id, kind, amount, category, note, date. Saved in localStorage.</p><h4>Out of scope</h4><p>Accounts, multiple devices, budgets or limits, charts beyond bars, exports, recurring items.</p><h4>Done means</h4><ul><li>Adding an item updates the summary and list instantly.</li><li>Refreshing the page keeps all data.</li><li>An empty or zero amount shows an error.</li><li>Switching months shows only that month.</li><li>Works on a phone (360px wide).</li><li><code>npm run build</code> passes and it is live on Vercel.</li></ul>`),
            h("\"Out of scope\" is the secret weapon"),
            p("AI loves adding features. Writing down what you won't build keeps the project finishable. You can always add things in version two, once version one works and people use it."),
            h("Let the AI interview you"),
            p("Don't want to write from scratch? Ask the AI to pull the spec out of you:"),
            code(`Interview me one question at a time to write a one-page spec for [your idea].
Use these headings: Goal, Users, Screens, Data, Out of scope, Done means.
Keep version one small enough to build in a week.
When we're done, give me the spec as a SPEC.md file.`, "Spec interview prompt"),
            tip("Save the spec as <code>SPEC.md</code> in your project folder. Claude Code can read it any time you say \"read SPEC.md\"."),
            example("A strong \"Done means\" line is something you could check in 30 seconds: \"Submitting an empty form shows 'Enter an amount greater than 0'.\" A weak one is \"The form works well.\""),
            mistakes([
              ["Skipping Out of scope.", "Without it, every session adds something new and nothing finishes."],
              ["Vague Done means.", "Write checks you could test in 30 seconds."],
              ["Ten screens in version one.", "Cut to the three that deliver the main value."],
            ]),
            h("What a weak vs strong \"Done means\" looks like"),
            table(["Weak", "Strong (testable)"], [["Users can sign up", "A new email can sign up, gets a confirmation email, and lands on the dashboard"], ["Bookings work", "Booking a free slot shows it in My bookings; booking a taken slot shows an error"], ["It looks good on mobile", "Every page is usable at 375px wide with no sideways scrolling"]]),
            p("Every line under \"Done means\" should be something you can check in under a minute. If you can't test it, the AI can't aim for it."),
            exercise("write your spec", ["Open your idea map from Module 1.", "Ask Claude: <i>\"Interview me one question at a time to write a one-page spec with these headings: Goal, Users, Screens, Data, Out of scope, Done means.\"</i>", "Rewrite every \"Done means\" line until each one is testable in under a minute.", "Save it as <code>SPEC.md</code> in a new project folder."], "20 min"),
            checklist(["SPEC.md has all six headings", "Out of scope lists at least three things you won't build", "Every Done means line can be tested in a minute"]),
            takeaways([
              "A spec stops the AI guessing.",
              "Six headings: goal, users, screens, data, out of scope, done means.",
              "Save it as SPEC.md so the AI can reread it every session.",
            ]),
          ),
          q: { q: "Halfway through a build, the AI adds a messaging feature you never asked for. Which spec section prevents this?", o: ["Goal, because it explains why the app exists", "Out of scope, because it names what not to build", "Screens, because messaging would need its own page", "Data, because messages would need a new table"], a: 1, w: "Listing what you won't build gives the AI a clear boundary. Without it, AI tends to add helpful-looking extras." },
        },
        {
          t: "Instruction files",
          b: join(
            lead("Claude Code reads a file called CLAUDE.md at the start of every session. It's your project's rulebook: everything you'd otherwise have to repeat goes here once."),
            goals(["Create a CLAUDE.md rulebook for your project", "Turn repeated corrections into permanent rules", "Keep secrets out of instruction files"]),
            teen("Copilot reads its rulebook from <code>.github/copilot-instructions.md</code> in your project. Create that file (and the <code>.github</code> folder) and put the same rules in it. Everything this lesson says about CLAUDE.md applies to it."),
            h("What goes in CLAUDE.md"),
            ul([
              "<b>The stack:</b> which tools and languages to use (so it doesn't switch halfway).",
              "<b>How to check work:</b> e.g. \"run npm run build before saying a task is done\".",
              "<b>Boundaries:</b> files or folders it must not touch.",
              "<b>Style:</b> how you want explanations and code organized.",
              "<b>Lessons learned:</b> mistakes it made before, turned into rules.",
            ]),
            code(`# Project rules — Budget Tracker
- Stack: Next.js (App Router), TypeScript, plain CSS. No extra libraries without asking.
- Data lives in the browser (localStorage) for now. No database in this project.
- Run npm run build before saying a task is done, and report the result.
- Keep components under 150 lines, one per file in /components.
- Every form shows a friendly error for bad input.
- Explain each change in plain English: what changed, which files, how to test it.`, "Example CLAUDE.md"),
            h("Grow it as you go"),
            p("Every time the AI makes the same mistake twice, add a line. After a few sessions, your instruction file becomes your project's memory, and the AI stops repeating errors."),
            code(`Add a rule to CLAUDE.md so you don't repeat this mistake:
you used a new chart library without asking.`, "Prompt to add a rule"),
            note("Other tools have the same idea under different names, like \"rules\" in Cursor or \"custom instructions\" elsewhere. The principle is identical."),
            tip("Keep CLAUDE.md short: 10 to 30 lines. Long rulebooks get skimmed. Put detailed plans in SPEC.md instead."),
            mistakes([
              ["Writing it once and forgetting it.", "Update it whenever a correction repeats."],
              ["Putting secrets in it.", "CLAUDE.md is committed to Git. Keys go in .env.local only."],
            ]),
            h("A strong starter CLAUDE.md"),
            code("# Project rules\n- Stack: Next.js + TypeScript + Supabase. Don't add other frameworks.\n- Read SPEC.md before planning. Don't build anything in Out of scope.\n- Work in small tasks. After each task: run npm run build and fix errors.\n- Tell me which files you changed and how to test the change.\n- Never put secret keys in code. Use .env.local.\n- Ask before deleting files or adding new packages.", "CLAUDE.md"),
            exercise("create your rulebook", ["In your project folder, create <code>CLAUDE.md</code> from the starter above.", "Add one rule specific to your project (for example, \"All prices are in US dollars\").", "Start <code>claude</code> and ask: <i>\"Summarize the rules you'll follow in this project.\"</i>", "Check its summary matches your file. Commit CLAUDE.md."], "10 min"),
            checklist(["CLAUDE.md exists and is committed", "Claude Code repeats your rules back correctly", "No keys or passwords are in the file"]),
            takeaways([
              "CLAUDE.md is read at the start of every session.",
              "Put your stack, checks, boundaries and style in it.",
              "A repeated correction becomes a new rule.",
            ]),
          ),
          q: { q: "You've told the AI three times not to add new packages without asking. What's the best fix?", o: ["Tell it a fourth time, more firmly", "Add the rule to CLAUDE.md so it's read every session", "Switch to a different AI tool", "Delete the packages yourself after each task"], a: 1, w: "A correction you repeat belongs in CLAUDE.md. It's read at the start of every session, so you stop repeating yourself." },
        },
      ],
    },
    {
      t: "Directing the work",
      pg: [
        {
          t: "Small tasks win",
          b: join(
            lead("\"Build my whole app\" produces a tangled mess that's hard to test and harder to fix. Professionals break work into small tasks, and so will you."),
            goals(["Get a numbered task plan before any code is written", "Size tasks so each can be tested in about 5 minutes", "Split a task that keeps failing"]),
            h("Get a task list first"),
            code(`Read SPEC.md and CLAUDE.md.
Plan the build as a numbered list of small tasks.
Each task should be testable in about 5 minutes.
Don't write any code yet.`, "Planning prompt"),
            img("m04-plan.png", "A real planning reply: numbered tasks small enough to test in minutes, each with its own check. This one is for Project 1, which you build in Module 4."),
            p("Read the list. Reorder or cut tasks if needed. Then work through it <b>one task at a time</b>."),
            h("The task rhythm"),
            steps([
              "Ask for <b>one</b> task: \"Do task 3 only.\"",
              "Test it yourself: run the app and try it.",
              "If something's wrong, describe it and fix it.",
              "When it works, <b>commit</b>.",
              "Move to the next task.",
            ]),
            h("The anatomy of a strong prompt"),
            table(
              ["Part", "Example"],
              [
                ["<b>Where</b> (the part of the app)", "On the signup form (frontend),"],
                ["<b>What</b> (the behavior)", "show an error under the email field if it's empty or invalid."],
                ["<b>Done when</b> (the check)", "Done when submitting an empty form shows \"Enter a valid email\" and nothing is saved."],
              ],
            ),
            example("Weak: <i>\"Add validation.\"</i> Strong: <i>\"On the booking form (frontend), block dates in the past. Show 'Pick today or a later date' under the date field. Done when choosing yesterday shows the message and the booking isn't saved.\"</i>"),
            h("When a task is too big"),
            p("If the AI needs more than two or three tries on one task, the task is too big. Stop and split it:"),
            code(`This task is too big. Split it into 3 smaller tasks
and do only the first one.`, "Split prompt"),
            mistakes([
              ["Asking for three tasks at once.", "One task, one test, one commit."],
              ["Skipping the commit.", "If task 5 breaks task 4, you want a clean point to return to."],
            ]),
            h("Sizing a task"),
            table(["Too big", "Right size"], [["Build the booking system", "Show a list of available time slots for one day"], ["Add accounts", "Add an email + password sign-up page that creates a user"], ["Make it look professional", "Apply the brand colors and font to the header and buttons"]]),
            p("A good rule: if you can't describe how to test it in one sentence, the task is too big."),
            exercise("plan before you build", ["Start <code>claude</code> in your project with SPEC.md and CLAUDE.md in place.", "Ask: <i>\"Read SPEC.md and plan the build as a numbered list of small tasks, each testable in about 5 minutes. Don't write code yet.\"</i>", "Find any task you can't test in one sentence and ask it to split that task.", "Save the plan as <code>PLAN.md</code> and commit."], "15 min"),
            checklist(["PLAN.md has 8–20 numbered tasks", "Each task has a one-sentence test", "No code has been written yet"]),
            takeaways([
              "Get a numbered task list before any code.",
              "One task → test → fix → commit → next.",
              "Strong prompts name where, what and done when.",
            ]),
          ),
          q: { q: "Task 4 has failed three times in a row. What should you do?", o: ["Retry the same prompt until it works", "Split it into two or three smaller tasks", "Skip it and come back at the end", "Ask for the whole app to be rebuilt"], a: 1, w: "Repeated failure almost always means the task is too big. Smaller tasks are easier to get right and to test." },
        },
        {
          t: "Reading AI output",
          b: join(
            lead("You don't need to understand every line the AI writes. But before you accept any change, you need to know two things: what changed, and does it actually work."),
            goals(["Check every change with four quick questions", "Ask the AI for proof instead of promises", "Understand a change without reading every line"]),
            h("The four checks"),
            steps([
              "<b>Did it do what I asked, and only that?</b> Read its summary. Extra changes you didn't request are a red flag.",
              "<b>Does it run?</b> Open the app and try the feature like a user would.",
              "<b>Which files changed?</b> Run <code>git status</code> or check VS Code's Source Control panel. Surprising files deserve a question.",
              "<b>Did it say \"should work\"?</b> That means it didn't test. Ask it to prove it.",
            ]),
            code(`git status          # which files changed
git diff            # exactly what changed in them`, "See what changed"),
            img("m03-git-status-diff.png", "git status lists the changed file; git diff shows the exact line: red is what was removed, green is what replaced it."),
            h("Asking for proof"),
            code(`You said this should work. Run npm run build and test the feature,
then show me the output. If anything fails, fix it before reporting back.`, "Proof prompt"),
            h("Asking it to explain"),
            p("Curious or unsure? Ask. You'll learn a lot this way:"),
            code(`Explain what you just changed to a beginner in under 100 words.
Which part is most likely to break?`, "Explain prompt"),
            tip("If a change touched far more files than expected, it's fine to say: \"Undo that and try a smaller change that only edits the signup form.\""),
            note("Over the course, you'll naturally start recognizing patterns in the code. That's a bonus, not a requirement."),
            mistakes([
              ["Trusting \"Done!\" without testing.", "Always run the feature yourself."],
              ["Ignoring unexpected files.", "Ask why each changed file was needed."],
            ]),
            h("Red flags in an AI summary"),
            ul(["\"This <b>should</b> work\" or \"I believe this fixes it\": nothing was tested yet.", "It changed files you didn't mention: ask why before committing.", "It \"simplified\" or removed code to fix an error: check nothing else broke.", "It says tests pass but didn't show the output: ask it to run them and paste the result."]),
            exercise("review a change like a lead engineer", ["Give Claude Code one small task from your PLAN.md.", "When it finishes, run <code>git diff</code> and list the files it touched.", "Ask: <i>\"Explain this change in 3 sentences and show me the build output.\"</i>", "Test the change yourself in the browser, then commit only if all four checks pass."], "15 min"),
            checklist(["You know which files changed and why", "The build output shows no errors", "You tested the change yourself before committing"]),
            takeaways([
              "Check: did what I asked, runs, which files changed, no \"should work\".",
              "git status and git diff show exactly what changed.",
              "Ask the AI to prove and explain its work.",
            ]),
          ),
          q: { q: "The AI says \"This should fix the login bug.\" What does that tell you?", o: ["The fix has been tested and is guaranteed", "It hasn't been tested yet; you need to check it", "The bug was in a different part of the app", "The AI couldn't find the bug and gave up"], a: 1, w: "\"Should\" means untested. Run it yourself or ask for proof, like build output or a passing test." },
        },
      ],
    },
  ],
  x: [
    { q: "What is the main purpose of a spec?", o: ["To make the project look professional to investors", "To give the AI a clear plan so it doesn't guess", "To replace testing because the plan is already checked", "To list every possible feature the app could have"], a: 1 },
    { q: "Which \"Done means\" line is best?", o: ["Users can book walks easily and quickly", "Booking a free slot shows it in My bookings", "The booking feature works well for everyone", "Bookings look professional on every device"], a: 1 },
    { q: "What file does Claude Code read at the start of each session?", o: ["README.txt", "CLAUDE.md", "index.html", "package.lock"], a: 1 },
    { q: "Which of these should never go in CLAUDE.md?", o: ["Your stack", "Secret API keys", "Coding style rules", "How to check work"], a: 1 },
    { q: "Which prompt is strongest?", o: ["Make the signup form better and fix any issues you find", "Look at the whole app and fix every problem at once", "On the signup form, show an error if email is empty; done when an empty submit shows it", "Improve the signup page so users have a better experience"], a: 2 },
    { q: "After finishing a small task you should:", o: ["Start the next task immediately", "Test it, then commit it", "Delete the spec", "Rewrite it"], a: 1 },
    { q: "Which command shows exactly what changed in your files?", o: ["git diff", "git init", "npm install", "cd .."], a: 0 },
    { q: "The AI changed five files for a one-line text fix. What should you do?", o: ["Commit quickly before anything else changes", "Ask why each file changed before committing", "Delete the extra files to keep things tidy", "Assume it improved other things and move on"], a: 1 },
    { q: "A task is the right size when:", o: ["It covers a whole feature end to end", "You can test it in about 5 minutes", "The AI can finish it in one second", "It changes at least five files"], a: 1 },
    { q: "Do you need to understand every line the AI writes?", o: ["Yes, you should read and understand every single line", "No, but you must know what changed and whether it works", "No, if the AI says it's done you can trust it as is", "Only the lines that the AI tells you are important"], a: 1 },
  ],
};

export default m03;
