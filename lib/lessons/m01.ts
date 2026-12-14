import type { Module } from "../types";
import { img, flow, checklist, code, example, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

const m01: Module = {
  t: "How software actually works",
  s: "The four parts of every app, and what happens when someone clicks a button.",
  ch: [
    {
      t: "The four parts",
      pg: [
        {
          t: "Frontend, backend, database, API",
          b: join(
            lead("You don't need to write code, but you do need a mental map of what you're asking the AI to build. Almost every app you use, from Instagram to your bank, is made of the same four parts. Naming the right part is the fastest way to get accurate results from AI."),
            goals([
              "Name the four parts of any app and what each is responsible for",
              "Explain why security rules must live in the backend",
              "Write prompts that say which part should change",
            ]),
            h("The restaurant analogy"),
            table(
              ["Part", "In a restaurant", "In an app"],
              [
                ["<b>Frontend</b>", "The dining room and menu: what customers see and touch", "Pages, buttons, forms and colors. Runs in the user's browser or phone."],
                ["<b>Backend</b>", "The kitchen: where the real work happens, out of sight", "Code on a server that checks things, calculates, charges cards and sends emails."],
                ["<b>Database</b>", "The pantry and order book: what's stored", "Where information lives so it's still there tomorrow: users, orders, posts."],
                ["<b>API</b>", "The waiter: carries orders between dining room and kitchen", "The agreed format two pieces of software use to send requests and answers."],
              ],
            ),
            flow([["Frontend", "The booking page you see"], ["API", "Messages between them"], ["Backend", "Checks the rules on the server"], ["Database", "Stores every booking"]], "The four parts of a booking website."),
            h("Why the split matters: trust"),
            p("The frontend runs on the customer's device, so <b>the customer controls it</b>. Anyone can open the browser's developer tools and change a price, unhide a button or skip a check. The backend runs on your server, where users can't reach."),
            p("That gives you the most important rule in this course: <b>anything that protects money, data or permissions must be enforced in the backend</b>. The frontend can show friendly messages, but it can't be trusted to enforce anything."),
            warn("If a rule only exists in the frontend, it isn't a rule. \"Hide the admin button\" is not security. \"The server refuses requests from non-admins\" is."),
            h("Name the part in your prompts"),
            table(
              ["Request", "Part(s) that change"],
              [
                ["Add a phone number field to the signup form", "Frontend"],
                ["Save the phone number with the user", "Backend + database"],
                ["Only let the owner edit their booking", "Backend (enforced) + frontend (hide the button)"],
                ["Text the customer when a booking is confirmed", "Backend, calling an outside texting API"],
              ],
            ),
            example("Instagram: the feed you scroll is the <b>frontend</b>. Deciding which posts you see is the <b>backend</b>. Your photos and followers sit in the <b>database</b>. The app talks to Instagram's servers through an <b>API</b>."),
            exercise("label an app you use", [
              "Pick an app you use daily (food delivery, banking, a game).",
              "List two things you see in its frontend.",
              "List two things it must store in a database.",
              "List one rule that must be enforced in its backend, and what would go wrong if it were only in the frontend.",
            ], "8 min"),
            checklist(["You named two frontend parts you can see", "You named two things the app must store", "You named one backend rule and what breaks if it only lived in the frontend"]),
            note("Services like Supabase (Module 5) give you a ready-made backend and database, so you'll write very little backend code yourself."),
            takeaways([
              "Frontend = what users see; backend = hidden work; database = stored info; API = how they talk.",
              "Users control the frontend, so rules that matter live in the backend.",
              "Name the part in your prompts for more accurate results.",
            ]),
          ),
          q: { q: "Your app hides the \"Delete account\" button from everyone except admins. Is that secure?", o: ["Yes, users can't click a button they can't see", "No, the backend must also refuse non-admin delete requests", "Yes, as long as the button is hidden with CSS and JavaScript", "No, buttons should be removed from the database instead"], a: 1, w: "Users control the frontend and can send requests directly. Only a backend check actually stops a non-admin." },
        },
        {
          t: "What happens when you click",
          b: join(
            lead("Let's follow one click from start to finish. Once you can picture this journey, debugging stops feeling like magic and starts feeling like detective work: you just find which step failed."),
            goals([
              "Trace a request from click to database and back",
              "Use the browser's Network tab to watch real requests",
              "Read status codes to tell whose problem an error is",
            ]),
            h("One click on \"Book\""),
            steps([
              "The <b>frontend</b> collects what you typed: name, date, time.",
              "It sends a <b>request</b> to the backend, like a waiter taking an order to the kitchen.",
              "The <b>backend</b> checks it: are you logged in? Is the date in the future? Is the slot free?",
              "If everything's fine, it writes a new row to the <b>database</b>.",
              "It sends back a <b>response</b>: success, or an error explaining what went wrong.",
              "The frontend shows the result: a confirmation, or an error message.",
            ]),
            flow([["1. Click", "You press Book"], ["2. Request", "Browser sends the details"], ["3. Check", "Backend checks the rules"], ["4. Save", "Database stores it"], ["5. Respond", "Server replies OK"], ["6. Confirm", "Page shows the confirmation"]], "What happens in the second after you click."),
            h("See it for yourself"),
            steps([
              "Open any website in Chrome, Edge or Safari.",
              "Right-click anywhere and choose <b>Inspect</b>. (Safari: first enable <b>Settings → Advanced → Show features for web developers</b>.)",
              "Click the <b>Network</b> tab.",
              "Search or click a button on the site. New lines appear: each is a request.",
              "Click one. <b>Headers</b> shows where it went and its status; <b>Response</b> shows what came back.",
            ]),
            img("m01-network-response.png", "The Network tab after loading a booking page. Three requests: the page, its script, and a fetch to /api/barber. Clicking barber and then Response shows exactly what the backend sent back."),
            h("Status codes: whose problem is it?"),
            table(
              ["Code", "Meaning", "Look at"],
              [
                ["200 / 201", "It worked (201 = something was created)", "Nothing; check the data looks right"],
                ["400", "Bad request: something sent was invalid", "The form or the data the frontend sent"],
                ["401", "Not logged in", "Sign-in and session"],
                ["403", "Logged in, but not allowed", "Permissions and security rules"],
                ["404", "Not found", "The link, route or record ID"],
                ["500", "The server crashed", "The backend code and its logs"],
              ],
            ),
            h("Silent failures"),
            p("The hardest bugs show <b>no error at all</b>: the page says \"Saved!\" but nothing reached the database. That's why professionals check the result at the destination (the database row, the email inbox, the payment in Stripe), not just the message on screen."),
            exercise("trace a real request", [
              "Open the Network tab on any site with a search box.",
              "Type a search and press Enter.",
              "Find the request your search made. Note its status code and how long it took.",
              "Open its Response and find one piece of data that matches what you see on the page.",
            ], "10 min"),
            checklist(["You found the search request in the Network tab", "You noted its status code and time", "You matched one value in the Response to something on the page"]),
            tip("When something breaks, ask <b>which of the six steps failed?</b> That one question turns \"it doesn't work\" into a bug the AI can fix in one try."),
            mistakes([
              ["Only looking at the page.", "The real error is often in the Network tab or the server logs."],
              ["Trusting \"Saved!\" messages.", "Confirm the data actually arrived where it should."],
            ]),
            takeaways([
              "A click sends a request; the backend checks, saves and responds.",
              "The Network tab shows every request and its status code.",
              "400s point to the request or permissions; 500s point to the server.",
            ]),
          ),
          q: { q: "A Save button shows \"Saved!\" but the data isn't there tomorrow. The Network tab shows a 403. What does that suggest?", o: ["The server crashed while saving the data", "The request was refused by a permission check", "The page address the frontend used was wrong", "The save worked and the database lost it overnight"], a: 1, w: "403 means logged in but not allowed. The frontend showed \"Saved!\" without checking the response: a classic silent failure caused by a permission rule." },
        },
      ],
    },
    {
      t: "The tools of the trade",
      pg: [
        {
          t: "Files, folders and the terminal",
          b: join(
            lead("A software project is just a folder of files. The terminal is a window where you type commands instead of clicking. It looks intimidating, but you'll use about ten commands, and the AI usually types them for you. Your job is to understand what you're approving."),
            goals([
              "Open the terminal and move around your folders confidently",
              "Use the ten commands that cover almost all day-to-day work",
              "Judge whether a command the AI wants to run is safe",
            ]),
            h("Opening the terminal"),
            ul([
              "<b>Mac:</b> press Cmd + Space, type <i>Terminal</i>, press Enter.",
              "<b>Windows:</b> press the Windows key, type <i>Terminal</i> (or PowerShell), press Enter.",
            ]),
            shot("Terminal window open on Mac and on Windows"),
            h("The commands you'll actually use"),
            table(
              ["Command", "What it does", "Example"],
              [
                ["<code>pwd</code>", "Shows which folder you're in", "<code>pwd</code>"],
                ["<code>ls</code> (<code>dir</code> on Windows)", "Lists files in this folder", "<code>ls</code>"],
                ["<code>cd name</code>", "Moves into a folder", "<code>cd ai-builder</code>"],
                ["<code>cd ..</code>", "Goes up one folder", "<code>cd ..</code>"],
                ["<code>mkdir name</code>", "Makes a new folder", "<code>mkdir my-app</code>"],
                ["<code>code .</code>", "Opens this folder in VS Code", "<code>code .</code>"],
                ["<code>npm install</code>", "Installs the packages a project needs", "<code>npm install</code>"],
                ["<code>npm run dev</code>", "Starts the app on your computer", "Then open localhost:3000"],
                ["<b>Ctrl + C</b>", "Stops whatever is running", "Press the keys, don't type them"],
                ["<b>↑ arrow</b> / <b>Tab</b>", "Repeat last command / auto-complete names", "Saves typing and typos"],
              ],
            ),
            exercise("move around like a developer", [
              "Open the terminal and type <code>pwd</code>, then Enter. You'll see your home folder.",
              "Type <code>cd Desktop/ai-builder</code> (press Tab to complete names), then Enter.",
              "Type <code>mkdir practice</code>, then <code>cd practice</code>, then <code>pwd</code>.",
              "Type <code>cd ..</code> to go back up, then <code>ls</code> to see <code>practice</code> listed.",
            ], "5 min"),
            img("m01-terminal-basics.png", "The exercise in a real terminal: pwd shows where you are, cd moves, mkdir makes a folder, ls lists what is there."),
            h("Reading a command before you approve it"),
            table(
              ["Looks like", "Risk", "What to do"],
              [
                ["<code>npm install</code>, <code>npm run build</code>, <code>git status</code>", "Routine", "Approve"],
                ["<code>npm install some-package</code>", "Adds code from the internet", "Check the name looks legitimate and expected"],
                ["<code>rm -rf</code>, <code>del /s</code>", "Deletes files permanently", "Read the path carefully; ask the AI why first"],
                ["<code>sudo …</code>, <code>curl … | sh</code>", "Runs with full control of your computer", "Stop and ask why; usually not needed"],
              ],
            ),
            warn("Never paste a command from a random website, video comment or message without understanding it. Commands can delete files or install harmful software."),
            checklist([
              "You can tell which folder you're in and move to any project folder",
              "You can start and stop a running process",
              "You know which commands to approve and which to question",
            ]),
            takeaways([
              "A project is a folder; the terminal moves around and runs things in it.",
              "About ten commands cover nearly everything.",
              "Read commands before approving them, especially deletes and sudo.",
            ]),
          ),
          q: { q: "Claude Code asks to run rm -rf ./old-project. What's the right move?", o: ["Approve it, since AI tools only suggest safe commands", "Check the path is what you expect before approving", "Deny it and restart the computer to be safe", "Approve it, because rm only renames folders"], a: 1, w: "rm -rf permanently deletes. It may be exactly right, but read the path and make sure that's the folder you mean to remove." },
        },
        {
          t: "Map your idea",
          b: join(
            lead("Before you build anything, sketch it. Ten minutes with boxes and arrows saves hours of confused prompting, and the sketch becomes your first spec in Module 3. Professional teams call this a system map."),
            goals([
              "Break any idea into screens, data, rules and outside services",
              "Spot which rules must be enforced in the backend",
              "Cut version one down to about three screens",
            ]),
            h("Answer four questions"),
            steps([
              "<b>Screens (frontend):</b> which pages does the user see? List them.",
              "<b>Data (database):</b> what must be saved? List the \"things\" and their details.",
              "<b>Rules (backend):</b> what must happen securely or automatically?",
              "<b>Outside services (APIs):</b> do you need payments, email, maps, AI?",
            ]),
            h("Worked example: a habit tracker"),
            table(
              ["Question", "Answer"],
              [
                ["Screens", "Sign up / log in · Today (tick off habits) · History (calendar) · Settings"],
                ["Data", "Users (email, name) · Habits (name, owner) · Check-ins (habit, date)"],
                ["Rules", "Users only see their own habits · One check-in per habit per day"],
                ["Outside services", "Email reminder at 8pm (email API) · Paid plan later (Stripe)"],
              ],
            ),
            flow([["Screens", "Log in · Today · History · Settings"], ["Rules (backend)", "Only your own habits · one check-in a day"], ["Data (database)", "Users · Habits · Check-ins"], ["Outside services", "Email reminder · Stripe later"]], "The habit tracker mapped: four boxes you can fill in for any idea."),
            h("How data connects"),
            p("Notice that check-ins belong to a habit, and habits belong to a user. These connections are called <b>relations</b>, and they're how one user's data stays separate from another's. You'll build exactly this in Module 5."),
            example("Dog-walking service: <b>Screens:</b> home, book a walk, my bookings. <b>Data:</b> customers, dogs, bookings (each booking belongs to a customer). <b>Rules:</b> no double-booking a slot; customers only see their own bookings. <b>Services:</b> payment per walk, text reminder the night before."),
            exercise("map your own idea", [
              "On paper or a whiteboard app, answer the four questions for your idea.",
              "Draw arrows: which screen reads which data, which rule protects which data.",
              "Mark every rule that involves money, privacy or permissions with a star. Those must live in the backend.",
              "Circle the three screens that matter most. That's version one; the rest goes on a \"later\" list.",
            ], "15 min"),
            checklist([
              "Your map has screens, data, rules and services",
              "Each piece of data shows who it belongs to",
              "Version one is about three screens",
            ]),
            mistakes([
              ["Skipping the map.", "Unplanned prompts produce apps that need rebuilding."],
              ["Planning every feature.", "Version one should be small enough to finish in a week."],
            ]),
            note("Keep your map. In Module 3 you'll turn it into a one-page spec the AI follows."),
            takeaways([
              "Map screens, data, rules and outside services before building.",
              "Data that belongs to someone needs a relation to its owner.",
              "Keep version one to about three screens.",
            ]),
          ),
          q: { q: "In your dog-walking map, \"customers can only see their own bookings\" is which kind of item?", o: ["A screen, because it decides what the bookings page shows", "A backend rule that protects data, enforced on the server", "An outside service, because it involves other customers", "A piece of data stored in the bookings table"], a: 1, w: "It protects privacy, so it's a rule that must be enforced in the backend, not just hidden in the frontend." },
        },
      ],
    },
  ],
  x: [
    { q: "Which part of an app is what the user sees and clicks?", o: ["Backend", "Database", "Frontend", "API"], a: 2 },
    { q: "What is an API?", o: ["A database that stores every user's information", "An agreed way for two pieces of software to talk", "The programming language most websites are written in", "The service that hosts your site on the internet"], a: 1 },
    { q: "A discount code is checked only in the frontend. What's the risk?", o: ["The code loads slightly slower for customers", "A user can change the frontend and skip the check", "The database may run out of space for codes", "Search engines can index the discount code"], a: 1 },
    { q: "A request returns 403. What does that usually mean?", o: ["The server crashed", "Logged in but not allowed", "The page wasn't found", "Everything worked"], a: 1 },
    { q: "A request returns 500. Where should you look first?", o: ["The backend code and its logs", "The colors in the CSS file", "The user's internet speed", "The domain name settings"], a: 0 },
    { q: "Your form says \"Saved!\" but nothing appears in the database. What's this called?", o: ["A silent failure", "A successful save", "A frontend upgrade", "A slow response"], a: 0 },
    { q: "Which command shows the folder you're currently in?", o: ["ls", "pwd", "cd ..", "mkdir"], a: 1 },
    { q: "The AI asks to run a command starting with sudo. What should you do?", o: ["Approve it, since sudo makes commands run faster", "Stop and ask why it needs full control of your computer", "Approve it, because sudo only reads files", "Retype it without sudo and run it yourself"], a: 1 },
    { q: "Where can you see every request a web page makes and its status code?", o: ["The browser's Network tab", "The browser's history page", "The page's source code view", "The site's hosting dashboard"], a: 0 },
    { q: "In a habit tracker, how does a check-in stay tied to the right person?", o: ["It's stored in the user's browser only", "It belongs to a habit, which belongs to a user (relations)", "The frontend hides other users' check-ins", "Each user gets their own separate website"], a: 1 },
  ],
};

export default m01;
