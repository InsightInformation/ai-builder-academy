import type { Module } from "../types";
import { code, example, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, warn } from "../h";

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
            h("The three places"),
            table(
              ["Place", "How to open it", "What shows up here"],
              [
                ["<b>1. Terminal</b>", "The tab running <code>npm run dev</code> (or Vercel → Logs when live)", "Build errors, server crashes, backend problems"],
                ["<b>2. Browser console</b>", "Right-click → Inspect → <b>Console</b> tab", "Frontend errors: the page's code failing"],
                ["<b>3. Network tab</b>", "Right-click → Inspect → <b>Network</b> tab", "Requests that failed, with a status code"],
              ],
            ),
            shot("The same error seen in the terminal, the console and the Network tab"),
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
            takeaways([
              "Check the terminal, the console, then the Network tab.",
              "Status codes point to who's at fault.",
              "The lab app has 5 bugs. Find them all.",
            ]),
          ),
          q: { q: "A request fails with status 403. What is the likely cause?", o: ["The server crashed while handling it", "A login or permission problem", "The page address has a typo", "The request took too long"], a: 1, w: "403 means logged in but not allowed, often a permission rule like RLS." },
        },
        {
          t: "Read the error top to bottom",
          b: join(
            lead("Error messages look like gibberish at first, but they follow a pattern. Once you see it, most errors tell you exactly where the problem is."),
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
            shot("The browser console showing this error with the file and line circled"),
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
            takeaways([
              "Errors read: type → message → file:line → stack.",
              "The first line pointing to your file is the one that matters.",
              "Give the AI the full error plus what you were doing.",
            ]),
          ),
          q: { q: "What should you give the AI when reporting an error?", o: ["A short summary in your own words", "The full error text plus what you were doing", "Just the name of the file that failed", "A screenshot of the page with no error text"], a: 1, w: "The exact text includes the file and line, which is what the AI needs." },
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
            steps([
              "<b>Reproduce:</b> find the exact steps that make the bug happen every time. \"Add an expense, refresh, the list is empty.\"",
              "<b>Isolate:</b> narrow it down. Which page? Which action? Frontend, backend or database? Does it happen with any data or only some?",
              "<b>Fix:</b> give the AI the steps, the full error (if any), and your guess at the part. Ask for the cause before the change.",
              "<b>Verify:</b> repeat the exact steps. Bug gone? Did anything else break? Then commit.",
            ]),
            shot("A filled-in bug log with two entries"),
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
            takeaways([
              "Reproduce → isolate → fix → verify → commit.",
              "No error message? Describe behavior precisely.",
              "A bug log builds your instincts fast.",
            ]),
          ),
          q: { q: "What is the first step of the debug loop?", o: ["Fix", "Reproduce", "Rewrite", "Ask the AI"], a: 1, w: "If you can't make the bug happen on purpose, you can't confirm it's fixed." },
        },
        {
          t: "When the AI goes in circles",
          b: join(
            lead("Sometimes the AI tries fix after fix and makes things worse. Recognizing this early, and resetting, is one of the most valuable habits you'll build."),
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
            shot("Claude listing three possible causes with a test for each"),
            p("Run the quick tests, tell it which cause was confirmed, <i>then</i> ask for the fix. This one habit saves more time than anything else in this module."),
            warn("Don't keep piling fixes on a broken state hoping the next one works. Rolling back takes seconds; untangling ten bad fixes takes hours."),
            note("Finished the lab? Compare your bug log with the instructor walkthrough video. All five bugs: broken import, crash on empty data, amount saved as text, wrong month filter, delete removing the wrong items."),
            takeaways([
              "Two failed fixes = stop and reset.",
              "Roll back, fresh session, smaller task, diagnosis first.",
              "Diagnosis before code breaks the loop.",
            ]),
          ),
          q: { q: "The AI has made three failed fixes in a row. Best next move?", o: ["Ask for a fourth fix and tell the AI to try much harder this time", "Roll back and ask for a diagnosis before any code changes", "Switch to a different AI tool and paste the same request in", "Hide the error message so users don't see it while you wait"], a: 1, w: "A clean slate plus diagnosis breaks the loop of guessing." },
        },
      ],
    },
  ],
  x: [
    { q: "Where do you see frontend errors?", o: ["The browser console", "The hosting dashboard", "Your Git history", "The database editor"], a: 0 },
    { q: "A 500 status code means:", o: ["The request was wrong", "The server crashed or errored", "Success", "Not logged in"], a: 1 },
    { q: "In an error message, the file and line number tell you:", o: ["Where the problem happened", "When the code was last changed", "Which commit caused the bug", "How serious the problem is"], a: 0 },
    { q: "'Cannot read properties of undefined' often means:", o: ["Data had not loaded or didn't exist yet", "The browser is out of memory and must restart", "A font or image file failed to download", "The internet connection dropped for a moment"], a: 0 },
    { q: "What does 'isolate' mean in the debug loop?", o: ["Narrow down which part causes the bug", "Copy the project into a separate folder", "Turn off other apps while you debug", "Ask the AI to rewrite the broken file"], a: 0 },
    { q: "A bug shows no error message. How should you report it?", o: ["Tell the AI the feature is broken and ask it to fix it", "Describe the exact steps, expected and actual behavior", "Paste the whole project and ask the AI to find bugs", "Wait until an error message appears, then report it"], a: 1 },
    { q: "Which is a sign the AI is going in circles?", o: ["The same error keeps returning", "It asks a clarifying question", "It changes several files at once", "It writes a long explanation"], a: 0 },
    { q: "What does 'verify' check besides the bug being gone?", o: ["That nothing else broke", "That the code got shorter", "That the AI agrees it's fixed", "That the commit message is clear"], a: 0 },
  ],
};

export default m06;
