import type { Module } from "../types";
import { teen, clip, img, doc, checklist, code, example, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, warn } from "../h";

const m06: Module = {
  t: "Debugging without panic",
  s: "Read errors, run the debug loop, and recover when AI goes in circles.",
  ch: [
    {
      t: "Reading errors",
      pg: [
        {
          t: "Where errors show up",
          b: join(
            lead("Every app breaks. Professionals aren't people whose code never fails; they're people who know where to look. There are three places errors appear, and you'll check them in order."),
            goals(["Check the three places errors appear, in order", "Use status codes to narrow down who's at fault", "Set up the debugging lab app"]),
            h("The three places"),
            table(
              ["Place", "How to open it", "What shows up here"],
              [
                ["<b>1. Terminal</b>", "The tab running <code>npm run dev</code> (or Vercel → Logs when live)", "Build errors, server crashes, backend problems"],
                ["<b>2. Browser console</b>", "Right-click → Inspect → <b>Console</b> tab", "Frontend errors: the page's code failing"],
                ["<b>3. Network tab</b>", "Right-click → Inspect → <b>Network</b> tab", "Requests that failed, with a status code"],
              ],
            ),
            img("m06-same-error-three-places.png", "One bug, three views. The server terminal says why the save failed, the Network tab shows the request came back 500, and the console shows the frontend crashing because the data it expected never arrived."),
            h("Status codes tell you who's at fault"),
            table(
              ["Code", "Means", "Look at"],
              [
                ["400", "The request was invalid", "What the frontend sent"],
                ["401", "Not logged in", "Login/session"],
                ["403", "Logged in but not allowed", "Permissions, often RLS policies"],
                ["404", "Not found", "The URL or route name"],
                ["500", "Server crashed", "Terminal or Vercel logs"],
              ],
            ),
            h("The lab app"),
            p("For this module you'll use the <b>broken Budget Tracker</b> from the course materials (<code>module-06-broken-app</code>). It has five planted bugs. Your job is to find and fix all five using what you learn here, logging each one."),
            code(`cd module-06-broken-app/app-with-bugs
npm install
npm run dev`, "Start the lab app"),
            tip("Keep the browser's developer tools open while you work. Errors often appear there before you notice anything on screen."),
            mistakes([
              ["Only looking at the page.", "A blank or frozen page almost always has a message in the console."],
              ["Ignoring the terminal.", "Server and build errors only show there."],
            ]),
            h("Reading the browser console"),
            p("Red lines are errors; yellow are warnings you can usually ignore for now. The most useful part is the file name and line number on the right of each error: click it to see exactly where it happened."),
            exercise("tour the three places", ["Download and run the Module 6 debugging lab app.", "Open the browser console and find the first red error. Write down its message and file.", "Open the Network tab, trigger the broken feature, and note the status code.", "Check the terminal running <code>npm run dev</code> for a server error at the same moment."], "15 min"),
            checklist(["You found the error in at least one of the three places", "You noted the status code of the failing request", "You can say whether it's a frontend or backend problem"]),
            takeaways([
              "Check the terminal, the console, then the Network tab.",
              "Status codes point to who's at fault.",
              "The lab app has 5 bugs. Find them all.",
            ]),
          ),
          q: { q: "Clicking Save shows nothing in the browser console, but the Network tab shows a 500. Where should you look next?", o: ["The browser console again, with warnings shown", "The server terminal or logs, since the backend crashed", "The CSS file, since the page didn't change", "The Supabase billing page for usage limits"], a: 1, w: "500 means the server failed. The detailed error is in the terminal running your app, or your host's logs once deployed." },
        },
        {
          t: "Read the error top to bottom",
          b: join(
            lead("Error messages look like gibberish at first, but they follow a pattern. Once you see it, most errors tell you exactly where the problem is."),
            goals(["Pick out the three useful parts of any error message", "Hand an error to the AI with the context it needs", "Recognize the most common error types on sight"]),
            h("Anatomy of an error"),
            code(`TypeError: Cannot read properties of undefined (reading '1')
    at Summary (components/Summary.tsx:16:24)
    at renderWithHooks (...)
    at ...`, "Example error"),
            table(
              ["Part", "Here", "Meaning"],
              [
                ["<b>Type</b>", "TypeError", "The kind of problem"],
                ["<b>Message</b>", "Cannot read properties of undefined (reading '1')", "Tried to read item 1 of something that doesn't exist"],
                ["<b>Location</b>", "components/Summary.tsx:16:24", "File, line 16, character 24"],
                ["<b>Stack</b>", "The lines below", "How the code got there. Usually only the first line of <i>your</i> code matters"],
              ],
            ),
            p("Translation: on line 16 of Summary.tsx, the code tried to read the first category before any expenses existed. That's one of the five bugs in the lab app."),
            img("m06-console-error.png", "A real console error, read the same way: type (TypeError), message (reading 'name' of something undefined) and location, circled: app.js, line 14, character 50. Click the link to jump straight to that line."),
            h("Hand it to the AI properly"),
            code(`Error in the browser console when the app loads with no data:
[paste the FULL error, all lines]
I was: opening the app for the first time with no transactions.
Find the cause before changing code.`, "Error report prompt"),
            warn("Paste the <b>full</b> error, not a summary. The file and line number are what let the AI find the cause in one try."),
            h("Common errors at a glance"),
            table(
              ["Error", "Usually means"],
              [
                ["Module not found: Can't resolve '…'", "An import points to a file that doesn't exist"],
                ["Cannot read properties of undefined", "Data used before it loaded or existed"],
                ["… is not a function", "Wrong import or a typo in the name"],
                ["Hydration failed", "Browser-only code ran on the server"],
              ],
            ),
            note("The Resources page has a full error decoder with 25 common errors and what to try first."),
            h("The perfect error report to the AI"),
            code("I clicked [what] on [page].\nExpected: [what should happen].\nActual: [what happened].\nError (full text):\n[paste the whole error, including file and line]\nThis started after: [the last change you made]", "Template"),
            exercise("decode three errors", ["In the lab app, trigger bug 1 and copy the full error text.", "Underline the error type, the message and the first file/line from your own project.", "Send it to Claude Code using the template above, and ask for a diagnosis before a fix.", "Repeat for bug 2. Log both in your bug log."], "20 min"),
            checklist(["You can find the first line that points to your own code", "Your report included what you did, expected and saw", "The AI diagnosed the cause before changing code"]),
            takeaways([
              "Errors read: type → message → file:line → stack.",
              "The first line pointing to your file is the one that matters.",
              "Give the AI the full error plus what you were doing.",
            ]),
          ),
          q: { q: "An error mentions ten files, mostly inside node_modules. Which line matters most?", o: ["The very last line, because it's the most recent", "The first line that points to a file in your own project", "Any line from node_modules, since that's where it crashed", "The line with the longest file path in the list"], a: 1, w: "node_modules is other people's packages. The first line in your own code is usually where the real problem starts." },
        },
      ],
    },
    {
      t: "The debug loop",
      pg: [
        {
          t: "Reproduce, isolate, fix, verify",
          b: join(
            lead("Random fixes waste hours. A four-step loop finds bugs systematically, and it works the same whether the bug is in your app or anyone else's."),
            goals(["Debug systematically with the four-step loop", "Handle bugs that show no error message", "Keep a bug log that speeds up future fixes"]),
            steps([
              "<b>Reproduce:</b> find the exact steps that make the bug happen every time. \"Add an expense, refresh, the list is empty.\"",
              "<b>Isolate:</b> narrow it down. Which page? Which action? Frontend, backend or database? Does it happen with any data or only some?",
              "<b>Fix:</b> give the AI the steps, the full error (if any), and your guess at the part. Ask for the cause before the change.",
              "<b>Verify:</b> repeat the exact steps. Bug gone? Did anything else break? Then commit.",
            ]),
            doc("BUGS.md", `<table><thead><tr><th>Date</th><th>What happened</th><th>Cause</th><th>Fix</th><th>Rule for next time</th></tr></thead><tbody><tr><td>Dec 9</td><td>Expenses vanished after refreshing the page</td><td>The list was saved before the new item was added, so the last item was always lost</td><td>Save after updating the list; tested by adding and refreshing 3 times</td><td>After any change to saving, test: add, refresh, check</td></tr><tr><td>Dec 11</td><td>Total showed $12.5 instead of $12.50</td><td>Amounts were displayed as raw numbers</td><td>Format every amount with one money() helper</td><td>Add to CLAUDE.md: "All money goes through money()"</td></tr></tbody></table>`),
            h("Bugs with no error message"),
            p("The hardest bugs show no error: the app runs but does the wrong thing. Three of the lab's five bugs are like this. For these, describe <b>behavior</b> precisely:"),
            example("\"When I delete the Food expense, the other three expenses disappear and only Food remains. Expected: only Food is removed.\" That's enough for the AI to spot a filter that keeps the wrong items."),
            h("Keep a bug log"),
            table(
              ["#", "Steps", "What happened", "Cause", "Fix", "Verified"],
              [["1", "Run npm run dev", "Module not found: @/lib/money", "Import from a file that doesn't exist", "Import money from @/lib/storage", "✓"]],
            ),
            p("After ten bugs you'll notice the same causes come back (missing data, wrong import, wrong comparison), and you'll start spotting them before the AI does."),
            tip("Use the lab's <code>BUG-LOG.md</code>. Logging forces you to understand the cause instead of just making the symptom go away."),
            mistakes([
              ["Fixing before reproducing.", "If you can't make it happen on purpose, you can't confirm it's fixed."],
              ["Not re-testing other features.", "Fixes often break something nearby."],
            ]),
            h("Isolate by halving"),
            p("When you don't know where a bug lives, cut the problem in half: does the data reach the backend (Network tab)? If yes, the bug is after that point; if no, it's before. Each check halves the search. Five checks narrow a big app down to one spot."),
            exercise("fix the remaining lab bugs", ["Fix lab bugs 3–5 using reproduce, isolate, fix, verify, in that order.", "For each, write the exact steps that reproduce it before asking for a fix.", "After each fix, re-run the steps and also click around nearby features.", "Add each bug, cause and fix to your bug log. Compare with the answer key afterwards."], "45 min"),
            checklist(["Every fixed bug has written reproduction steps", "You re-tested nearby features after each fix", "Your bug log has five entries"]),
            takeaways([
              "Reproduce → isolate → fix → verify → commit.",
              "No error message? Describe behavior precisely.",
              "A bug log builds your instincts fast.",
            ]),
          ),
          q: { q: "A bug only happens sometimes. What should you do before asking for a fix?", o: ["Ask the AI to add error handling everywhere", "Find the exact steps that make it happen reliably", "Wait until a user reports it with more detail", "Rewrite the feature so it works differently"], a: 1, w: "If you can't reproduce it, you can't prove a fix worked. Reliable reproduction steps come first." },
        },
        {
          t: "When the AI goes in circles",
          b: join(
            lead("Sometimes the AI tries fix after fix and makes things worse. Recognizing this early, and resetting, is one of the most valuable habits you'll build."),
            goals(["Spot the warning signs of an AI fix loop early", "Reset cleanly with Git and a fresh session", "Ask for diagnosis before more code"]),
            clip("m06-debug-without-panic", "Debugging without panic"),
            h("Warning signs"),
            table(
              ["Sign", "What's happening"],
              [
                ["The same error returns after 2+ fixes", "It's guessing, not diagnosing"],
                ["New errors appear with each fix", "Each change is breaking something else"],
                ["Files you didn't expect keep changing", "It's lost track of the actual problem"],
                ["It apologizes and tries the same idea again", "It's stuck in a loop"],
              ],
            ),
            h("The reset"),
            steps([
              "<b>Roll back</b> to the last working commit: <i>\"Revert all changes since the last commit.\"</i>",
              "<b>Start a fresh session</b> (exit and run <code>claude</code> again) so the old wrong guesses are gone.",
              "<b>Rescope:</b> describe a smaller version of the task.",
              "<b>Ask for a diagnosis first</b> (prompt below).",
            ]),
            code(`Don't change any code yet.
Here's the bug: [steps, expected, actual, full error].
List 3 possible causes, how likely each is, and a quick test to confirm each one.`, "Diagnosis-first prompt"),
            img("m06-three-causes.png", "A diagnosis-first reply: three ranked causes, each with a quick test and what would confirm it. No code was changed."),
            p("Run the quick tests, tell it which cause was confirmed, <i>then</i> ask for the fix. This one habit saves more time than anything else in this module."),
            warn("Don't keep piling fixes on a broken state hoping the next one works. Rolling back takes seconds; untangling ten bad fixes takes hours."),
            note("Finished the lab? Compare your bug log with the answer key. All five bugs: broken import, crash on empty data, amount saved as text, wrong month filter, delete removing the wrong items."),
            h("The reset prompt"),
            code("We've tried several fixes that didn't work, so I've reverted them.\nDon't write code yet. Read the relevant files and explain:\n1. what this feature is supposed to do,\n2. where the data flows,\n3. the two most likely causes of: [the bug].\nThen propose the smallest change to test the most likely cause.", "Use after a rollback"),
            exercise("practice a reset", ["Take any bug that needed more than two attempts.", "Run <code>git restore .</code> to drop the failed attempts.", "Exit Claude Code and start a fresh session.", "Send the reset prompt and compare how direct the new answer is."], "15 min"),
            teen("A fresh session in Copilot means a <b>new chat</b>: click the <b>+</b> (New Chat) button at the top of the Copilot Chat panel. Keep <b>Agent</b> mode on and send the reset prompt there. The old chat stays in the history if you need it."),
            checklist(["You recognize the warning signs listed above", "You've done at least one clean rollback", "The fresh session diagnosed before changing code"]),
            takeaways([
              "Two failed fixes = stop and reset.",
              "Roll back, fresh session, smaller task, diagnosis first.",
              "Diagnosis before code breaks the loop.",
            ]),
          ),
          q: { q: "Each new AI fix breaks something that worked before. What's happening, and what's the move?", o: ["The app is too big; split it into two separate apps", "Fixes are stacking up; roll back, start fresh, ask for a diagnosis", "The AI is right but needs more attempts to finish", "The bug is in Node.js itself; reinstall Node"], a: 1, w: "Layered fixes on a wrong theory make things worse. A clean rollback and a fresh diagnosis break the loop." },
        },
      ],
    },
  ],
  x: [
    { q: "Where do you see frontend errors?", o: ["The browser console", "The hosting dashboard", "Your Git history", "The database editor"], a: 0 },
    { q: "A 500 status code means:", o: ["The request was wrong", "The server crashed or errored", "Success", "Not logged in"], a: 1 },
    { q: "In an error message, the file and line number tell you:", o: ["Where the problem happened", "When the code was last changed", "Which commit caused the bug", "How serious the problem is"], a: 0 },
    { q: "'Cannot read properties of undefined' often means:", o: ["Data had not loaded or didn't exist yet", "The browser is out of memory and must restart", "A font or image file failed to download", "The internet connection dropped for a moment"], a: 0 },
    { q: "What is the first step of the debug loop?", o: ["Fix", "Reproduce", "Rewrite", "Ask the AI"], a: 1 },
    { q: "What does 'isolate' mean in the debug loop?", o: ["Narrow down which part causes the bug", "Copy the project into a separate folder", "Turn off other apps while you debug", "Ask the AI to rewrite the broken file"], a: 0 },
    { q: "A bug shows no error message. How should you report it?", o: ["Tell the AI the feature is broken and ask it to fix it", "Describe the exact steps, expected and actual behavior", "Paste the whole project and ask the AI to find bugs", "Wait until an error message appears, then report it"], a: 1 },
    { q: "Which is a sign the AI is going in circles?", o: ["The same error keeps returning", "It asks a clarifying question", "It changes several files at once", "It writes a long explanation"], a: 0 },
    { q: "What does 'verify' check besides the bug being gone?", o: ["That nothing else broke", "That the code got shorter", "That the AI agrees it's fixed", "That the commit message is clear"], a: 0 },
    { q: "The Network tab shows the save request never left the browser. Where is the bug?", o: ["In the frontend, before the request is sent", "In the database's security rules", "In the server's environment variables", "In the hosting provider's network"], a: 0 },
  ],
};

export default m06;
