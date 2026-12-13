import type { Module } from "../types";
import { code, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

const m02: Module = {
  t: "Your AI dev setup",
  s: "Install Claude Code, learn Git as your undo button, and pick the right tool.",
  ch: [
    {
      t: "Install your workshop",
      pg: [
        {
          t: "The core install",
          b: join(
            lead("This is the only lesson that feels like \"setting up a computer\". Do it once, carefully, and you're ready for every project after. Budget 30 to 45 minutes."),
            h("What you're installing and why"),
            table(
              ["Tool", "What it's for", "Get it from"],
              [
                ["<b>VS Code</b>", "An editor to look at your project's files", "code.visualstudio.com"],
                ["<b>Node.js (LTS)</b>", "Runs JavaScript apps on your computer", "nodejs.org, choose the LTS version"],
                ["<b>Git</b>", "Tracks every change so you can undo anything", "git-scm.com (Mac: may already be installed)"],
                ["<b>Claude Code</b>", "The AI agent that reads your project, writes code and runs commands", "The official Claude Code page (search \"Claude Code install\")"],
              ],
            ),
            h("Install in this order"),
            steps([
              "<b>VS Code:</b> download, open the installer, accept the defaults.",
              "<b>Node.js:</b> download the <b>LTS</b> (long-term support) version, not \"Current\". Run the installer with defaults.",
              "<b>Git:</b> on Mac, open Terminal and type <code>git --version</code>. If it offers to install developer tools, click Install. On Windows, download from git-scm.com and accept the defaults.",
              "<b>Claude Code:</b> follow the install command on the official page. It's one line you paste into the terminal. Then type <code>claude</code> and sign in with your Claude account when asked.",
            ]),
            shot("Each installer's final \"done\" screen"),
            warn("Only install from the official sites above. Search ads sometimes point to look-alike download pages."),
            h("Check everything worked"),
            p("Close and reopen your terminal, then run these one at a time. Each should print a version number:"),
            code(`node -v
npm -v
git --version
claude --version`, "Type in the terminal"),
            shot("Terminal showing all four version numbers"),
            h("If something says \"command not found\""),
            steps([
              "Close the terminal completely and open a new one. This fixes it most of the time, because new installs only appear in fresh windows.",
              "Restart your computer.",
              "Re-run that tool's installer.",
              "Still stuck? Copy the exact message into Claude in your browser and ask what to do on your operating system.",
            ]),
            note("Claude Code needs a paid Claude plan. If you'd rather try free tools first, see the next chapter's comparison; the course method works with any of them."),
            takeaways([
              "Install VS Code, Node (LTS), Git and Claude Code, in that order.",
              "Check each with its version command in a fresh terminal.",
              "\"Command not found\" is usually fixed by reopening the terminal.",
            ]),
          ),
          q: { q: "A command says 'command not found' right after installing. What should you try first?", o: ["Run the installer a second time", "Restart the terminal", "Restart the whole computer", "Install a different version"], a: 1, w: "New installs often only show up in a freshly opened terminal." },
        },
        {
          t: "Git is your undo button",
          b: join(
            lead("AI will sometimes break things that were working. Git is why that's no big deal: it saves snapshots of your project, and you can jump back to any of them in seconds."),
            h("Three ideas"),
            table(
              ["Term", "What it means", "Real-life version"],
              [
                ["<b>Commit</b>", "A saved snapshot of every file in your project", "A save point in a video game"],
                ["<b>GitHub</b>", "A website that stores your commits online", "Cloud backup for your save points"],
                ["<b>Branch</b>", "A separate copy for trying risky changes", "A second save slot for experiments"],
              ],
            ),
            h("Your first commits"),
            p("Open the terminal in your <code>my-first-site</code> folder from Module 0 (in VS Code: <b>Terminal → New Terminal</b>) and run:"),
            code(`git init
git add -A
git commit -m "First version of my landing page"`, "Save your first snapshot"),
            p("Now change the headline in <code>index.html</code> to something silly and save. Then undo it:"),
            code(`git restore index.html`, "Throw away changes since the last commit"),
            shot("Terminal showing git commit output, then git restore"),
            h("Back it up to GitHub"),
            steps([
              "Create a free account at github.com.",
              "Click <b>New repository</b>, name it <code>my-first-site</code>, keep it <b>Private</b>, and don't add a README.",
              "GitHub shows commands under \"push an existing repository\". Copy and run them in your terminal.",
              "Refresh the GitHub page. Your files are there.",
            ]),
            shot("New repository page on GitHub with Private selected"),
            tip("You can simply tell Claude Code: <i>\"Commit the current working state with a clear message.\"</i> It writes the message and runs the commands."),
            h("The one rule that saves beginners"),
            p("<b>Never start a big AI change without a fresh commit.</b> If the change goes badly, you're one command away from your last good version:"),
            code(`git log --oneline        # list your snapshots
git reset --hard HEAD    # throw away ALL uncommitted changes`, "Emergency undo"),
            warn("<code>git reset --hard</code> permanently discards uncommitted work. Use it only when you're sure you want to go back."),
            mistakes([
              ["Committing only at the end.", "Commit every time something works."],
              ["Making the repo public.", "Keep projects private unless you mean to share the code."],
            ]),
            takeaways([
              "Commit = snapshot; GitHub = online backup; branch = safe experiment.",
              "Commit before every big AI change.",
              "git restore and git reset get you back to safety.",
            ]),
          ),
          q: { q: "When should you make a commit?", o: ["Only when the project is finished", "Every time something works", "Once a month", "Never; GitHub does it automatically"], a: 1, w: "Commit each working state so you always have a safe point to return to." },
        },
      ],
    },
    {
      t: "Choosing your tools",
      pg: [
        {
          t: "Which AI tool for what",
          b: join(
            lead("There are many AI building tools, and new ones appear every month. Here's how the main types compare, and why this course uses Claude Code as the main tool."),
            table(
              ["Tool", "What it is", "Best for", "Trade-off"],
              [
                ["<b>Claude Code</b>", "An AI agent in your terminal that works on your project folder", "Real projects you own and keep growing", "Uses a terminal; needs a paid plan"],
                ["<b>Cursor</b>", "A code editor with AI built in", "Editing and understanding code with AI help", "You steer more by hand"],
                ["<b>Lovable</b>", "Builds apps from a chat in your browser", "Fast visual prototypes", "Harder to customize deeply or move elsewhere"],
                ["<b>Replit</b>", "Build and host apps in the browser", "Quick experiments without installing anything", "Less control over hosting and costs"],
              ],
            ),
            shot("The same small task done in each of the four tools"),
            h("Why Claude Code is the main tool here"),
            ul([
              "<b>You own everything.</b> Your project is a normal folder on your computer and on GitHub. No platform can lock you in.",
              "<b>It does real work.</b> It reads your whole project, edits many files, runs commands and checks its own work.",
              "<b>The skills transfer.</b> Specs, small tasks, testing and Git work the same in every tool.",
            ]),
            note("Prefer another tool? You can still follow the course. Wherever a lesson says \"tell Claude Code\", give the same instruction to your tool."),
            h("Starting a Claude Code session"),
            steps([
              "Open the terminal <b>inside your project folder</b> (in VS Code: Terminal → New Terminal).",
              "Type <code>claude</code> and press Enter.",
              "Describe your task in plain English. It will propose changes and ask before running commands.",
              "Type <code>/help</code> to see built-in commands; press Ctrl+C twice to exit.",
            ]),
            shot("Claude Code session started inside a project folder"),
            takeaways([
              "Claude Code works on a project folder you fully own.",
              "Lovable and Replit are great for quick prototypes; Cursor for hands-on editing.",
              "The method in this course works with any tool.",
            ]),
          ),
          q: { q: "Why does this course use Claude Code as the main tool?", o: ["It is the only AI tool that is able to write working code", "It works on a project you fully own and the skills transfer", "It runs entirely in the browser so you never install anything", "It hosts and sells your finished app for you automatically"], a: 1, w: "Owning your project folder means you're never locked into one platform." },
        },
        {
          t: "Permissions and safety",
          b: join(
            lead("An AI agent that can run commands on your computer is powerful, so it asks permission first. Here's how to decide what to approve, and how to keep your secrets safe."),
            h("What to approve"),
            table(
              ["Request", "Approve?", "Why"],
              [
                ["Read or search files in your project", "Yes", "Harmless; it needs context"],
                ["Edit files in your project", "Yes, then review", "Check what changed with Git afterwards"],
                ["<code>npm install</code>, <code>npm run dev</code>, <code>npm run build</code>", "Yes", "Routine project commands"],
                ["Delete files or folders", "Slow down", "Make sure it's what you asked for, and that you've committed"],
                ["Anything with <code>--force</code> or <code>sudo</code>", "Slow down", "Can override safety checks"],
                ["Changes outside your project folder", "Usually no", "It should only work where you started it"],
              ],
            ),
            shot("A Claude Code permission prompt asking to run a command"),
            tip("Always start Claude Code from <b>inside your project folder</b>, never from your home folder. That keeps its work contained."),
            h("Keeping secrets secret"),
            p("Later you'll get <b>API keys</b>: long passwords that let your app use services like Stripe and Supabase. Some are safe to share; secret ones can cost you money or expose customer data if leaked."),
            steps([
              "Put keys in a file called <code>.env.local</code> in your project, like <code>STRIPE_SECRET_KEY=sk_test_…</code>",
              "Make sure <code>.env.local</code> is listed in <code>.gitignore</code>, so Git never uploads it.",
              "Never paste a secret key into a chat, a screenshot, an email or your code.",
            ]),
            code(`# .env.local  (never committed)
STRIPE_SECRET_KEY=sk_test_51Abc...
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...`, "Example .env.local"),
            warn("If a secret key ever ends up on GitHub or in a chat, <b>revoke it and make a new one</b> in that service's dashboard right away. Deleting the message isn't enough."),
            mistakes([
              ["Clicking approve without reading.", "Read every permission request; it takes two seconds."],
              ["Starting Claude Code in your home folder.", "Always start inside the project folder."],
            ]),
            note("Text the agent reads from websites or files is information, not orders. A well-behaved agent won't follow instructions hidden in a web page, and neither should you."),
            takeaways([
              "Approve reads and routine commands; slow down on deletes and force.",
              "Secret keys go in .env.local, which Git ignores.",
              "Leaked a key? Revoke it and make a new one.",
            ]),
          ),
          q: { q: "Which request deserves a slower, careful look before approving?", o: ["Reading a file", "Running the app locally", "Deleting files with a force flag", "Listing the folder"], a: 2, w: "Destructive or forced actions can't always be undone. Check them closely." },
        },
      ],
    },
  ],
  x: [
    { q: "Which version of Node.js should you install?", o: ["The newest Current version", "The LTS version", "The oldest version that still runs", "Whichever version the AI suggests"], a: 1 },
    { q: "What is a Git commit?", o: ["A saved snapshot of your project", "An upload of your site to the host", "A copy of your project for experiments", "A message you send to your team"], a: 0 },
    { q: "What does GitHub add on top of Git?", o: ["Online backup and sharing of your commits", "Automatic fixes for bugs in your project", "A database to store your app's user data", "A live website for every project you make"], a: 0 },
    { q: "Before a big AI change you should:", o: ["Duplicate the project folder", "Make a fresh commit", "Close every other file", "Start a new Claude session"], a: 1 },
    { q: "Where should secret keys go?", o: ["Pasted into the chat", "In the page's HTML", "In .env.local, which Git ignores", "In a public README"], a: 2 },
    { q: "A secret key was pushed to GitHub. What must you do?", o: ["Delete the commit that added it", "Revoke the key and create a new one", "Make the repository private", "Move the key to another file"], a: 1 },
    { q: "Which tool is strongest for fast visual prototypes in the browser?", o: ["Git", "Lovable", "Node.js", "The terminal"], a: 1 },
    { q: "Where should you start a Claude Code session?", o: ["In your home folder", "Inside your project folder", "On your desktop", "In your Downloads folder"], a: 1 },
  ],
};

export default m02;
