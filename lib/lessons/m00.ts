import type { Module } from "../types";
import { clip, teen, flow, img, checklist, code, example, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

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
            lead("Over the next six weeks you'll go from never having written code to launching your own software on the internet. You won't memorize a programming language. You'll learn to direct AI the way a lead engineer directs a team: clear plans, small tasks, careful checks."),
            goals([
              "Know exactly what you'll build and what you'll be able to do by the end",
              "Understand how lessons, knowledge checks and unit tests fit together",
              "Set up your workspace and schedule so you actually finish",
            ]),
            h("What you'll have by the end"),
            table(
              ["Module", "You'll ship", "Skill it proves"],
              [
                ["0", "A live landing page", "Publishing to the internet"],
                ["4", "A personal tool (budget tracker)", "Planning and building a complete app"],
                ["5", "A bookings app with user accounts", "Databases, logins and data privacy"],
                ["7", "An app that takes payments", "Stripe checkout and secure payment unlocks"],
                ["8", "An AI-powered tool with a daily job", "Using AI inside your own product"],
                ["10", "Your capstone product", "Taking your own idea from spec to launch"],
              ],
            ),
            p("You'll also earn a <b>certificate of completion</b> with a unique ID anyone can verify online, and a <b>repeatable method</b> you can use on every idea you have from now on."),
            h("How every module works"),
            steps([
              "<b>Read</b> the lesson pages. Each shows exactly what to click and type, with screenshots.",
              "<b>Do</b> the \"Do it now\" exercise on each page. Reading without doing is how people stall.",
              "<b>Answer</b> the knowledge check at the bottom. You must answer it correctly to move on. If you pick a wrong answer, you'll see an explanation, then you can try again.",
              "<b>Pass</b> the module's 10-question unit test with 80% or higher. If you miss, review and retake it after a 5-minute break.",
            ]),
            img("m00-course-reader.png", "The course reader: lessons on the left, the knowledge check in the lesson, your progress on the right."),
            h("What you need"),
            table(
              ["Need", "Details"],
              [
                ["A computer", "Mac or Windows laptop or desktop. Chromebooks and tablets won't work from Module 2 on."],
                ["About 5 hours a week", "Two or three focused sessions. Short daily sessions beat one long weekend session."],
                ["An AI coding tool", "We use Claude Code, which needs a paid Claude plan (about the cost of a streaming subscription). Under 18? You use Claude through GitHub Copilot instead. Module 2 covers setup for both."],
                ["Free accounts", "GitHub, Vercel, Supabase and Stripe all have free tiers. You'll create each one when a lesson needs it."],
              ],
            ),
            exercise("set yourself up to finish", [
              "Fill in your study plan on the course home page (your days, your time, and what you'll do if something gets in the way), then tap Add to calendar.",
              "Create a folder on your desktop called <code>ai-builder</code>. Every project in this course lives inside it.",
              "Write one sentence describing an idea you'd like to build by the end of the course. It can change later.",
            ], "5 min"),
            checklist(["Your study plan is saved and in your calendar", "The <code>ai-builder</code> folder exists on your desktop", "Your one-sentence idea is written down"]),
            note("You don't need to understand everything the first time. Each idea comes back several times, and it makes more sense every time you use it."),
            takeaways([
              "You'll ship five live apps and a capstone built on your own idea.",
              "Each lesson: read, do the exercise, answer the check correctly.",
              "Each module ends with a 10-question unit test at 80%.",
            ]),
          ),
          q: { q: "You miss a unit test with 70%. What happens next?", o: ["The next module unlocks anyway, since 70% is close", "You review, then retake the test after a short break", "You must restart the whole module from the first lesson", "You can never retake a unit test once you fail it"], a: 1, w: "80% unlocks the next module. After a miss you review the lessons and can retake the test 5 minutes later." },
        },
        {
          t: "The build loop",
          b: join(
            lead("Every piece of software in this course, from a one-page site to an app that takes payments, comes from repeating one loop. Professionals run it hundreds of times a day. Learn it now and the rest of the course is practice."),
            goals([
              "Run the describe, generate, test, fix loop on purpose",
              "Write requests specific enough that the AI gets them right the first time",
              "Report problems in a way that gets them fixed in one try",
            ]),
            h("The four steps"),
            steps([
              "<b>Describe</b> what you want in plain, specific words: who it's for, what it should do, what it should look like, and how you'll know it's done.",
              "<b>Generate:</b> the AI writes the code. This takes seconds. It's the cheap part.",
              "<b>Test:</b> use what it made like a real person would. Click everything. Try empty forms, long names, a phone-sized screen.",
              "<b>Fix:</b> tell the AI exactly what's wrong: what you did, what you expected, and what actually happened.",
            ]),
            p("Then go around again with the next small piece. A finished app is this loop repeated 20, 50 or 200 times. Small loops are fast and safe; one giant loop is slow and fragile."),
            flow([["1. Describe", "Say exactly what you want"], ["2. Generate", "AI writes the code"], ["3. Test", "Try it like a user"], ["4. Fix", "Report what broke"]], "The build loop: every AI build runs on these four steps.", true),
            h("Where beginners go wrong"),
            p("Most people stop after step 2. The AI produces something that <i>looks</i> right, and they assume it <i>works</i>. Then they discover later, often in front of a customer, that the signup form never saved anything."),
            p("Builders live in steps 3 and 4. The skill you're learning isn't typing code. It's <b>running this loop quickly and calmly</b>: noticing what's wrong and describing it precisely."),
            h("The anatomy of a good request"),
            table(
              ["Part", "Question it answers", "Example"],
              [
                ["Goal", "What should exist?", "A one-page site for a dog-walking business in Tampa"],
                ["Audience", "Who is it for?", "Busy professionals who work long hours"],
                ["Contents", "What must it include?", "Headline, three benefits, prices, a booking form"],
                ["Look", "How should it feel?", "Clean, friendly, navy and white, big buttons"],
                ["Done means", "How will you check it?", "Form shows a thank-you message; looks right on a phone"],
              ],
            ),
            h("The anatomy of a good bug report"),
            example("<b>What I did:</b> filled in every field and clicked Book. <b>What I expected:</b> a thank-you message. <b>What happened:</b> the page reloaded and the form cleared. No error appeared."),
            p("Three parts, every time. \"It's broken\" makes the AI guess. A precise report usually gets a correct fix on the first try."),
            exercise("rewrite three vague requests", [
              "Rewrite \"Make a website for my business\" using all five parts of a good request.",
              "Rewrite \"It's broken\" as a three-part bug report about any app you use.",
              "Rewrite \"Make it look better\" as three specific visual changes.",
              "Keep these in a note. You'll reuse the patterns all course.",
            ], "10 min"),
            checklist(["Your website request names who it's for, what it does and how it should look", "Your bug report says what you did, what you expected and what happened", "Your three visual changes are specific enough to test"]),
            mistakes([
              ["Accepting the first version.", "Always test before moving on, even when it looks perfect."],
              ["Asking for everything at once.", "Big requests produce messy results. Add one piece per loop."],
              ["Saying \"it doesn't work\".", "Say what you did, what you expected and what happened."],
            ]),
            takeaways([
              "Describe, generate, test, fix. Repeat in small loops.",
              "A good request has a goal, audience, contents, look and a \"done means\".",
              "A good bug report has three parts: did, expected, happened.",
            ]),
          ),
          q: { q: "The AI built your booking form and it looks great. What should you do next?", o: ["Move on to the next feature while you have momentum", "Use it like a customer would, including empty and wrong inputs", "Ask the AI whether it is confident the form works correctly", "Publish it and wait to see if any customers report problems"], a: 1, w: "Looking right isn't working. Testing it the way a real person would is step 3 of the loop, and it's where most bugs are caught." },
        },
      ],
    },
    {
      t: "Your first live page",
      pg: [
        {
          t: "Make the page",
          b: join(
            lead("Time to build. In the next 20 minutes you'll create a real landing page for an idea of yours using only a browser and an AI chat. A landing page is a single page with one job: get a visitor to take one action."),
            goals([
              "Generate a complete landing page from one well-structured prompt",
              "Improve the copy by describing your real customer",
              "Test the page like a visitor, on desktop and phone",
            ]),
            clip("m00-first-live-page", "Your first live page, start to finish"),
            h("Step 1: Pick an idea and a customer"),
            p("Choose anything: a side business, a service you could offer, a club, a product you wish existed. Then name one specific customer. \"Busy nurses who work 12-hour shifts\" beats \"pet owners\"."),
            p("Stuck? Use our sample: <i>a dog-walking service in your town, for people who work long hours</i>."),
            h("Step 2: Ask for the page"),
            p("Open Claude at <b>claude.ai</b>. Copy this prompt, replace the brackets, and send it:"),
            teen("Claude accounts are for people 18 and older. Create a free GitHub account instead (allowed from age 13), open <b>github.com/copilot</b>, and send the same prompt there. It answers with the same kind of code; you'll see the page itself when you open the file in the next steps."),
            code(`Build a single-file HTML landing page for [your idea, e.g. a dog-walking service in Tampa].
The customer is [who, e.g. busy professionals who work long hours].
Include:
- a headline that says what we do and for whom
- 3 benefits this customer cares about
- a simple price or "starting at" line
- a signup form (name + email) that shows a thank-you message when submitted
- a footer with the business name
Style: clean and modern with one strong color. No external images or libraries.
Done means: the form shows the thank-you message and the page looks right on a phone.`, "Prompt to copy"),
            img("m00-prompt.png", "The prompt filled in with the sample idea, ready to send. Swap in your own idea and customer."),
            p("Claude replies with code and usually a live preview. Look at the preview, not the code."),
            tip("Ask for <b>one file</b>. A single HTML file is easy to save, open and publish. Multi-file projects come in Module 4, once your tools are set up."),
            h("Step 3: Make the words sell"),
            p("Read the headline out loud. Would your customer stop scrolling for it? Generic copy (\"Quality service you can trust\") is the most common weakness of AI-made pages. Fix it by giving the AI what only you know:"),
            code(`Rewrite the headline and benefits for [your customer].
Their biggest worry is [e.g. their dog alone all day].
They care most about [e.g. reliability, photo updates, not having to think about it].
Make the button say "[e.g. Book a free first walk]". Keep it short and plain.`, "Follow-up prompt"),
            img("m00-before-after.png", "Same page, two prompts. Left: generic copy. Right: copy written for a specific customer and their worry."),
            h("Step 4: Test it like a visitor"),
            exercise("test your page", [
              "Click the main button. Does it scroll to the form?",
              "Submit the form empty. Does it stop you, or pretend it worked?",
              "Submit it filled in. Do you see the thank-you message?",
              "Make the preview narrow (or open it on your phone). Is everything readable and tappable?",
              "Anything off? Send a three-part bug report and let the AI fix it.",
            ], "10 min"),
            checklist([
              "The headline names who it's for and what they get",
              "The form refuses empty submissions and thanks real ones",
              "The page reads well on a phone-sized screen",
            ]),
            warn("The form doesn't send you emails yet; it only shows a thank-you message. Saving real sign-ups comes in Module 5, when you add a database."),
            takeaways([
              "One structured prompt can produce a complete page.",
              "Specific customer details turn generic copy into persuasive copy.",
              "Test every button, empty inputs and the phone view.",
            ]),
          ),
          q: { q: "Your page's headline says \"Quality service you can trust.\" What's the best fix?", o: ["Ask the AI to make the headline sound more professional", "Tell the AI who the customer is and what they worry about", "Make the headline larger and change its color to stand out", "Add more benefits underneath so the headline matters less"], a: 1, w: "Generic copy comes from generic input. Describing your real customer and their worry gives the AI what it needs to write words that sell." },
        },
        {
          t: "Put it on the internet",
          b: join(
            lead("A page on your computer is a draft. A page with a public link is software. Here's how to publish yours for free in about five minutes, and how to update it after."),
            goals([
              "Save your page as a proper index.html file",
              "Publish it with Netlify Drop and get a public link",
              "Understand the difference between local and live",
            ]),
            h("Step 1: Save the file correctly"),
            steps([
              "In Claude, click <b>Copy</b> on the code block (or the download button if it offers one).",
              "Open a plain text editor: <b>TextEdit</b> on Mac (choose <b>Format → Make Plain Text</b> first) or <b>Notepad</b> on Windows.",
              "Paste the code. Save it as <code>index.html</code> inside a new folder called <code>my-first-site</code> in your <code>ai-builder</code> folder.",
              "Double-click <code>index.html</code>. It opens in your browser. That's your page running <b>locally</b>, on your computer only.",
            ]),
            img("m00-page-in-browser.png", "Your page opened from the my-first-site folder. The address starts with file://, meaning it is only on your computer so far."),
            note("The name <code>index.html</code> matters. Web hosts look for exactly that file name to use as the home page."),
            h("Step 2: Publish with Netlify Drop"),
            steps([
              "Go to <b>app.netlify.com/drop</b>.",
              "Drag your <code>my-first-site</code> <b>folder</b> (or just the <code>index.html</code> file) onto the drop area.",
              "Wait a few seconds. Netlify shows <b>Your project is live</b> with a link ending in <code>.netlify.app</code>.",
              "Click <b>Claim this site</b> and create a free account (GitHub or Google is fastest). <b>Do this right away:</b> unclaimed sites are password-protected and disappear after one hour.",
              "Open your link on your phone. Your page is live on the internet.",
            ]),
            img("m00-netlify-drop.png", "Netlify Drop: drag your my-first-site folder anywhere onto this area."),
            img("m00-netlify-live.png", "Live in seconds. Your link is in the address box. Click Claim this site straight away, or the page expires after an hour."),
            tip("In <b>Site configuration → Change site name</b>, rename the site so the link reads like <code>happy-paws-tampa.netlify.app</code> instead of random words."),
            h("Local vs live"),
            table(
              ["", "Local", "Live"],
              [
                ["Where it runs", "Only your computer", "A server on the internet"],
                ["Who can see it", "Only you", "Anyone with the link"],
                ["How you open it", "Double-click the file", "Visit the URL"],
                ["How you update it", "Save the file", "Publish again"],
              ],
            ),
            h("Updating your page"),
            p("Edit <code>index.html</code>, save, then drag the folder onto your site's <b>Deploys</b> page in Netlify. The same link updates in seconds. In Module 4 you'll replace this manual step with automatic deploys from GitHub."),
            exercise("ship it", [
              "Publish your page and rename the site to something readable.",
              "Open the live link on your phone and submit the form once.",
              "Change one word in the headline, save, and redeploy. Confirm the live page updated.",
              "Send the link to one person and ask: \"What does this business do?\" If they can't answer in one sentence, improve the headline.",
            ], "15 min"),
            checklist([
              "You have a public link that works on your phone",
              "You've updated the live page at least once",
              "Someone else understood the page in one sentence",
            ]),
            mistakes([
              ["Saving as index.html.txt.", "On Mac, make TextEdit plain text; on Windows, set \"Save as type\" to All Files."],
              ["Not claiming the site.", "Unclaimed Netlify Drop sites are password-protected and expire after an hour. Click Claim this site right after publishing."],
              ["Never testing on a phone.", "Most of your visitors will be on phones."],
            ]),
            takeaways([
              "Opening the file runs it locally; publishing makes it live.",
              "Netlify Drop publishes a folder for free in seconds.",
              "You've shipped software. Everything else builds on this.",
            ]),
          ),
          q: { q: "You edited index.html and saved it, but the live link still shows the old headline. Why?", o: ["Netlify takes about a day to notice changes to files", "Saving only changes your local copy; you need to publish again", "The browser blocks updates to pages from the same site", "Your phone is showing a different site with a similar name"], a: 1, w: "Saving updates the local file. The live site only changes when you publish (deploy) the new version." },
        },
      ],
    },
  ],
  x: [
    { q: "Which step of the build loop comes right after the AI generates code?", o: ["Describe", "Test", "Deploy", "Plan"], a: 1 },
    { q: "Which request is most likely to get a correct page on the first try?", o: ["Make me a great website for my dog-walking business", "Build a one-page site for dog walking in Tampa with prices, a form, and done means a thank-you shows", "Create something modern and professional that customers will love", "Make a website like the best dog-walking companies have"], a: 1 },
    { q: "Your page copy sounds generic. What's the most effective fix?", o: ["Ask the AI to make the writing sound more professional", "Describe your specific customer, their worry and what they care about", "Regenerate the page several times and keep the best version", "Add more design polish so visitors notice the words less"], a: 1 },
    { q: "What file name do web hosts look for as the home page?", o: ["home.txt", "main.doc", "index.html", "start.js"], a: 2 },
    { q: "Which of these makes your page available to anyone with a link?", o: ["Saving the file into a shared folder on your computer", "Opening the file in a browser and copying the address", "Publishing it to a host like Netlify or Vercel", "Emailing the HTML file to yourself as a backup"], a: 2 },
    { q: "Which is the most useful bug report?", o: ["The booking page is broken again, please fix it fast", "Something is wrong with the form, it doesn't work right", "I clicked Book with all fields filled, expected a thank-you, but the page reloaded", "The whole app feels buggy, please check every page for errors"], a: 2 },
    { q: "You submit your form with every field empty and it shows \"Thanks!\". What is this?", o: ["Expected behavior for a landing page form", "A bug: the form should refuse empty submissions", "A hosting problem that Netlify will fix automatically", "A browser setting that only affects your computer"], a: 1 },
    { q: "You saved index.html but the live site didn't change. What's the fix?", o: ["Wait a day for the internet to update", "Publish (deploy) the folder again", "Rename the file to index2.html", "Clear your phone's photos"], a: 1 },
    { q: "Why does this module's form not send you sign-ups yet?", o: ["Netlify blocks forms on free sites until you upgrade the plan", "It only shows a thank-you message; saving data needs a database (Module 5)", "The AI forgot to add the email step and has to rebuild the page", "Browsers block forms from sending email for security reasons"], a: 1 },
    { q: "What should you drag onto Netlify Drop?", o: ["The folder containing index.html", "Only the index.html file itself", "A zip of your whole desktop", "A screenshot of the finished page"], a: 0 },
  ],
};

export default m00;
