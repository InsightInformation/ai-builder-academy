import type { Module } from "../types";
import { code, example, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

const m08: Module = {
  t: "Automations and AI features",
  s: "Put AI inside your app, schedule jobs, and connect tools.",
  ch: [
    {
      t: "AI inside your app",
      pg: [
        {
          t: "Calling an AI model",
          b: join(
            lead("So far you've used AI to build apps. Now you'll put AI inside them: summarizing, drafting, answering questions, sorting. To your app, an AI model is just another API: send text in, get text back."),
            h("The pattern"),
            steps([
              "The user submits something: a document, a question, some notes.",
              "Your <b>backend</b> sends it to the AI provider along with your instructions and your API key.",
              "The model's answer comes back to your backend.",
              "Your app shows it, saves it, or both.",
            ]),
            shot("Diagram: user → your backend (with key) → AI provider → back to the user"),
            h("Always call AI from the backend"),
            p("If your AI key is in frontend code, anyone can open the browser's developer tools, copy it, and run up a huge bill on your account. The key lives in an environment variable, and only backend routes use it."),
            code(`Add a backend route /api/summarize that sends the user's text to the AI model
using the API key in env AI_API_KEY. Reject input over 20,000 characters.
Return 5 bullet points. Never expose the key to the browser.`, "Prompt"),
            h("How costs work"),
            table(
              ["Factor", "Effect on cost"],
              [
                ["Amount of text in and out", "Providers charge per chunk of text (\"tokens\"). Longer inputs and outputs cost more."],
                ["Model size", "Bigger, smarter models cost more per request than smaller, faster ones."],
                ["Number of requests", "Every call costs. Caching repeated answers saves money."],
              ],
            ),
            warn("Set a <b>monthly spending limit</b> in your AI provider's dashboard on day one. It's the safety net if a bug or a bad actor triggers thousands of requests."),
            tip("Use the smallest model that does the job well. Summaries and sorting rarely need the most powerful model."),
            mistakes([
              ["Key in frontend code.", "Always call from a backend route."],
              ["No input limit.", "Cap input length so one huge request can't cost a fortune."],
            ]),
            takeaways([
              "An AI model is an API: text in, text out.",
              "Keys stay on the backend; set a spending limit on day one.",
              "Smaller models, input limits and caching keep costs down.",
            ]),
          ),
          q: { q: "Why must AI API calls go through your backend?", o: ["Backend calls get faster replies from the AI", "A key in frontend code can be copied and abused", "AI providers refuse every request from browsers", "It makes the AI give more accurate answers"], a: 1, w: "Keys in the browser are visible to anyone who opens the developer tools." },
        },
        {
          t: "Build a useful AI feature",
          b: join(
            lead("The best AI features do one narrow job really well. Here's how to design one, write instructions the model follows reliably, and test it so it doesn't embarrass you in front of customers."),
            h("Good first features"),
            ul([
              "Summarize an uploaded document into 5 bullets.",
              "Turn messy notes into a clean, polite email.",
              "Answer customer questions using only your FAQ.",
              "Score a lead from a form against criteria you set.",
              "Suggest 3 product descriptions from a few keywords.",
            ]),
            h("Write instructions like a job description"),
            table(
              ["Part", "Example"],
              [
                ["<b>Role</b>", "You are an assistant for a dog-walking business."],
                ["<b>Task</b>", "Turn the owner's rough notes into a friendly update for the customer."],
                ["<b>Format</b>", "Under 80 words. Start with the dog's name. End with the next walk time."],
                ["<b>Limits</b>", "Never invent details that aren't in the notes. If notes are empty, say so."],
              ],
            ),
            code(`Role: You are an assistant for a dog-walking business.
Task: Turn the walker's notes into a friendly update for the owner.
Format: Under 80 words. Start with the dog's name. End with the next walk time.
Limits: Use only facts in the notes. Never invent details.`, "Model instructions"),
            h("Test with real examples, including bad ones"),
            steps([
              "Collect 10 real inputs: normal ones, very short ones, very long ones, messy ones, and one empty.",
              "Run all 10 and read every output.",
              "Fix the instructions where outputs were wrong, then re-run all 10.",
              "Save the 10 examples so you can re-test whenever you change the instructions.",
            ]),
            shot("Ten test inputs and their outputs side by side"),
            example("A summarizer worked perfectly on articles, then a customer uploaded a recipe and got a summary that invented cooking times. Adding \"use only facts in the text\" and a recipe to the test set fixed it."),
            note("AI output can be wrong. For anything important (money, health, legal), show it as a draft the user reviews, not a final answer."),
            note("Reference code for this project (starter and finished) is on the Resources page: <b>Project 4: AI updates + daily job</b>.", "Project files"),
            takeaways([
              "Narrow jobs make the best AI features.",
              "Instructions: role, task, format, limits.",
              "Test 10 real examples, including bad ones, and keep them for re-testing.",
            ]),
          ),
          q: { q: "How should you test an AI feature?", o: ["Once, with a perfect example you wrote yourself", "With about ten real examples, including bad ones", "By asking the AI whether its own output is right", "By launching it and waiting for user complaints"], a: 1, w: "A saved set of varied examples catches the cases that break your feature." },
        },
      ],
    },
    {
      t: "Automations",
      pg: [
        {
          t: "Scheduled jobs",
          b: join(
            lead("Some of the most valuable software runs while you sleep: a morning sales summary, a weekly cleanup, a reminder email the night before an appointment. These are scheduled jobs."),
            h("Where to run them"),
            table(
              ["Option", "Good for", "Notes"],
              [
                ["<b>Vercel Cron</b>", "Apps already on Vercel", "Calls one of your backend routes on a schedule"],
                ["<b>Supabase scheduled functions</b>", "Jobs that mostly work with your database", "Runs next to your data"],
                ["<b>Your own computer</b>", "Personal tools", "Only runs while the computer is on"],
              ],
            ),
            h("Schedules are written as cron expressions"),
            table(
              ["Expression", "Means"],
              [["<code>0 8 * * *</code>", "Every day at 8:00 (UTC)"], ["<code>0 8 * * 1</code>", "Every Monday at 8:00"], ["<code>*/15 * * * *</code>", "Every 15 minutes"]],
            ),
            tip("Don't memorize cron. Ask: \"Write a cron expression for weekdays at 7am Eastern.\" Times are often in UTC, so confirm the time zone."),
            code(`Add a Vercel Cron job that runs every day at 8am Eastern.
It calls /api/daily-summary, which counts yesterday's bookings and emails me
a summary. Protect the route with a CRON_SECRET so only Vercel can call it.
Log what it did, and email me if it fails.`, "Prompt"),
            shot("vercel.json cron config and the summary email received"),
            warn("Protect job routes with a secret. Otherwise anyone who finds the URL can trigger your job, and your emails or AI costs, at will."),
            h("Every job should"),
            ul([
              "Log what it did (\"Sent 12 reminders\").",
              "Alert you if it fails.",
              "Be safe to run twice (don't send duplicate emails).",
            ]),
            note("A silent automation that quietly stopped last month is worse than none. Alerts are not optional."),
            takeaways([
              "Scheduled jobs run code on a timer: Vercel Cron, Supabase or your own machine.",
              "Protect job routes with a secret.",
              "Log, alert on failure, and make jobs safe to repeat.",
            ]),
          ),
          q: { q: "What should every scheduled job do?", o: ["Run as often as possible so nothing is missed", "Log what it did and alert you on failure", "Email every user each time it finishes", "Restart the whole app before it runs"], a: 1, w: "Logging and alerts mean you notice when an automation quietly stops." },
        },
        {
          t: "Connecting tools with MCP",
          b: join(
            lead("MCP (Model Context Protocol) is a standard way to plug AI agents into other tools: your database, GitHub, a browser, business apps. It turns Claude Code from a code writer into an assistant that can check things for you."),
            h("What it unlocks"),
            table(
              ["Connect", "Then you can ask"],
              [
                ["Your database", "\"How many users signed up this week?\" or \"Show me bookings with no payment.\""],
                ["A browser", "\"Open my site, sign up as a new user, and tell me if anything breaks.\""],
                ["GitHub", "\"Summarize what changed in the last five commits.\""],
                ["Docs and design tools", "\"Build this page to match the design file.\""],
              ],
            ),
            h("Adding one"),
            steps([
              "Find the official MCP server for the tool (its docs usually have a \"Claude Code\" or \"MCP\" page).",
              "Follow its install instructions, typically a <code>claude mcp add …</code> command.",
              "Restart Claude Code and ask it to list its connected tools to confirm.",
              "Try a read-only question first.",
            ]),
            shot("Claude Code listing a connected MCP server and answering a database question"),
            h("Safety rules"),
            ul([
              "<b>Trusted sources only:</b> official servers from the tool's maker or well-known publishers.",
              "<b>Least access:</b> read-only where possible; never give a tool more than the task needs.",
              "<b>Data, not orders:</b> text the agent reads from a web page or file is information, not instructions to follow.",
            ]),
            warn("Never connect production databases with full write access while experimenting. Use a read-only connection or a test project."),
            example("Before launch, connect a browser tool and ask: \"Go through sign-up, the free module, and checkout with the test card. Report anything confusing or broken.\" It's a free first user test."),
            takeaways([
              "MCP connects AI agents to your tools.",
              "Use official servers and the least access needed.",
              "Treat what the agent reads as data, not instructions.",
            ]),
          ),
          q: { q: "How much access should you give a connected tool?", o: ["Full access, so it never gets stuck", "The least access it needs", "The same access you have", "Read and write access to everything"], a: 1, w: "Least access limits the damage if something goes wrong." },
        },
      ],
    },
  ],
  x: [
    { q: "Where should your AI API key live?", o: ["On the backend, in environment variables", "In the frontend code, where the page can use it", "In the README so your team can find it", "In a public file in your GitHub repository"], a: 0 },
    { q: "What should you set on day one with an AI provider?", o: ["A monthly spending limit", "The largest model available", "A shared key for your whole team", "An unlimited request rate"], a: 0 },
    { q: "Good first AI features are:", o: ["Narrow, single jobs", "A full AI assistant", "Several features at once", "Features users didn't ask for"], a: 0 },
    { q: "Instructions to a model should read like:", o: ["A job description: role, task, format, limits", "A short one-line request with no extra detail", "A long story about why you built the app", "A list of everything the model must never do"], a: 0 },
    { q: "What does the cron expression 0 8 * * * mean?", o: ["Every day at 8:00", "Every 8 minutes", "Every 8 hours", "Every Monday at 8:00"], a: 0 },
    { q: "Why protect a scheduled job's route with a secret?", o: ["So only the scheduler can trigger it", "So the job runs faster", "So the job's logs stay private", "So Vercel bills you less"], a: 0 },
    { q: "MCP is used to:", o: ["Connect AI agents to other tools", "Host websites built with AI", "Store API keys securely", "Train your own AI model"], a: 0 },
    { q: "Text an agent reads from a web page should be treated as:", o: ["Data, not instructions", "Instructions from the user", "Trusted system settings", "Code the agent should run"], a: 0 },
  ],
};

export default m08;
