import type { Module } from "./types";
import m00 from "./lessons/m00";
import m01 from "./lessons/m01";
import m02 from "./lessons/m02";
import m03 from "./lessons/m03";
import m04 from "./lessons/m04";
import m05 from "./lessons/m05";
import m06 from "./lessons/m06";
import m07 from "./lessons/m07";
const M: Module[] = [];
M.push({
  t: "Start here: ship in 60 minutes",
  s: "Publish a real web page today and learn the loop every AI build follows.",
  ch: [
    { t: "How this course works", pg: [
      { t: "What you will build", b: `<p>By the end of this course you will have <strong>five live apps</strong> on the internet, each with a public link you can send to anyone. You will not memorize syntax. You will learn to direct AI the way a lead engineer directs a team.</p><p>Every module follows the same rhythm:</p><ul><li><strong>Read</strong> short pages like this one.</li><li><strong>Answer</strong> a quick check after each page.</li><li><strong>Build</strong> the module's project.</li><li><strong>Pass</strong> the unit test with 75% or higher to unlock the next module.</li></ul><p>Pass all eleven unit tests and you earn the academy certificate.</p>`,
        q: { q: "What score do you need on a unit test to unlock the next module?", o: ["50%", "75%", "90%", "100%"], a: 1, w: "75% or higher unlocks the next module. You can retake a test as many times as you need." } },
      { t: "The build loop", b: `<p>Every AI build, from a one-page site to a paid app, runs on one loop:</p><ol><li><strong>Describe</strong> what you want in plain, specific words.</li><li><strong>Generate</strong>: the AI writes the code.</li><li><strong>Test</strong>: you open it and try it like a user would.</li><li><strong>Fix</strong>: you describe what is wrong, with the exact error or behavior.</li></ol><p>Beginners stop at step 2 and trust the output. Builders live in steps 3 and 4. The skill you are paying for is running this loop fast and calmly.</p>`,
        q: { q: "Where do most beginners go wrong in the build loop?", o: ["They describe too much", "They trust the first output without testing it", "They use the wrong computer", "They fix too often"], a: 1, w: "Testing what the AI produced, then fixing it with specific feedback, is what separates builders from people who just prompt." } }
    ]},
    { t: "Your first live page", pg: [
      { t: "Make the page", b: `<p>Open Claude and paste this prompt, replacing the bracketed parts with your own idea:</p><pre><code>Build a single-file HTML landing page for [your idea].
Include: a headline, 3 benefits, a signup form that
shows a thank-you message, and a footer.
Use clean modern styling. No external images.</code></pre><p>Ask for <strong>one file</strong>. One file is easy to save, open and publish. When it appears, read the headline and the benefits out loud. If they sound generic, tell the AI what your customer actually cares about and regenerate.</p>`,
        q: { q: "Why ask for a single HTML file for your first page?", o: ["It runs faster than other files", "It is easy to save, open and publish", "AI cannot write more than one file", "Search engines require it"], a: 1, w: "One file keeps your first deploy simple: save it, open it in a browser, upload it." } },
      { t: "Put it on the internet", b: `<p>Save the code as <code>index.html</code>. Double-click it: it opens in your browser. That is your app running locally.</p><p>To publish it free:</p><ol><li>Create an account at Netlify or Vercel.</li><li>Drag the folder holding <code>index.html</code> onto the deploy area.</li><li>Copy the public link it gives you.</li></ol><p>Open that link on your phone. You just shipped software. Post the link in the student community. You will improve this page later in the course.</p>`,
        q: { q: "What does it mean when your page opens by double-clicking index.html?", o: ["It is live on the internet", "It is running locally on your computer", "It has been sold", "It is broken"], a: 1, w: "Opening the file runs it locally. Deploying to a host like Netlify or Vercel is what makes it public." } }
    ]}
  ],
  x: [
    { q: "Which step of the build loop comes right after the AI generates code?", o: ["Describe", "Test", "Deploy", "Sell"], a: 1 },
    { q: "How many live apps will you have by the end of the course?", o: ["One", "Three", "Five", "Ten"], a: 2 },
    { q: "What is the best way to fix output that sounds generic?", o: ["Accept it and move on", "Tell the AI what your customer actually cares about", "Switch to a different computer", "Delete the project"], a: 1 },
    { q: "What file name do web hosts look for as the home page?", o: ["home.txt", "main.doc", "index.html", "start.js"], a: 2 },
    { q: "Which of these makes your page public?", o: ["Saving it to your desktop", "Opening it in a browser", "Deploying it to a host like Netlify or Vercel", "Renaming it"], a: 2 },
    { q: "What is the core skill this course teaches?", o: ["Memorizing syntax", "Running the describe, generate, test, fix loop well", "Typing faster", "Buying software"], a: 1 }
  ]
});
M.push({
  t: "How software actually works",
  s: "The four parts of every app, and what happens when someone clicks a button.",
  ch: [
    { t: "The four parts", pg: [
      { t: "Frontend, backend, database, API", b: `<p>Almost every app you use is built from four parts:</p><ul><li><strong>Frontend</strong>: what the user sees and clicks. Pages, buttons, forms.</li><li><strong>Backend</strong>: code on a server that does the work users should not see or control, like charging a card.</li><li><strong>Database</strong>: where information is stored so it is still there tomorrow.</li><li><strong>API</strong>: the agreed way two pieces of software talk to each other.</li></ul><p>When you prompt an AI, naming the part you mean cuts mistakes in half. "Add a field to the signup form" is a frontend change. "Save the signup to the database" is a backend and database change.</p>`,
        q: { q: "Where should code that charges a customer's card run?", o: ["Frontend", "Backend", "In the page's CSS", "In the browser's history"], a: 1, w: "Anything sensitive runs on the backend, where users cannot see or change it." } },
      { t: "What happens when you click", b: `<p>Follow one click on a "Save" button:</p><ol><li>The <strong>frontend</strong> collects what you typed.</li><li>It sends a <strong>request</strong> over the internet to the backend.</li><li>The <strong>backend</strong> checks it is allowed and valid.</li><li>It writes to the <strong>database</strong>.</li><li>It sends back a <strong>response</strong>: success or an error.</li><li>The frontend shows you the result.</li></ol><p>When something breaks, ask: which step failed? That one question turns "it doesn't work" into a fixable bug.</p>`,
        q: { q: "A button click sends what to the backend?", o: ["A response", "A request", "A database", "A domain"], a: 1, w: "The frontend sends a request; the backend answers with a response." } }
    ]},
    { t: "The tools of the trade", pg: [
      { t: "Files, folders and the terminal", b: `<p>A project is just a folder of files. The <strong>terminal</strong> is a text window for giving your computer commands. You need about ten:</p><table><thead><tr><th>Command</th><th>What it does</th></tr></thead><tbody><tr><td><code>pwd</code></td><td>Show where you are</td></tr><tr><td><code>ls</code></td><td>List files here</td></tr><tr><td><code>cd folder</code></td><td>Move into a folder</td></tr><tr><td><code>cd ..</code></td><td>Go up one folder</td></tr><tr><td><code>mkdir name</code></td><td>Make a folder</td></tr><tr><td><code>npm install</code></td><td>Install a project's packages</td></tr><tr><td><code>npm run dev</code></td><td>Start the app locally</td></tr><tr><td><code>Ctrl + C</code></td><td>Stop what is running</td></tr></tbody></table><p>AI tools like Claude Code run these for you, but you must know what they mean to approve them safely.</p>`,
        q: { q: "Which command moves you up one folder?", o: ["ls", "cd ..", "pwd", "mkdir"], a: 1, w: "cd .. moves to the parent folder." } },
      { t: "Map your idea", b: `<p>Before building anything, draw your idea as boxes and arrows. Use the four parts:</p><ul><li>What <strong>screens</strong> does the user see? (frontend)</li><li>What <strong>information</strong> must be saved? (database)</li><li>What must happen <strong>securely</strong>? (backend)</li><li>What <strong>outside services</strong> do you need, like payments or email? (APIs)</li></ul><p>A habit tracker, for example: screens are login, today, history. Saved data is users and check-ins. Backend: make sure users only see their own check-ins. API: email reminders. This map becomes your first prompt.</p>`,
        q: { q: "In a habit tracker, the users' daily check-ins belong in which part?", o: ["Frontend", "Database", "Terminal", "Domain name"], a: 1, w: "Information that must still exist tomorrow lives in the database." } }
    ]}
  ],
  x: [
    { q: "Which part of an app is what the user sees and clicks?", o: ["Backend", "Database", "Frontend", "API"], a: 2 },
    { q: "What is an API?", o: ["A type of database", "An agreed way for two pieces of software to talk", "A programming language", "A web host"], a: 1 },
    { q: "What does the terminal command ls do?", o: ["Deletes files", "Lists files in the current folder", "Logs you out", "Starts the app"], a: 1 },
    { q: "What does npm run dev usually do?", o: ["Publishes to the internet", "Starts the app locally", "Deletes node_modules", "Creates a database"], a: 1 },
    { q: "Something broke after clicking Save. What is the most useful first question?", o: ["Which step of the request failed?", "Should I start over?", "Is my computer too old?", "Should I change fonts?"], a: 0 },
    { q: "How do you stop a running process in the terminal?", o: ["Ctrl + C", "Ctrl + S", "Type stop", "Close the browser"], a: 0 },
    { q: "Why name the part of the app in your prompt?", o: ["It makes prompts longer", "It tells the AI where the change belongs and cuts mistakes", "AI requires it", "It is good manners"], a: 1 },
    { q: "Email reminders from an outside service are an example of using:", o: ["An API", "CSS", "A folder", "The terminal"], a: 0 }
  ]
});
M.push({
  t: "Your AI dev setup",
  s: "Install Claude Code, learn Git as your undo button, and pick the right tool.",
  ch: [
    { t: "Install your workshop", pg: [
      { t: "The core install", b: `<p>Install these in order. Each takes a few minutes:</p><ol><li><strong>VS Code</strong>: the editor where you look at files.</li><li><strong>Node.js (LTS version)</strong>: runs JavaScript apps on your computer.</li><li><strong>Git</strong>: tracks every change so you can undo anything.</li><li><strong>Claude Code</strong>: the AI agent that reads your project, writes code and runs commands.</li></ol><p>After installing, open a terminal and check each one answers with a version number:</p><pre><code>node -v
git --version
claude --version</code></pre><p>If any says "command not found," restart the terminal first. That fixes it most of the time.</p>`,
        q: { q: "A command says 'command not found' right after installing. What should you try first?", o: ["Reinstall your operating system", "Restart the terminal", "Buy a new computer", "Skip that tool"], a: 1, w: "New installs often only show up in a freshly opened terminal." } },
      { t: "Git is your undo button", b: `<p>Git saves snapshots of your project called <strong>commits</strong>. If the AI breaks something, you roll back to the last good snapshot.</p><ul><li><strong>Commit</strong> every time something works.</li><li><strong>GitHub</strong> stores your commits online, backed up and shareable.</li><li><strong>Branch</strong> to try a risky change without touching the working version.</li></ul><p>The one rule that saves beginners: <strong>never start a big AI change without a fresh commit.</strong> You can ask Claude Code to "commit the current working state with a clear message" before each task.</p>`,
        q: { q: "When should you make a commit?", o: ["Only when the project is finished", "Every time something works", "Once a month", "Never; GitHub does it automatically"], a: 1, w: "Commit each working state so you always have a safe point to return to." } }
    ]},
    { t: "Choosing your tools", pg: [
      { t: "Which AI tool for what", b: `<table><thead><tr><th>Tool</th><th>Best for</th><th>Trade-off</th></tr></thead><tbody><tr><td>Claude Code</td><td>Real projects you own and grow</td><td>Uses a terminal</td></tr><tr><td>Cursor</td><td>Editing code with AI inside an editor</td><td>You steer more by hand</td></tr><tr><td>Lovable</td><td>Fast visual prototypes</td><td>Harder to customize deeply</td></tr><tr><td>Replit</td><td>Building and hosting in the browser</td><td>Less control over hosting</td></tr></tbody></table><p>This course uses Claude Code as the main tool because it works on a project folder you fully own, and those skills transfer to every other tool. Tools change monthly. The method in this course does not.</p>`,
        q: { q: "Why does this course use Claude Code as the main tool?", o: ["It is the only AI tool", "It works on a project you fully own and the skills transfer", "It needs no computer", "It writes no code"], a: 1, w: "Owning your project folder means you are never locked into one platform." } },
      { t: "Permissions and safety", b: `<p>Claude Code asks before it runs commands or edits files. Read each request before approving:</p><ul><li><strong>Safe to approve</strong>: reading files, running your app, installing packages the project already lists.</li><li><strong>Slow down</strong>: deleting files, changing settings outside your project, anything with "force".</li><li><strong>Never paste</strong> passwords or secret keys into a chat. Put them in an environment file (Module 7).</li></ul><p>Start each session inside your project folder so the agent only works where you intend.</p>`,
        q: { q: "Which request deserves a slower, careful look before approving?", o: ["Reading a file", "Running the app locally", "Deleting files with a force flag", "Listing the folder"], a: 2, w: "Destructive or forced actions can't always be undone. Check them closely." } }
    ]}
  ],
  x: [
    { q: "What does Node.js let you do?", o: ["Edit photos", "Run JavaScript apps on your computer", "Host email", "Design logos"], a: 1 },
    { q: "What is a Git commit?", o: ["A saved snapshot of your project", "A payment", "A type of server", "A browser tab"], a: 0 },
    { q: "What does GitHub add on top of Git?", o: ["Online backup and sharing of your commits", "Faster internet", "A database", "Payments"], a: 0 },
    { q: "Before a big AI change you should:", o: ["Delete old files", "Make a fresh commit", "Turn off Git", "Close VS Code"], a: 1 },
    { q: "Where should secret keys go?", o: ["Pasted into the chat", "In the page's HTML", "In an environment file", "In a public GitHub README"], a: 2 },
    { q: "A branch is used to:", o: ["Try a risky change without touching the working version", "Speed up the computer", "Publish the app", "Store passwords"], a: 0 },
    { q: "Which tool is strongest for fast visual prototypes?", o: ["Git", "Lovable", "Node.js", "The terminal"], a: 1 },
    { q: "Where should you start a Claude Code session?", o: ["In your home folder", "Inside your project folder", "In the system folder", "Anywhere"], a: 1 }
  ]
});
M.push({
  t: "Talking to AI like an engineer",
  s: "Plan before you build: specs, instruction files and small tasks.",
  ch: [
    { t: "Plan first", pg: [
      { t: "The one-page spec", b: `<p>A spec is a one-page plan the AI follows. It stops the AI from guessing. Use these headings:</p><ul><li><strong>Goal</strong>: one sentence. Who it is for and what they get.</li><li><strong>Users</strong>: who logs in and what each can do.</li><li><strong>Screens</strong>: list every page.</li><li><strong>Data</strong>: what is saved.</li><li><strong>Out of scope</strong>: what you are not building yet.</li><li><strong>Done means</strong>: the checks that prove it works.</li></ul><p>"Out of scope" matters most. AI loves to add features. Writing down what you will not build keeps projects finishable.</p>`,
        q: { q: "Which spec section keeps the project from growing out of control?", o: ["Goal", "Screens", "Out of scope", "Data"], a: 2, w: "Naming what you won't build stops the AI from adding features you didn't ask for." } },
      { t: "Instruction files", b: `<p>Claude Code reads a file called <code>CLAUDE.md</code> in your project at the start of every session. Put the rules there you would otherwise repeat:</p><pre><code># Project rules
- Stack: Next.js, Supabase, Tailwind
- Run npm run build before saying a task is done
- Never edit files in /legacy
- Keep components under 200 lines
- Explain changes in plain English</code></pre><p>Every time the AI makes the same mistake twice, add a line. Your instruction file becomes your project's memory.</p>`,
        q: { q: "When should you add a line to CLAUDE.md?", o: ["Never; it's written once", "When the AI repeats the same mistake", "Only at the end of a project", "Every hour"], a: 1, w: "Turning repeated corrections into rules means you stop repeating yourself." } }
    ]},
    { t: "Directing the work", pg: [
      { t: "Small tasks win", b: `<p>"Build my whole app" produces a mess. Break work into tasks you could check in five minutes:</p><ol><li>Create the project and a home page.</li><li>Add the signup form (frontend only).</li><li>Save signups to the database.</li><li>Show a list of signups on an admin page.</li></ol><p>After each task: test it, commit it, then start the next. If a task takes the AI more than a few tries, it is too big. Split it.</p><p>A strong prompt names the <strong>part</strong>, the <strong>behavior</strong> and the <strong>check</strong>: "On the signup form (frontend), show an error if the email is empty. Done when submitting an empty form shows the error."</p>`,
        q: { q: "A task keeps failing after several AI attempts. What should you do?", o: ["Keep retrying the same prompt", "Split it into smaller tasks", "Give up on the feature", "Switch computers"], a: 1, w: "Repeated failure usually means the task is too big. Smaller tasks are easier to get right and check." } },
      { t: "Reading AI output", b: `<p>Before you accept any change, check four things:</p><ul><li><strong>Did it do what I asked</strong>, and only that?</li><li><strong>Does it run?</strong> Open the app and try it.</li><li><strong>What files changed?</strong> Unexpected files are a warning sign.</li><li><strong>Did it say "should work"?</strong> That means it did not test. Ask it to prove it.</li></ul><p>You do not need to understand every line. You do need to know what changed and whether it works.</p>`,
        q: { q: "The AI says a fix 'should work.' What does that tell you?", o: ["It is guaranteed", "It has not been tested yet", "It's finished and deployed", "Nothing at all"], a: 1, w: "Ask the AI to run and show the result, or test it yourself." } }
    ]}
  ],
  x: [
    { q: "What is the purpose of a spec?", o: ["To slow the project down", "To give the AI a clear plan so it doesn't guess", "To replace testing", "To publish the app"], a: 1 },
    { q: "What file does Claude Code read at the start of each session?", o: ["README.txt", "CLAUDE.md", "index.html", "package.lock"], a: 1 },
    { q: "Which is the strongest prompt?", o: ["Make it better", "Fix the app", "On the signup form, show an error if email is empty; done when an empty submit shows it", "Build everything"], a: 2 },
    { q: "After finishing a small task you should:", o: ["Start the next task immediately", "Test it, then commit it", "Delete the spec", "Rewrite it"], a: 1 },
    { q: "Unexpected files changed in an AI edit are:", o: ["Always fine", "A warning sign worth checking", "Required", "Faster"], a: 1 },
    { q: "Which spec heading lists the checks that prove the app works?", o: ["Goal", "Users", "Done means", "Screens"], a: 2 },
    { q: "A good task size is one you can check in about:", o: ["Five minutes", "A week", "A month", "A year"], a: 0 },
    { q: "Do you need to understand every line the AI writes?", o: ["Yes, always", "No, but you must know what changed and whether it works", "No, never look", "Only on Fridays"], a: 1 }
  ]
});
M.push({
  t: "Project 1: personal tool",
  s: "Build and deploy a real tool from spec to live link.",
  ch: [
    { t: "Build it", pg: [
      { t: "Pick and spec your tool", b: `<p>Choose a tool you would actually use. Starter ideas:</p><ul><li>Budget tracker</li><li>Workout log</li><li>Invoice generator</li><li>Reading list</li><li>Tip and bill splitter</li><li>Meal planner</li></ul><p>Write the one-page spec from Module 3. Keep it to <strong>three screens or fewer</strong>. Save data in the browser for now; real databases come in Module 5. Then create the project:</p><pre><code>mkdir budget-tracker && cd budget-tracker
git init
claude</code></pre><p>Paste your spec and ask Claude Code to plan the build as a numbered task list before writing code.</p>`,
        q: { q: "Why ask for a numbered task list before any code?", o: ["It looks professional", "You can check and adjust the plan before work starts", "AI can't code without it", "It's required by GitHub"], a: 1, w: "Reviewing the plan first is cheaper than undoing wrong code later." } },
      { t: "Build task by task", b: `<p>Work through the task list one at a time:</p><ol><li>Ask for task 1 only.</li><li>Run <code>npm run dev</code> and open the local link.</li><li>Try it like a user. Try to break it.</li><li>Describe any problem exactly: what you did, what you expected, what happened.</li><li>When it works, commit.</li></ol><p>Expect mistakes. In the Module 4 walkthrough video, every mistake is left in so you see how to recover. Recovering calmly is the skill.</p>`,
        q: { q: "A good bug report to the AI includes:", o: ["Only 'it's broken'", "What you did, what you expected and what happened", "A screenshot of your desktop only", "Your password"], a: 1, w: "These three facts let the AI find the cause instead of guessing." } }
    ]},
    { t: "Ship it", pg: [
      { t: "Deploy to Vercel", b: `<p>Push your project to GitHub, then:</p><ol><li>Sign in to Vercel with GitHub.</li><li>Click <strong>Add New Project</strong> and pick your repository.</li><li>Accept the detected settings and deploy.</li></ol><p>From now on, every push to GitHub redeploys automatically. Commit, push, and the live site updates in about a minute.</p><p>If the build fails on Vercel but works locally, copy the build log into Claude Code. The most common cause is a missing environment variable or a package that was never saved.</p>`,
        q: { q: "After connecting Vercel to GitHub, how does the live site update?", o: ["You email Vercel", "Every push to GitHub redeploys it", "It never updates", "You reinstall Node"], a: 1, w: "Push-to-deploy means your live site follows your latest commit." } },
      { t: "Custom domain and polish", b: `<p>A custom domain makes your tool look real. Buy one from a registrar, then add it in Vercel's domain settings and follow the DNS records it shows.</p><p>Before calling Project 1 done, check:</p><ul><li>It works on a phone.</li><li>Empty states make sense (what does a new user see?).</li><li>Errors show a friendly message.</li><li>The page has a title and a favicon.</li></ul><p>Submit your live link to the project gallery for review.</p>`,
        q: { q: "What is an 'empty state'?", o: ["A broken page", "What a new user sees before adding any data", "A deleted database", "A blank domain"], a: 1, w: "First impressions happen in the empty state, so design it on purpose." } }
    ]}
  ],
  x: [
    { q: "How many screens should Project 1 have at most?", o: ["Three", "Ten", "Twenty", "No limit"], a: 0 },
    { q: "Where does Project 1 save data?", o: ["In the browser", "In a paid database", "In email", "Nowhere"], a: 0 },
    { q: "What command starts a new Git repository?", o: ["git init", "git delete", "npm start", "cd .."], a: 0 },
    { q: "When should you commit during the build?", o: ["After each working task", "Only at the end", "Never", "Before writing the spec only"], a: 0 },
    { q: "Build fails on Vercel but works locally. A common cause is:", o: ["A missing environment variable", "Your screen size", "The color scheme", "Too many commits"], a: 0 },
    { q: "Which is part of the Project 1 done check?", o: ["It works on a phone", "It has 50 pages", "It uses three languages", "It costs money"], a: 0 },
    { q: "Best way to handle mistakes while building?", o: ["Start the whole project over", "Describe them exactly and fix one at a time", "Ignore them", "Hide them from users"], a: 1 },
    { q: "What do you add in Vercel to use your own domain?", o: ["DNS records it shows", "A new spec", "A password", "Nothing"], a: 0 }
  ]
});
M.push({
  t: "Data and accounts",
  s: "Add a real database, logins and per-user data with Supabase.",
  ch: [
    { t: "Databases", pg: [
      { t: "Tables, rows and relations", b: `<p>A database is a set of <strong>tables</strong>, like spreadsheets. Each <strong>row</strong> is one item; each <strong>column</strong> is one fact about it.</p><table><thead><tr><th>bookings</th><th></th></tr></thead><tbody><tr><td>id</td><td>unique number for each booking</td></tr><tr><td>user_id</td><td>who made it (links to users)</td></tr><tr><td>date</td><td>when</td></tr><tr><td>status</td><td>pending, confirmed, cancelled</td></tr></tbody></table><p>The <code>user_id</code> column is a <strong>relation</strong>: it points to a row in another table. Relations are how one user can own many bookings.</p>`,
        q: { q: "In a bookings table, what links each booking to the person who made it?", o: ["The date column", "A user_id column pointing to the users table", "The table's name", "The color"], a: 1, w: "A column that points to another table's row is a relation." } },
      { t: "Connect Supabase", b: `<p>Supabase gives you a database, logins and file storage in one service with a free tier.</p><ol><li>Create a project at supabase.com.</li><li>Copy the <strong>project URL</strong> and <strong>anon key</strong> from settings.</li><li>Put them in <code>.env.local</code>, never in your code.</li><li>Ask Claude Code: "Connect this app to Supabase using the values in .env.local and create a bookings table matching my spec."</li></ol><p>Open the Supabase table editor and watch rows appear when you use your app. Seeing the data land is the best proof it works.</p>`,
        q: { q: "Where do the Supabase URL and key belong?", o: ["Hard-coded in a component", "In .env.local", "In the page title", "In a public README"], a: 1, w: "Environment files keep configuration and keys out of your code and out of GitHub." } }
    ]},
    { t: "Accounts and security", pg: [
      { t: "Sign-up and login", b: `<p>Ask Claude Code to add email sign-up and login with Supabase Auth. Test the full cycle yourself:</p><ul><li>Sign up with a new email.</li><li>Confirm the email if required.</li><li>Log out, then log back in.</li><li>Try a wrong password: you should see a clear error.</li><li>Refresh the page: you should stay logged in.</li></ul><p>Every row a user creates should save their <code>user_id</code>. That is what makes data "theirs."</p>`,
        q: { q: "After refreshing the page, a logged-in user should:", o: ["Be logged out", "Stay logged in", "See an error", "Be deleted"], a: 1, w: "Sessions should survive a refresh; if not, the login flow is incomplete." } },
      { t: "Row-level security", b: `<p>Without protection, any logged-in user could read every row in a table. <strong>Row-level security (RLS)</strong> is a rule in the database that says, for example, "users can only read and change rows where user_id matches their own id."</p><p>Turn RLS on for every table that holds user data, then test it:</p><ol><li>Create two accounts.</li><li>Add data as account A.</li><li>Log in as account B.</li><li>Confirm B cannot see A's data.</li></ol><p>This test is required before any project with accounts goes live.</p>`,
        q: { q: "What does row-level security prevent?", o: ["Slow page loads", "Users reading or changing other users' data", "Typos", "Deploy failures"], a: 1, w: "RLS enforces data ownership in the database itself, where the frontend can't bypass it." } }
    ]}
  ],
  x: [
    { q: "In a database table, each row is:", o: ["One item", "One fact type", "One user only", "One file"], a: 0 },
    { q: "What is a relation?", o: ["A column pointing to a row in another table", "A type of login", "A domain setting", "A Git branch"], a: 0 },
    { q: "Supabase provides:", o: ["A database, logins and storage", "Only email", "Only domains", "A code editor"], a: 0 },
    { q: "Why test with two accounts?", o: ["To prove one user can't see another's data", "To double revenue", "It's faster", "Supabase requires it"], a: 0 },
    { q: "RLS should be turned on for:", o: ["Every table holding user data", "No tables", "Only the first table", "Only image files"], a: 0 },
    { q: "Each row a user creates should store their:", o: ["Password", "user_id", "Credit card number", "IP address"], a: 1 },
    { q: "What's the best proof your app saves data?", o: ["The AI says so", "Rows appear in the Supabase table editor", "The page looks nice", "No errors in a week"], a: 1 },
    { q: "Which file should never be pushed to GitHub?", o: ["index.html", ".env.local", "README.md", "package.json"], a: 1 }
  ]
});
M.push({
  t: "Debugging without panic",
  s: "Read errors, run the debug loop, and recover when AI goes in circles.",
  ch: [
    { t: "Reading errors", pg: [
      { t: "Where errors show up", b: `<p>Errors appear in three places. Check them in this order:</p><ol><li><strong>The terminal</strong> running <code>npm run dev</code>: server and build errors.</li><li><strong>The browser console</strong> (right-click, Inspect, Console): frontend errors.</li><li><strong>The Network tab</strong>: failed requests, with a status code.</li></ol><p>Status codes tell you who is at fault: <strong>400s</strong> mean the request was wrong (bad input, not logged in, not allowed). <strong>500s</strong> mean the server crashed. A 401 or 403 is almost always a login or permission problem.</p>`,
        q: { q: "A request fails with status 403. What is the likely cause?", o: ["The server's hard drive is full", "A login or permission problem", "A typo in CSS", "The domain expired"], a: 1, w: "401 and 403 point to authentication or permission rules, such as RLS." } },
      { t: "Read the error top to bottom", b: `<p>Error messages look scary but follow a pattern: <strong>what went wrong</strong>, then <strong>where</strong> (file and line number), then a stack of calls that led there.</p><pre><code>TypeError: Cannot read properties of undefined (reading 'name')
    at BookingCard (components/BookingCard.tsx:14:22)</code></pre><p>Translation: on line 14 of BookingCard, the code tried to read <code>.name</code> from something that did not exist yet. Usually the data had not loaded. Copy the full error, not a summary, into Claude Code with what you were doing.</p>`,
        q: { q: "What should you give the AI when reporting an error?", o: ["A short summary in your own words", "The full error text plus what you were doing", "Just the file name", "Nothing; it can guess"], a: 1, w: "The exact text includes the file and line, which is what the AI needs." } }
    ]},
    { t: "The debug loop", pg: [
      { t: "Reproduce, isolate, fix, verify", b: `<ol><li><strong>Reproduce</strong>: find the exact steps that cause the bug every time.</li><li><strong>Isolate</strong>: narrow it down. Which page? Which click? Which part: frontend, backend, database?</li><li><strong>Fix</strong>: give the AI the steps, the error and your guess at the part.</li><li><strong>Verify</strong>: repeat the steps. Bug gone? Did anything else break?</li></ol><p>Keep a bug log: date, steps, cause, fix. After ten bugs you will notice the same causes come back, and you will start spotting them before the AI does.</p>`,
        q: { q: "What is the first step of the debug loop?", o: ["Fix", "Reproduce", "Deploy", "Delete"], a: 1, w: "If you can't make the bug happen on purpose, you can't confirm it's fixed." } },
      { t: "When the AI goes in circles", b: `<p>Sometimes the AI tries fix after fix and makes things worse. Signs: the same error returns, new errors appear, files you did not expect keep changing.</p><p>Stop and reset:</p><ul><li><strong>Roll back</strong> with Git to the last working commit.</li><li><strong>Start a fresh session</strong> so old wrong guesses are gone.</li><li><strong>Rescope</strong>: describe a smaller version of the task.</li><li><strong>Ask for diagnosis first</strong>: "Don't change code yet. Explain three possible causes and how to test each."</li></ul><p>Asking for a diagnosis before a fix is the single most effective habit in this module.</p>`,
        q: { q: "The AI has made three failed fixes in a row. Best next move?", o: ["Ask for a fourth fix", "Roll back and ask for a diagnosis before any code changes", "Delete the project", "Turn off error messages"], a: 1, w: "A clean slate plus diagnosis breaks the loop of guessing." } }
    ]}
  ],
  x: [
    { q: "Where do you see frontend errors?", o: ["The browser console", "Your email", "The domain registrar", "Git history"], a: 0 },
    { q: "A 500 status code means:", o: ["The request was wrong", "The server crashed or errored", "Success", "Not logged in"], a: 1 },
    { q: "In an error message, the file and line number tell you:", o: ["Where the problem happened", "Who wrote the code", "How long it took", "Nothing useful"], a: 0 },
    { q: "'Cannot read properties of undefined' often means:", o: ["Data had not loaded or didn't exist yet", "The internet is down", "The font is missing", "Git is broken"], a: 0 },
    { q: "What does 'isolate' mean in the debug loop?", o: ["Narrow down which part causes the bug", "Turn off your Wi-Fi", "Delete the file", "Work alone"], a: 0 },
    { q: "Why keep a bug log?", o: ["To spot causes that repeat", "Vercel requires it", "To slow down", "To bill clients"], a: 0 },
    { q: "Which is a sign the AI is going in circles?", o: ["The same error keeps returning", "Tests pass", "The app is fast", "The commit succeeds"], a: 0 },
    { q: "What does 'verify' check besides the bug being gone?", o: ["That nothing else broke", "That the code is longer", "That the font changed", "Nothing"], a: 0 }
  ]
});
M.push({
  t: "Payments and going live",
  s: "Take money with Stripe, protect your keys, and monitor your live app.",
  ch: [
    { t: "Stripe", pg: [
      { t: "How online payments work", b: `<p>Stripe handles cards so you never touch card numbers. Four pieces:</p><ul><li><strong>Product</strong>: what you sell.</li><li><strong>Price</strong>: the amount, one-time or recurring.</li><li><strong>Checkout</strong>: Stripe's hosted payment page.</li><li><strong>Webhook</strong>: Stripe's message to your backend saying "this payment succeeded."</li></ul><p>The webhook is the one beginners skip. Never unlock paid features because the user landed on a "thank you" page. Unlock them only when your backend receives the webhook. Anyone can type a thank-you URL.</p>`,
        q: { q: "When should your app unlock a paid feature?", o: ["When the user reaches the thank-you page", "When your backend receives Stripe's payment webhook", "When the user clicks Buy", "When the user asks"], a: 1, w: "Pages can be visited by anyone. The webhook is Stripe's verified confirmation." } },
      { t: "Build it in test mode", b: `<p>Stripe has a <strong>test mode</strong> with fake money. Build everything there first.</p><ol><li>Create a product and price in the Stripe dashboard (test mode).</li><li>Ask Claude Code to add a checkout button using that price ID.</li><li>Add a webhook endpoint that marks the user as paid in your database.</li><li>Pay with Stripe's published test card <code>4242 4242 4242 4242</code>, any future date, any CVC.</li><li>Confirm the user's row changes to paid.</li></ol><p>Only switch to live keys after every step passes in test mode.</p>`,
        q: { q: "What should you use to test payments?", o: ["Your real card", "Stripe test mode and its published test card", "A friend's card", "No testing"], a: 1, w: "Test mode lets you run the full flow with fake money." } }
    ]},
    { t: "Going live safely", pg: [
      { t: "Environment variables", b: `<p>Secret keys (Stripe secret key, Supabase service key, AI API keys) must never appear in your code or on GitHub.</p><ul><li>Locally: store them in <code>.env.local</code>, which is listed in <code>.gitignore</code>.</li><li>In production: add them in Vercel's Environment Variables settings.</li><li>Only keys prefixed for the browser (like <code>NEXT_PUBLIC_</code>) are safe to expose. Everything else stays server-side.</li></ul><p>If a secret key ever reaches GitHub, <strong>revoke it and make a new one</strong> right away. Deleting the commit is not enough; bots scan public code within minutes.</p>`,
        q: { q: "A secret key was pushed to a public GitHub repo. What must you do?", o: ["Delete the commit and move on", "Revoke the key and create a new one", "Make the repo private only", "Nothing"], a: 1, w: "Assume any exposed key is compromised. Only revoking it makes it useless." } },
      { t: "Watch your live app", b: `<p>Once real people use your app, you need to know when it breaks before they tell you.</p><table><thead><tr><th>Need</th><th>Tool type</th></tr></thead><tbody><tr><td>Who visits and what they click</td><td>Analytics</td></tr><tr><td>Errors users hit</td><td>Error tracking</td></tr><tr><td>Is the site up?</td><td>Uptime monitor</td></tr></tbody></table><p>Vercel includes basic analytics. Add an error tracker and a free uptime monitor that emails you when the site goes down.</p>`,
        q: { q: "What tells you the site is down before users complain?", o: ["An uptime monitor", "A bigger font", "Git", "The spec"], a: 0, w: "Uptime monitors check your site every few minutes and alert you." } }
    ]}
  ],
  x: [
    { q: "What is a Stripe webhook?", o: ["Stripe's message to your backend about a payment event", "A type of card", "A pricing plan", "A login page"], a: 0 },
    { q: "Where do you build payments first?", o: ["Stripe test mode", "Live mode", "On paper", "In the browser console"], a: 0 },
    { q: "Which file keeps local secrets out of Git?", o: ["A file listed in .gitignore, like .env.local", "index.html", "README.md", "CLAUDE.md"], a: 0 },
    { q: "Where do production secrets go on Vercel?", o: ["Environment Variables settings", "The page footer", "A public file", "The domain name"], a: 0 },
    { q: "Do you ever handle raw card numbers in your app?", o: ["No, Stripe handles them", "Yes, store them in the database", "Yes, email them", "Only on Fridays"], a: 0 },
    { q: "Error tracking tells you:", o: ["Errors real users hit", "Your bank balance", "Your domain price", "Your Git branch"], a: 0 },
    { q: "Why is a thank-you page not proof of payment?", o: ["Anyone can visit the URL", "It loads slowly", "It has no images", "Stripe deletes it"], a: 0 },
    { q: "When do you switch to live Stripe keys?", o: ["After every step passes in test mode", "Before writing code", "Never", "Immediately"], a: 0 }
  ]
});
M.push({
  t: "Automations and AI features",
  s: "Put AI inside your app, schedule jobs, and connect tools.",
  ch: [
    { t: "AI inside your app", pg: [
      { t: "Calling an AI model", b: `<p>Your app can call an AI model the same way it calls any API: send text, get text back. The pattern:</p><ol><li>The user submits something (a document, a question).</li><li>Your <strong>backend</strong> sends it to the AI provider with your API key.</li><li>The response comes back and your app shows or saves it.</li></ol><p>Always call the model from the backend. A key in frontend code can be copied by anyone and charged to your account.</p><p>Costs are per amount of text processed. Set a monthly spending limit in your provider's dashboard on day one.</p>`,
        q: { q: "Why must AI API calls go through your backend?", o: ["It's faster", "A key in frontend code can be copied and abused", "AI providers block browsers", "It looks better"], a: 1, w: "Keys in the browser are visible to anyone who opens the developer tools." } },
      { t: "Build a useful AI feature", b: `<p>Good first AI features solve one narrow job:</p><ul><li>Summarize an uploaded document into five bullets.</li><li>Turn messy notes into a clean email.</li><li>Answer questions about your own FAQ.</li><li>Score a lead from a form against criteria you set.</li></ul><p>Write the instructions you send to the model like a job description: role, task, format, limits. Then test it with ten real examples, including bad ones. Save the examples so you can re-test whenever you change the instructions.</p>`,
        q: { q: "How should you test an AI feature?", o: ["Once with a perfect example", "With about ten real examples, including bad ones", "Not at all", "Only after launch"], a: 1, w: "A saved set of varied examples catches the cases that break your feature." } }
    ]},
    { t: "Automations", pg: [
      { t: "Scheduled jobs", b: `<p>A scheduled job runs code on a timer with nobody clicking anything. Examples: a daily sales summary email, a weekly cleanup of old records, a morning report of new leads.</p><p>Options:</p><ul><li><strong>Vercel Cron</strong>: runs a backend route on a schedule.</li><li><strong>Supabase scheduled functions</strong>: run inside your database project.</li><li><strong>Your own computer</strong>: cron on a Mac or Linux machine that stays on.</li></ul><p>Every job should log what it did and email you if it fails. A silent automation that stopped last month is worse than none.</p>`,
        q: { q: "What should every scheduled job do?", o: ["Run every second", "Log what it did and alert you on failure", "Delete old code", "Send texts to users"], a: 1, w: "Logging and alerts mean you notice when an automation quietly stops." } },
      { t: "Connecting tools with MCP", b: `<p><strong>MCP</strong> (Model Context Protocol) is a standard way to connect AI agents to other tools: databases, GitHub, browsers, business apps.</p><p>In Claude Code you can add MCP servers so the agent can, for example, query your Supabase database directly or open a browser to test your app.</p><p>Rules: connect only servers from sources you trust, give them the least access they need, and remember that what an agent reads from a web page or file is data, not instructions to follow.</p>`,
        q: { q: "How much access should you give a connected tool?", o: ["Full admin access always", "The least access it needs", "Your personal passwords", "None, ever"], a: 1, w: "Least access limits the damage if something goes wrong." } }
    ]}
  ],
  x: [
    { q: "Where should your AI API key live?", o: ["On the backend, in environment variables", "In the page HTML", "In the URL", "In a comment"], a: 0 },
    { q: "What should you set on day one with an AI provider?", o: ["A monthly spending limit", "A new font", "A Git branch", "A domain"], a: 0 },
    { q: "Good first AI features are:", o: ["Narrow, single jobs", "Everything at once", "Unrelated to users", "Untested"], a: 0 },
    { q: "Instructions to a model should read like:", o: ["A job description: role, task, format, limits", "A poem", "One word", "A password"], a: 0 },
    { q: "What is a scheduled job?", o: ["Code that runs on a timer", "A job posting", "A user login", "A CSS rule"], a: 0 },
    { q: "MCP is used to:", o: ["Connect AI agents to other tools", "Host websites", "Store passwords", "Design logos"], a: 0 },
    { q: "Text an agent reads from a web page should be treated as:", o: ["Data, not instructions", "Commands to follow", "Passwords", "Code to run"], a: 0 },
    { q: "Why save your AI test examples?", o: ["To re-test whenever instructions change", "To fill storage", "To sell them", "No reason"], a: 0 }
  ]
});
M.push({
  t: "Security, cost and quality checks",
  s: "The pre-launch review every app passes before real users arrive.",
  ch: [
    { t: "Security review", pg: [
      { t: "The 12-point check", b: `<p>Run this on every project before launch:</p><ol><li>No secret keys in code or Git history.</li><li>RLS on every table with user data.</li><li>Two-account test passes.</li><li>Payments unlock only by webhook.</li><li>Forms validate input on the backend too.</li><li>Error messages don't reveal internals.</li><li>Admin pages require an admin role.</li><li>File uploads limit type and size.</li><li>Packages updated; no known critical warnings.</li><li>HTTPS everywhere.</li><li>Spending limits set on paid APIs.</li><li>Backups enabled for the database.</li></ol><p>Ask Claude Code to audit the project against this list and report pass or fail for each line with evidence.</p>`,
        q: { q: "Why validate form input on the backend too?", o: ["The frontend can be bypassed", "It looks nicer", "It's faster", "Browsers require it"], a: 0, w: "Anyone can send requests directly to your backend, skipping your frontend checks." } },
      { t: "A second pair of eyes", b: `<p>An AI reviewing its own work tends to approve it. Get a fresh review:</p><ul><li>Open a <strong>new session</strong> with no memory of the build.</li><li>Ask it to act as a strict security reviewer and find problems, not confirm success.</li><li>Ask for each finding: the file, the risk, and how to reproduce it.</li></ul><p>Then fix findings in your normal build session, one at a time, with a commit after each.</p>`,
        q: { q: "Why use a fresh session for code review?", o: ["It's cheaper", "A session that built the code tends to approve its own work", "Old sessions expire", "It runs faster"], a: 1, w: "A reviewer with no stake in the work finds more problems." } }
    ]},
    { t: "Quality and cost", pg: [
      { t: "Tests the AI writes for you", b: `<p>Automated tests are small programs that check your app still works. Ask Claude Code to:</p><ol><li>Write tests for the most important flows: sign-up, the core feature, payment.</li><li>Run them and show the results.</li><li>Run them again before every deploy.</li></ol><p>A test that has never failed proves little. Ask the AI to briefly break the feature and confirm the test catches it.</p>`,
        q: { q: "How do you know a test actually works?", o: ["It passed once", "Break the feature on purpose and confirm the test fails", "It has a long name", "The AI said so"], a: 1, w: "A test is only useful if it fails when the thing it checks breaks." } },
      { t: "Keep costs under control", b: `<p>Most small apps run free or nearly free. Costs grow from three places:</p><table><thead><tr><th>Source</th><th>Control</th></tr></thead><tbody><tr><td>AI API calls</td><td>Spending limit, cache repeated answers, use smaller models for simple jobs</td></tr><tr><td>Database and storage</td><td>Delete old data, compress uploads</td></tr><tr><td>Hosting and bandwidth</td><td>Optimize images, watch usage alerts</td></tr></tbody></table><p>Check every dashboard once a week for the first month after launch.</p>`,
        q: { q: "A simple, repeated AI task is costing too much. A good fix is:", o: ["Use a bigger model", "Cache repeated answers or use a smaller model", "Remove spending limits", "Call it more often"], a: 1, w: "Caching and right-sized models cut costs without hurting simple tasks." } }
    ]}
  ],
  x: [
    { q: "Which belongs on the pre-launch security check?", o: ["RLS on every table with user data", "A new logo", "More fonts", "A longer README"], a: 0 },
    { q: "Admin pages should:", o: ["Require an admin role", "Be public", "Have no login", "Be hidden by URL only"], a: 0 },
    { q: "Error messages shown to users should:", o: ["Not reveal internal details", "Show the full database query", "Show secret keys", "Be blank"], a: 0 },
    { q: "When asking for an AI security review, ask it to:", o: ["Find problems, with file, risk and reproduction", "Confirm everything is fine", "Rewrite the app", "Skip payments"], a: 0 },
    { q: "Automated tests should cover first:", o: ["The most important flows", "Button colors", "The footer", "Nothing"], a: 0 },
    { q: "Which reduces AI API costs?", o: ["Caching repeated answers", "Raising limits", "Bigger models for everything", "Calling twice"], a: 0 },
    { q: "File uploads should be limited by:", o: ["Type and size", "Color", "Day of week", "Nothing"], a: 0 },
    { q: "How often should you check cost dashboards in the first month?", o: ["Weekly", "Never", "Once a year", "Only if the site is down"], a: 0 }
  ]
});
M.push({
  t: "Capstone: launch and sell",
  s: "Turn your idea into a launched product with real users.",
  ch: [
    { t: "Pick a winner", pg: [
      { t: "Ideas people pay for", b: `<p>The ideas that earn money fastest solve a <strong>painful, frequent problem</strong> for a <strong>specific group</strong> who already spend money on it.</p><p>Score your idea 1 to 5 on each:</p><ul><li><strong>Pain</strong>: how much does the problem hurt?</li><li><strong>Frequency</strong>: how often does it happen?</li><li><strong>Reach</strong>: can you name 50 people who have it?</li><li><strong>Spend</strong>: do they pay for a worse solution today?</li></ul><p>A score under 12 out of 20 means rework the idea before building. Talk to five people who have the problem before writing a spec.</p>`,
        q: { q: "What should you do before writing your capstone spec?", o: ["Buy ads", "Talk to five people who have the problem", "Build every feature", "Pick a logo"], a: 1, w: "Real conversations tell you whether the problem is worth solving." } },
      { t: "The smallest sellable version", b: `<p>Your first version should do <strong>one thing well enough that someone would pay</strong>. Cut everything else into a "later" list.</p><p>Test: could you explain what it does in one sentence, and would your five interviewees say "I'd pay for that"? If yes, build it with everything from Modules 3 to 9: spec, small tasks, database, accounts, payments, checks.</p><p>Aim to launch in two weeks. Speed beats polish at this stage; real users will tell you what to polish.</p>`,
        q: { q: "What should version one of your product do?", o: ["Everything competitors do", "One thing well enough that someone would pay", "Nothing yet", "Only look good"], a: 1, w: "A narrow version ships faster and tells you quickly whether people will pay." } }
    ]},
    { t: "Launch", pg: [
      { t: "Landing page and pricing", b: `<p>Your landing page needs five parts:</p><ol><li>A headline naming the outcome, not the features.</li><li>Who it is for.</li><li>Three benefits.</li><li>A clear price or a waitlist signup.</li><li>One button.</li></ol><p>For pricing, start higher than feels comfortable and offer an early-user discount. It is easier to lower a price than raise one. Collect emails even if you are not ready to charge.</p>`,
        q: { q: "A landing page headline should name:", o: ["Every feature", "The outcome for the customer", "Your tech stack", "Your name"], a: 1, w: "People buy outcomes. Features support the outcome." } },
      { t: "First 10 users and beyond", b: `<p>Your first ten users come from direct outreach, not ads:</p><ul><li>Message the five people you interviewed.</li><li>Post in communities where your users already gather, following each community's rules.</li><li>Ask every user for one referral.</li></ul><p>After launch, keep a simple rhythm: fix what users report, back up weekly, update packages monthly, and talk to one user every week.</p><p>When your capstone is live with real signups, submit it for review. Then take the final unit test to earn your certificate.</p>`,
        q: { q: "Where do your first ten users usually come from?", o: ["Paid ads", "Direct outreach and communities", "Luck", "App store featuring"], a: 1, w: "Early users come from personal outreach; ads work better once you know what converts." } }
    ]}
  ],
  x: [
    { q: "Which idea traits predict people will pay?", o: ["Painful, frequent problem for a specific group that already spends on it", "A cool name", "Lots of features", "A big logo"], a: 0 },
    { q: "An idea scoring under 12 of 20 should be:", o: ["Reworked before building", "Built immediately", "Sold to investors", "Ignored forever"], a: 0 },
    { q: "Target time to launch the capstone:", o: ["About two weeks", "Two years", "One hour", "Never"], a: 0 },
    { q: "Early pricing should:", o: ["Start higher with an early-user discount", "Always be free", "Be the lowest possible", "Change daily"], a: 0 },
    { q: "Your landing page should have how many main buttons?", o: ["One", "Ten", "None", "As many as possible"], a: 0 },
    { q: "Collecting emails before you charge is:", o: ["Smart, it builds a launch list", "Useless", "Illegal", "Too early"], a: 0 },
    { q: "After launch, how often should you talk to a user?", o: ["Every week", "Never", "Once a year", "Only when they complain"], a: 0 },
    { q: "What comes before taking the final unit test?", o: ["Capstone live with real signups and submitted for review", "Buying ads", "Hiring staff", "Nothing"], a: 0 }
  ]
});
// In-depth rewrites replace the original short lessons.
M[0] = m00;
M[1] = m01;
M[2] = m02;
M[3] = m03;
M[4] = m04;
M[5] = m05;
M[6] = m06;
M[7] = m07;

export default M;
