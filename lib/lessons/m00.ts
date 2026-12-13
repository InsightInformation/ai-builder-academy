import type { Module } from "../types";
import { code, example, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

const m00: Module = {
  t: "Start here: ship in 60 minutes",
  s: "Publish a real web page today and learn the loop every AI build follows.",
  ch: [
    {
      t: "How this course works",
      pg: [
        {
          t: "Welcome: what you'll build",
          b: join(
            lead("Over the next six weeks you'll go from never having written code to launching your own software on the internet. Not by memorizing a programming language, but by learning to direct AI the way a lead engineer directs a team."),
            h("What you'll have by the end"),
            ul([
              "<b>Five live apps</b>, each with a public link you can send to anyone: a landing page, a personal tool, an app with user accounts, an app that takes payments, and an AI-powered tool.",
              "<b>A capstone product</b> built around your own idea, with a landing page and real sign-ups.",
              "<b>A certificate of completion</b> with a unique ID anyone can verify online.",
              "<b>A repeatable method</b> you can use on every idea you have from now on.",
            ]),
            h("How every module works"),
            steps([
              "<b>Read</b> short lesson pages like this one. Each takes 5 to 10 minutes and shows you exactly what to click and type.",
              "<b>Answer</b> the knowledge check at the bottom of each page. It's one question to make sure the key idea landed. You can't get it \"wrong\" in a way that hurts you; it simply shows you the right answer and why.",
              "<b>Build</b> the module's project, following the steps and screenshots.",
              "<b>Pass</b> the unit test at the end with 80% or higher to unlock the next module. If you miss, review the lessons and retake it after a 15-minute break.",
            ]),
            shot("Course reader showing a lesson, the knowledge check and the progress meter"),
            h("What you need"),
            table(
              ["Need", "Details"],
              [
                ["A computer", "Mac or Windows laptop or desktop. A Chromebook or tablet won't work for later modules."],
                ["Internet", "Any normal home connection."],
                ["About 5 hours a week", "Lessons are short; you can do one on a lunch break."],
                ["An AI coding tool", "We use Claude Code. It needs a paid Claude plan, roughly the cost of a streaming subscription. Module 2 covers setup and alternatives."],
                ["Free accounts", "GitHub, Vercel, Supabase and Stripe all have free tiers. You'll create them as you need them."],
              ],
            ),
            note("You don't need to understand everything the first time. Every idea comes back several times across the course, and each time it'll make more sense."),
            takeaways([
              "You'll ship five live apps and a capstone built on your own idea.",
              "Each module: read, answer the check, build, pass the unit test at 80%.",
              "You need a computer, about 5 hours a week, and a paid AI coding tool.",
            ]),
          ),
          q: { q: "What score do you need on a unit test to unlock the next module?", o: ["50%", "70%", "80%", "100%"], a: 2, w: "80% or higher unlocks the next module. After a failed attempt you review and can retake it 15 minutes later." },
        },
        {
          t: "The build loop",
          b: join(
            lead("Every piece of software you'll build in this course, from a one-page site to an app that takes payments, comes from repeating one simple loop. Learn it now and the rest of the course is practice."),
            h("The four steps"),
            steps([
              "<b>Describe</b> what you want in plain, specific words. Who is it for, what should it do, what should it look like?",
              "<b>Generate:</b> the AI writes the code. This takes seconds.",
              "<b>Test:</b> open what it made and use it like a real person would. Click everything. Try to break it.",
              "<b>Fix:</b> tell the AI exactly what's wrong: what you did, what you expected, and what actually happened.",
            ]),
            p("Then you go around again, adding the next small piece. A finished app is just this loop repeated 20, 50 or 200 times."),
            shot("Diagram of the describe, generate, test, fix loop"),
            h("Where beginners go wrong"),
            p("Most people stop after step 2. The AI produces something that looks good, and they assume it works. Then they find out later, usually in front of a customer, that the signup form doesn't actually save anything."),
            p("Builders live in steps 3 and 4. The skill you're learning isn't typing code. It's <b>running this loop quickly and calmly</b>: noticing what's wrong and describing it precisely."),
            h("Vague vs specific"),
            table(
              ["Vague (slow, frustrating)", "Specific (fast)"],
              [
                ["Make a website for my business.", "Make a one-page site for a dog-walking business in Tampa. Headline, three benefits, prices, and a form to book a free first walk."],
                ["It's broken.", "When I click Submit with an empty email, nothing happens. I expected an error message under the field."],
                ["Make it look better.", "Make the headline bigger, use a dark navy background for the top section, and put the button in bright red."],
              ],
            ),
            example("A good fix request has three parts. <b>What I did:</b> clicked Book with all fields filled. <b>What I expected:</b> a thank-you message. <b>What happened:</b> the page reloaded and the form cleared."),
            mistakes([
              ["Accepting the first version.", "Always test before moving on, even if it looks perfect."],
              ["Asking for everything at once.", "Big requests produce messy results. Add one piece per loop."],
              ["Saying \"it doesn't work\".", "Describe what you did, what you expected and what happened."],
            ]),
            takeaways([
              "Describe, generate, test, fix. Repeat.",
              "The real skill is testing and describing problems precisely.",
              "Specific words get good results; vague words get guesses.",
            ]),
          ),
          q: { q: "Where do most beginners go wrong in the build loop?", o: ["They write descriptions that are too long and detailed", "They trust the first output without testing it", "They commit their work to Git too often", "They ask the AI too many questions before building"], a: 1, w: "Testing what the AI produced, then fixing it with specific feedback, is what separates builders from people who just prompt." },
        },
      ],
    },
    {
      t: "Your first live page",
      pg: [
        {
          t: "Make the page",
          b: join(
            lead("Time to build. In the next 20 minutes you'll create a real landing page for an idea of yours, using nothing but a browser and an AI chat."),
            h("Step 1: Pick an idea"),
            p("Choose anything: a side business, a service you could offer, a club, a product you wish existed. If you're stuck, use our sample: <i>a dog-walking service in your town</i>. You can change it later."),
            h("Step 2: Ask the AI for the page"),
            p("Open Claude (claude.ai) in your browser. Copy this prompt, replace the parts in brackets, and send it:"),
            code(`Build a single-file HTML landing page for [your idea, e.g. a dog-walking service in Tampa].
Include:
- a headline that says what we do and for whom
- 3 benefits customers care about
- a simple price or "starting at" line
- a signup form (name + email) that shows a thank-you message when submitted
- a footer with the business name
Use clean, modern styling with a strong color. No external images or libraries.`, "Prompt to copy"),
            shot("The prompt pasted into Claude"),
            p("Claude will reply with code and usually a live preview. Look at the preview, not the code."),
            h("Step 3: Make it yours"),
            p("Read the headline and benefits out loud. Do they sound like something a real customer would care about, or generic filler? Improve them with one more message:"),
            code(`Rewrite the headline and benefits for [who your customer is].
They care most about [e.g. reliability, photo updates, not having to think about it].
Make the button say "[e.g. Book a free first walk]".`, "Follow-up prompt"),
            shot("Before and after: generic copy vs improved copy"),
            tip("Ask for <b>one file</b>. A single HTML file is easy to save, open and publish. Multi-file projects come later, once you have proper tools set up."),
            h("Step 4: Test it"),
            steps([
              "Click the button. Does it scroll to the form?",
              "Submit the form empty. What happens?",
              "Submit it filled in. Do you see the thank-you message?",
              "Make the preview window narrow. Does it still look right on a phone-sized screen?",
            ]),
            p("Anything off? That's the build loop: tell Claude exactly what happened and ask for a fix."),
            warn("The form won't actually send you emails yet. It only shows a thank-you message. Saving real sign-ups comes in Module 5, when you add a database."),
            takeaways([
              "One clear prompt can produce a complete, good-looking page.",
              "Improve the words by telling the AI who your customer is.",
              "Test every button and the phone view before calling it done.",
            ]),
          ),
          q: { q: "Why ask for a single HTML file for your first page?", o: ["It loads faster than any other kind of site", "It is easy to save, open and publish", "AI tools cannot write more than one file", "Hosts only accept single-file websites"], a: 1, w: "One file keeps your first publish simple: save it, open it in a browser, upload it." },
        },
        {
          t: "Put it on the internet",
          b: join(
            lead("A page on your computer is a draft. A page with a public link is software. Here's how to publish yours for free in about five minutes."),
            h("Step 1: Save the file"),
            steps([
              "In Claude, click <b>Copy</b> on the code block (or the download button if it offers one).",
              "Open a plain text editor: <b>TextEdit</b> on Mac (choose Format → Make Plain Text first) or <b>Notepad</b> on Windows.",
              "Paste the code and save it as <code>index.html</code> inside a new folder called <code>my-first-site</code> on your desktop.",
              "Double-click <code>index.html</code>. It opens in your browser. That's your page running <b>locally</b>, on your computer only.",
            ]),
            shot("index.html saved in the my-first-site folder and open in a browser"),
            note("The name <code>index.html</code> matters. Web hosts look for a file with exactly that name to use as the home page."),
            h("Step 2: Publish with Netlify Drop"),
            steps([
              "Go to <b>app.netlify.com/drop</b> and create a free account (signing in with GitHub or Google is fastest).",
              "Drag your whole <code>my-first-site</code> <b>folder</b> onto the drop area.",
              "Wait a few seconds. Netlify gives you a link that ends in <code>.netlify.app</code>.",
              "Open that link on your phone. Your page is live on the internet.",
            ]),
            shot("Netlify Drop area with the folder being dragged in"),
            shot("Netlify deploy success screen showing the live URL"),
            tip("In Netlify's <b>Site settings</b>, you can rename the site so the link is something like <code>happy-paws-tampa.netlify.app</code> instead of random words."),
            h("Local vs live"),
            table(
              ["", "Local", "Live"],
              [
                ["Where it runs", "Only your computer", "A server on the internet"],
                ["Who can see it", "Only you", "Anyone with the link"],
                ["How you open it", "Double-click the file", "Visit the URL"],
              ],
            ),
            h("Updating your page"),
            p("Changed something? Edit <code>index.html</code>, save, and drag the folder onto your site's <b>Deploys</b> page in Netlify again. The same link updates in seconds."),
            example("Post your live link in the student community with one sentence about your idea. Seeing other students' pages is the best source of ideas for improving yours."),
            mistakes([
              ["Saving as index.html.txt.", "On Mac, make sure TextEdit is in plain text mode; on Windows, set \"Save as type\" to All Files."],
              ["Dragging just the file.", "Drag the folder that contains index.html."],
              ["Forgetting to test on a phone.", "Most of your visitors will be on phones."],
            ]),
            takeaways([
              "Opening the file runs it locally; publishing makes it live.",
              "Netlify Drop publishes a folder for free in seconds.",
              "You've now shipped software. Everything else builds on this.",
            ]),
          ),
          q: { q: "What does it mean when your page opens by double-clicking index.html?", o: ["It is live on the internet", "It is running locally on your computer", "It is published but not yet indexed", "It needs a domain before it works"], a: 1, w: "Opening the file runs it locally. Publishing to a host like Netlify or Vercel is what makes it public." },
        },
      ],
    },
  ],
  x: [
    { q: "Which step of the build loop comes right after the AI generates code?", o: ["Describe", "Test", "Deploy", "Plan"], a: 1 },
    { q: "How many live apps will you have by the end of the course?", o: ["One", "Three", "Five", "Ten"], a: 2 },
    { q: "What is the best way to fix output that sounds generic?", o: ["Ask the AI to make the writing sound more professional", "Tell the AI who your customer is and what they care about", "Regenerate the answer a few times until one sounds right", "Add more design polish so the words matter less"], a: 1 },
    { q: "What file name do web hosts look for as the home page?", o: ["home.txt", "main.doc", "index.html", "start.js"], a: 2 },
    { q: "Which of these makes your page public?", o: ["Saving the file into a shared folder on your computer", "Opening the file in a browser and copying the address", "Publishing it to a host like Netlify or Vercel", "Emailing the HTML file to yourself as a backup"], a: 2 },
    { q: "Which is the most useful bug report?", o: ["The booking page is broken again, please fix it fast", "Something is wrong with the form, it doesn't work right", "I clicked Book with all fields filled, expected a thank-you message, but the page reloaded", "The whole app feels buggy, please check every page for errors"], a: 2 },
    { q: "What should you drag onto Netlify Drop?", o: ["The folder containing index.html", "Only the index.html file itself", "A zip of your whole desktop", "A screenshot of the finished page"], a: 0 },
    { q: "Why does the Module 0 form not send you emails yet?", o: ["Netlify blocks forms on free sites until you upgrade the plan", "It only shows a thank-you message; saving data needs a database (Module 5)", "The AI forgot to add the email step and has to rebuild the page", "Browsers block forms from sending email for security reasons"], a: 1 },
  ],
};

export default m00;
