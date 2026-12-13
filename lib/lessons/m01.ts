import type { Module } from "../types";
import { example, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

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
            lead("You don't need to know how to write code, but you do need a mental map of what you're asking the AI to build. Almost every app on your phone is made of the same four parts."),
            h("The restaurant analogy"),
            table(
              ["Part", "In a restaurant", "In an app"],
              [
                ["<b>Frontend</b>", "The dining room and menu: what customers see and touch", "Pages, buttons, forms, colors. Runs in the user's browser or phone."],
                ["<b>Backend</b>", "The kitchen: where the real work happens, out of sight", "Code on a server that checks things, calculates, charges cards and sends emails."],
                ["<b>Database</b>", "The pantry and the order book: what's stored", "Where information lives so it's still there tomorrow: users, orders, posts."],
                ["<b>API</b>", "The waiter: carries orders between the dining room and kitchen", "The agreed way two pieces of software send requests and answers."],
              ],
            ),
            shot("A booking website labeled: frontend (page), backend (server), database (table), API (arrows)"),
            h("Why the split matters"),
            p("The frontend runs on the customer's device, which means <b>the customer can see and change it</b>. Anyone can open the browser's developer tools and edit what's on their screen. That's why anything important (prices, permissions, payments) must be checked in the backend, where users can't reach."),
            warn("If a rule only exists in the frontend, it isn't a rule. \"Hide the admin button\" is not security. \"The server refuses non-admin requests\" is."),
            h("Naming the part makes AI more accurate"),
            p("When you prompt, saying which part you mean cuts mistakes dramatically:"),
            ul([
              "\"Add a phone number field to the signup form\": a <b>frontend</b> change.",
              "\"Save the phone number with the user\": a <b>database</b> and <b>backend</b> change.",
              "\"Text the customer when their booking is confirmed\": a <b>backend</b> change that calls an outside <b>API</b> (a texting service).",
            ]),
            example("Instagram: the feed you scroll is the <b>frontend</b>. Deciding which posts you see is the <b>backend</b>. Your photos and followers are in the <b>database</b>. The app on your phone talks to Instagram's servers through an <b>API</b>."),
            note("Services like Supabase (Module 5) give you a backend and database ready-made, so you write very little backend code yourself."),
            takeaways([
              "Frontend = what users see; backend = hidden work; database = stored info; API = how they talk.",
              "Users can change anything in the frontend, so important rules live in the backend.",
              "Name the part in your prompts for more accurate results.",
            ]),
          ),
          q: { q: "Where should code that charges a customer's card run?", o: ["Frontend", "Backend", "In the database", "In the browser's storage"], a: 1, w: "Anything sensitive runs on the backend, where users can't see or change it." },
        },
        {
          t: "What happens when you click",
          b: join(
            lead("Let's follow a single click from start to finish. Once you can picture this journey, debugging stops feeling like magic and starts feeling like detective work."),
            h("One click on \"Book\""),
            steps([
              "The <b>frontend</b> collects what you typed: name, date, time.",
              "It sends a <b>request</b> across the internet to the backend, like a waiter taking an order to the kitchen.",
              "The <b>backend</b> checks it: are you logged in? Is the date in the future? Is that time free?",
              "If everything's fine, it writes a new row to the <b>database</b>.",
              "It sends back a <b>response</b>: success, or an error explaining what went wrong.",
              "The frontend shows you the result: a confirmation, or an error message.",
            ]),
            shot("Diagram of the six steps from click to confirmation"),
            h("See it for yourself"),
            steps([
              "Open any website in Chrome, Edge or Safari.",
              "Right-click anywhere and choose <b>Inspect</b> (in Safari, first enable Develop menu in Settings → Advanced).",
              "Click the <b>Network</b> tab.",
              "Click a button or search on the site. Watch new lines appear: each is a request.",
              "Click one to see what was sent and what came back.",
            ]),
            shot("Browser Network tab with one request selected, showing the response"),
            h("Status codes: the response's mood"),
            table(
              ["Code", "Meaning", "Whose problem"],
              [
                ["200", "OK, it worked", "Nobody's"],
                ["400", "Bad request: something sent was invalid", "The frontend or the user"],
                ["401", "Not logged in", "Login"],
                ["403", "Logged in but not allowed", "Permissions"],
                ["404", "Not found: wrong address", "The link or route"],
                ["500", "The server crashed", "The backend"],
              ],
            ),
            tip("When something breaks, ask: <b>which of the six steps failed?</b> That single question turns \"it doesn't work\" into a bug the AI can fix in one try."),
            mistakes([
              ["Only looking at the page.", "The real error is often in the Network tab or the terminal."],
              ["Assuming success because nothing crashed.", "Check that data actually reached the database."],
            ]),
            takeaways([
              "A click sends a request; the backend checks, saves and sends a response.",
              "The browser's Network tab shows every request and its status code.",
              "400s point to the request or permissions; 500s point to the server.",
            ]),
          ),
          q: { q: "A button click sends what to the backend?", o: ["A response", "A request", "A database", "A domain"], a: 1, w: "The frontend sends a request; the backend answers with a response." },
        },
      ],
    },
    {
      t: "The tools of the trade",
      pg: [
        {
          t: "Files, folders and the terminal",
          b: join(
            lead("A software project is just a folder of files. The terminal is a window where you type commands instead of clicking. It looks intimidating, but you only need about ten commands, and the AI usually types them for you."),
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
                ["<code>cd name</code>", "Moves into a folder", "<code>cd Desktop</code>"],
                ["<code>cd ..</code>", "Goes up one folder", "<code>cd ..</code>"],
                ["<code>mkdir name</code>", "Makes a new folder", "<code>mkdir my-app</code>"],
                ["<code>npm install</code>", "Installs the packages a project needs", "<code>npm install</code>"],
                ["<code>npm run dev</code>", "Starts the app on your computer", "Then open localhost:3000"],
                ["<b>Ctrl + C</b>", "Stops whatever is running", "Press the keys, not type them"],
                ["<b>↑ arrow</b>", "Brings back your last command", "Saves retyping"],
              ],
            ),
            h("Try it now"),
            steps([
              "Open the terminal and type <code>pwd</code>, then Enter. You'll see your home folder.",
              "Type <code>cd Desktop</code>, then <code>mkdir practice</code>, then <code>cd practice</code>.",
              "Type <code>pwd</code> again. You're now inside the new folder.",
              "Type <code>cd ..</code> to go back up to the Desktop.",
            ]),
            shot("Terminal after running pwd, cd Desktop, mkdir practice, cd practice"),
            tip("Press <b>Tab</b> while typing a folder name and the terminal will finish it for you."),
            h("Why you still need to know this"),
            p("AI tools like Claude Code run commands for you, but they ask permission first. You need to understand what you're approving. \"Run npm install\" is routine; a command that deletes folders deserves a second look."),
            warn("Never paste a command from a random website or message without understanding it. Commands can delete files or install harmful software."),
            takeaways([
              "A project is a folder; the terminal moves around and runs things in it.",
              "pwd, ls, cd, mkdir, npm install, npm run dev and Ctrl+C cover most of your needs.",
              "Know the commands so you can safely approve what the AI runs.",
            ]),
          ),
          q: { q: "Which command moves you up one folder?", o: ["ls", "cd ..", "pwd", "mkdir"], a: 1, w: "cd .. moves to the parent folder." },
        },
        {
          t: "Map your idea",
          b: join(
            lead("Before you build anything, sketch it. Ten minutes with boxes and arrows saves hours of confused prompting, and the sketch becomes your first spec in Module 3."),
            h("Answer four questions"),
            steps([
              "<b>Screens (frontend):</b> what pages does the user see? List them.",
              "<b>Data (database):</b> what information must be saved? List the \"things\" and their details.",
              "<b>Rules (backend):</b> what must happen securely or automatically?",
              "<b>Outside services (APIs):</b> do you need payments, email, maps, AI?",
            ]),
            h("Worked example: a habit tracker"),
            table(
              ["Question", "Answer"],
              [
                ["Screens", "Sign up / log in · Today (tick off habits) · History (calendar view) · Settings"],
                ["Data", "Users (email, name) · Habits (name, owner) · Check-ins (habit, date)"],
                ["Rules", "Users only see their own habits · One check-in per habit per day"],
                ["Outside services", "Email reminder at 8pm (email API) · Optional: paid plan (Stripe)"],
              ],
            ),
            shot("Hand-drawn box-and-arrow map of the habit tracker"),
            h("Your turn"),
            p("Grab paper or a whiteboard app and map your own idea. Keep it rough. Arrows show what connects to what: a screen reads data, a rule protects data, a service sends something out."),
            example("Dog-walking service: <b>Screens:</b> home, book a walk, my bookings. <b>Data:</b> customers, dogs, bookings. <b>Rules:</b> no double-booking a time slot; customers only see their own bookings. <b>Services:</b> payment for each walk, text reminder the night before."),
            tip("If your map has more than five screens, circle the three that matter most. That's your first version. The rest goes on a \"later\" list."),
            mistakes([
              ["Skipping the map.", "Unplanned prompts produce apps that need rebuilding."],
              ["Planning every feature.", "Version one should be small enough to finish in a week."],
            ]),
            note("Keep your map. In Module 3 you'll turn it into a one-page spec that the AI follows."),
            takeaways([
              "Map screens, data, rules and outside services before building.",
              "Arrows show how parts connect.",
              "Keep version one to about three screens.",
            ]),
          ),
          q: { q: "In a habit tracker, the users' daily check-ins belong in which part?", o: ["Frontend", "Database", "Terminal", "Domain name"], a: 1, w: "Information that must still exist tomorrow lives in the database." },
        },
      ],
    },
  ],
  x: [
    { q: "Which part of an app is what the user sees and clicks?", o: ["Backend", "Database", "Frontend", "API"], a: 2 },
    { q: "What is an API?", o: ["A database that stores every user's information", "An agreed way for two pieces of software to talk", "The programming language most websites are written in", "The service that hosts your site on the internet"], a: 1 },
    { q: "Why must important rules live in the backend?", o: ["Backend code runs faster, so rules check more quickly", "Users can see and change anything in the frontend", "Browsers are not able to run if-then logic at all", "Hosting companies require rules to be on the server"], a: 1 },
    { q: "What does a 403 status code usually mean?", o: ["Success", "Logged in but not allowed", "The server crashed", "Page not found"], a: 1 },
    { q: "What does the terminal command ls do?", o: ["Deletes the files in the current folder", "Lists files in the current folder", "Logs you out of the current session", "Launches the app in your browser"], a: 1 },
    { q: "How do you stop a running process in the terminal?", o: ["Ctrl + C", "Ctrl + S", "Ctrl + Z, then Enter", "Type exit and press Enter"], a: 0 },
    { q: "Where can you see every request a web page makes?", o: ["The browser's Network tab", "The browser's history page", "The page's source code view", "The site's hosting dashboard"], a: 0 },
    { q: "When mapping an idea, which belongs under 'Data'?", o: ["A login screen", "Bookings with a date and owner", "A text-message service", "The color scheme"], a: 1 },
  ],
};

export default m01;
