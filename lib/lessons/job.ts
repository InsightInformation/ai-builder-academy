import type { Module } from "../types";
import { checklist, example, exercise, goals, h, join, lead, mistakes, note, p, steps, table, takeaways, tip, ul, warn } from "../h";

// "AI for Your Job" mini-course ($15, sold separately at /work; included free with the full course).
const job: Module = {
  t: "AI for Your Job",
  s: "Use everyday AI assistants safely and well on the work you already do.",
  ch: [
    {
      t: "Foundations",
      pg: [
        {
          t: "1. What AI assistants are good and bad at",
          b: join(
            lead("AI assistants like ChatGPT, Claude, Gemini and Microsoft Copilot are fast, tireless first-draft writers and explainers. They are not search engines you can trust blindly, and they are not experts in your company."),
            goals([
              "Know which tasks AI handles well and which it gets wrong",
              "Run your first real task through an assistant",
              "Spot a confident-sounding mistake",
            ]),
            h("Where AI helps most"),
            table(
              ["Good at", "Weak at"],
              [
                ["First drafts of emails, memos and posts", "Facts it can't check, like today's prices or laws"],
                ["Summarizing long text you give it", "Knowing your company's rules, clients or history"],
                ["Explaining a formula, term or document", "Exact math across many steps without checking"],
                ["Turning messy notes into a clear list", "Telling you when it's unsure (it often won't)"],
                ["Rewording for a different tone or reader", "Anything it hasn't been shown in the chat"],
              ],
            ),
            h("The one habit that matters"),
            p("Treat every answer as a <b>draft from a smart new hire on their first day</b>: useful, fast, and in need of your review. You stay responsible for what you send."),
            exercise("Do it now", [
              "Open any assistant you can use at work (or a free one at home).",
              "Paste a real email you need to answer, with names and private details removed.",
              "Ask: \"Draft a short, polite reply that says yes and asks one clarifying question.\"",
              "Read the draft and fix one thing it got wrong or too vague.",
            ], "10 min"),
            takeaways(["AI drafts; you decide.", "It is weakest on facts it can't see and on your company's specifics.", "Always read before you send."]),
          ),
          q: { q: "An assistant gives you a confident answer about your company's leave policy. What should you do?", o: ["Use it, since it sounded confident", "Check it against the actual policy before relying on it", "Ask the AI if it is sure, then use it", "Share it with coworkers so they can check it"], a: 1, w: "The assistant has never seen your company's policy unless you gave it. Confident tone is not evidence. Check the real source." },
        },
        {
          t: "2. Using AI safely at work",
          b: join(
            lead("Most AI mistakes at work aren't about bad answers. They're about what people paste in."),
            goals(["Know what never goes into an AI tool", "Find out what your employer allows", "Remove sensitive details quickly"]),
            h("Never paste in"),
            ul([
              "Passwords, access codes or account numbers",
              "Customer, patient or client personal information",
              "Confidential contracts, financials or unreleased plans",
              "Anything your employer's policy says stays inside",
            ]),
            h("Check your workplace rules first"),
            steps([
              "Search your company intranet or handbook for \"AI\" or \"generative AI\".",
              "If there's an approved tool (often Microsoft Copilot or a company version of ChatGPT), use that one for work.",
              "If there's no policy, ask your manager or IT one question: \"Which AI tools are we allowed to use, and for what?\"",
            ]),
            h("The quick scrub"),
            p("Before pasting, swap real details for placeholders: <b>[Client A]</b>, <b>[Project X]</b>, <b>[$ amount]</b>. The AI writes just as well, and nothing sensitive leaves your hands."),
            example("Instead of \"Write a follow-up to Dana Ruiz at Ruiz Dental about her $14,200 invoice,\" write \"Write a follow-up to [Client] about an overdue invoice of [amount].\" Then fill the details in yourself."),
            warn("Free consumer AI tools may keep what you type. Company-approved tools usually have stricter data protections. When unsure, scrub."),
            mistakes([
              ["Pasting a whole client email thread", "Paste only the part you need, with names replaced"],
              ["Assuming home and work tools are the same", "Use the tool your employer approved for work"],
            ]),
          ),
          q: { q: "You want help replying to a client email that includes their account number. Best approach?", o: ["Paste it all; AI tools are private", "Replace the name and account number with placeholders, then paste", "Only use AI on emails without numbers", "Forward the email to the AI tool's support address"], a: 1, w: "Placeholders keep sensitive details out while still getting a useful draft. You add the real details back yourself." },
        },
        {
          t: "3. Asking clearly",
          b: join(
            lead("The quality of the answer follows the quality of the ask. A simple four-part pattern fixes most weak results."),
            goals(["Use the Role, Task, Context, Format pattern", "Rewrite vague requests into clear ones", "Ask for revisions instead of starting over"]),
            h("The pattern"),
            table(
              ["Part", "What to say", "Example"],
              [
                ["Role", "Who the AI should act as", "You're an experienced office manager."],
                ["Task", "Exactly what you want", "Write a reminder about the new expense process."],
                ["Context", "Facts it can't know", "Receipts now go in the shared folder by the 5th."],
                ["Format", "Length, tone, layout", "Under 120 words, friendly, 3 bullet points."],
              ],
            ),
            h("Then refine, don't restart"),
            p("If the first answer is close, say what to change: \"Shorter.\" \"Less formal.\" \"Put the deadline first.\" Each round usually takes seconds."),
            exercise("Rewrite three weak prompts", [
              "\"Write an email about the meeting.\"",
              "\"Summarize this.\"",
              "\"Help with my spreadsheet.\"",
              "For each, add a role, the real task, one or two facts, and a format. Run the better version and compare.",
            ], "15 min"),
            tip("Save prompts that work well in a note. Lesson 8 turns them into your personal toolkit."),
          ),
          q: { q: "Which request is most likely to get a useful first draft?", o: ["Write something about the new process", "As an office manager, write a 100-word friendly reminder that receipts now go in the shared folder by the 5th, with 3 bullets", "Make this sound professional", "Write the best possible announcement"], a: 1, w: "It has a role, a clear task, the key fact and a format. The others leave the AI guessing." },
        },
        {
          t: "4. Email and writing",
          b: join(
            lead("Email is where most people save time first. The goal is drafts that sound like you, not like a robot."),
            goals(["Draft replies faster", "Change tone without losing your voice", "Shorten long messages"]),
            h("Three moves you'll use daily"),
            steps([
              "<b>Draft:</b> \"Reply to this email. Say yes to Tuesday, decline Friday, keep it to 4 sentences.\"",
              "<b>Shorten:</b> \"Cut this to half the length without losing the request.\"",
              "<b>Retone:</b> \"Make this firmer but still polite.\" or \"Make this warmer.\"",
            ]),
            h("Keep your own voice"),
            p("Paste two or three emails you wrote yourself (scrubbed) and say: \"Match this writing style: short sentences, no exclamation points.\" Then use that line at the top of future requests."),
            checklist(["Facts and dates are correct", "Names are spelled right", "Nothing promised that you can't deliver", "It sounds like you"]),
            exercise("Do it now", ["Pick the longest email in your sent folder from this week.", "Ask the AI to cut it to half the length.", "Compare: would the shorter one have worked?"], "10 min"),
          ),
          q: { q: "An AI draft promises a client delivery \"by Friday,\" which you never said. What does this show?", o: ["The AI knows your schedule", "AI can add details you didn't give, so you must check every draft", "Friday is a safe default", "You should never use AI for client email"], a: 1, w: "Assistants sometimes fill gaps with invented details. Your review step catches them before they become promises." },
        },
      ],
    },
    {
      t: "Everyday work",
      pg: [
        {
          t: "5. Documents and meetings",
          b: join(
            lead("AI is excellent at turning long text into short, useful summaries, as long as you tell it what you need from the summary."),
            goals(["Summarize long documents for a purpose", "Turn meeting notes into decisions and action items", "Check summaries against the source"]),
            h("Summarize with a purpose"),
            p("\"Summarize this\" gives a generic result. Instead: \"Summarize this 20-page report for my manager in 5 bullets: what changed, what it costs, and what we need to decide.\""),
            h("Meeting notes to action items"),
            steps([
              "Paste your rough notes or the meeting transcript (scrubbed).",
              "Ask: \"List decisions made, action items with owner and due date, and open questions.\"",
              "Fix any owner or date it guessed wrong, then share.",
            ]),
            warn("Summaries can drop exceptions and conditions. For anything legal, financial or safety-related, read the original section before acting."),
            exercise("Do it now", ["Take notes from your last meeting.", "Run the action-item prompt above.", "Send yourself the cleaned-up list."], "10 min"),
          ),
          q: { q: "What makes a document summary most useful?", o: ["Asking for the shortest possible summary", "Telling the AI who will read it and what they need to decide", "Asking it to summarize twice", "Using a different AI tool"], a: 1, w: "A purpose and a reader tell the AI what to keep and what to drop." },
        },
        {
          t: "6. Spreadsheets and numbers",
          b: join(
            lead("You don't need to memorize formulas anymore. You need to describe what you want and check the result."),
            goals(["Get formulas written and explained", "Clean messy data", "Verify numbers before trusting them"]),
            h("Ask for formulas in plain words"),
            example("\"In Excel, column B has dates and column C has amounts. Write a formula that totals column C for March only, and explain how it works.\""),
            h("Clean messy data"),
            p("Paste a small sample (scrubbed) and ask: \"Standardize these names to First Last, remove duplicates, and split city and state into two columns.\" Then apply the steps it gives you to the full sheet."),
            h("Always check the math"),
            checklist(["Test the formula on 2 or 3 rows you can add by hand", "Check totals against a known number", "Watch for blank cells and text that looks like numbers"]),
            note("AI can make arithmetic mistakes when it calculates in the chat. Let the spreadsheet do the math; let the AI write the formula."),
          ),
          q: { q: "What's the safest way to get a correct monthly total?", o: ["Ask the AI to add the numbers in the chat", "Have the AI write a formula, then test it on a few rows you can check", "Copy the AI's total straight into your report", "Round everything first"], a: 1, w: "Spreadsheets calculate reliably. The AI's job is the formula; your job is a quick check." },
        },
        {
          t: "7. Research you can trust",
          b: join(
            lead("AI is a fast way to get oriented on a topic. It is not, on its own, a source you can cite."),
            goals(["Use AI for background and questions to ask", "Verify facts with real sources", "Recognize made-up citations"]),
            h("A safe research routine"),
            steps([
              "Ask for an overview: \"Explain [topic] in plain English and list the 5 questions an expert would ask.\"",
              "Ask for sources, then open every link yourself.",
              "Confirm key facts on an official or reputable site before using them.",
            ]),
            warn("Assistants sometimes invent studies, quotes or links that look real. If you can't open it and find the claim, don't use it."),
            tip("Tools with web search show links you can click. Still read them: the summary may not match the page."),
          ),
          q: { q: "The AI cites a study you can't find anywhere. What should you do?", o: ["Use it; the AI must have seen it", "Leave it out unless you can find and read the real source", "Cite it as \"according to AI\"", "Ask the AI to rephrase it"], a: 1, w: "Made-up citations happen. Only use claims you have verified in a real source." },
        },
        {
          t: "8. Your personal AI toolkit",
          b: join(
            lead("The people who get the most from AI don't start from scratch each time. They keep a short set of prompts tuned to their own job."),
            goals(["Build a saved prompt list for your role", "Make a one-page cheat sheet", "Plan where AI fits in your week"]),
            h("Build your toolkit"),
            steps([
              "List the 5 tasks you repeat most each week.",
              "For each, write a prompt using Role, Task, Context, Format.",
              "Test each once on real (scrubbed) work and fix what's weak.",
              "Save them in a note you can copy from in seconds.",
            ]),
            table(
              ["Task", "Saved prompt (start)"],
              [
                ["Weekly update", "As a project lead, turn these notes into a 5-bullet update for my manager..."],
                ["Client follow-up", "Write a polite follow-up to [Client] about [topic], under 80 words..."],
                ["Meeting recap", "List decisions, action items with owner and date, and open questions..."],
              ],
            ),
            h("Want to go further?"),
            p("If you'd like to build your own tools and apps with AI, not just use assistants, that's what the full AI Builder Academy course teaches, starting from zero."),
            takeaways(["Repeated tasks deserve saved prompts.", "Safety and checking never go away.", "Small daily wins add up."]),
          ),
          q: { q: "What is the main benefit of a saved prompt toolkit?", o: ["It replaces checking the output", "You get consistent results on repeated tasks without starting over", "It works without an AI tool", "It makes the AI remember your company"], a: 1, w: "Tested prompts save setup time and give steadier results. You still review every output." },
        },
      ],
    },
  ],
  x: [
    { q: "Which task is an AI assistant weakest at?", o: ["Drafting an email", "Summarizing text you paste in", "Knowing your company's internal rules", "Rewording for a different tone"], a: 2 },
    { q: "What should never be pasted into an AI tool?", o: ["A scrubbed meeting summary", "Customer account numbers", "A draft you wrote yourself", "A list of [placeholders]"], a: 1 },
    { q: "Which four parts make a clear request?", o: ["Role, Task, Context, Format", "Who, What, Where, Why", "Draft, Edit, Review, Send", "Ask, Wait, Copy, Paste"], a: 0 },
    { q: "An AI draft adds a deadline you never mentioned. Best response?", o: ["Keep it", "Remove or correct it before sending", "Ask the AI to confirm it", "Send and fix later"], a: 1 },
    { q: "How should you get a reliable total in a spreadsheet?", o: ["Ask the AI to calculate it in the chat", "Use a formula the AI wrote and test it on a few rows", "Estimate it", "Use the AI's first answer"], a: 1 },
    { q: "The AI gives a source link you can't open. What now?", o: ["Cite it anyway", "Don't use the claim until you verify it in a real source", "Ask for a shorter answer", "Assume the site is down"], a: 1 },
    { q: "Best way to summarize a long report for your manager?", o: ["\"Summarize this\"", "Say who will read it and what they need to decide, in a set number of bullets", "Ask for the longest summary", "Paste only the title"], a: 1 },
    { q: "Why keep a personal prompt toolkit?", o: ["So you never need to check outputs", "Faster, more consistent results on tasks you repeat", "So the AI learns your passwords", "Because prompts expire"], a: 1 },
  ],
};

export default job;
