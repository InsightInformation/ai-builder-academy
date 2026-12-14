import type { Module } from "../types";
import { clip, teen, img, checklist, code, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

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
            goals(["Install the four tools every project in this course uses", "Verify each install from the terminal", "Fix the most common install problems on your own"]),
            clip("m02-install-and-check", "Installing and checking your tools"),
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
            teen(join(
              p("Claude Code and Claude accounts are for people 18 and older. You'll use Claude through <b>GitHub Copilot</b> instead, which runs inside VS Code. GitHub accounts are allowed from age 13. Install VS Code, Node.js and Git exactly as above, then:"),
              steps([
                "Create a free account at <b>github.com</b> (you need it for the next lesson anyway).",
                "If you're a student, apply for <b>GitHub Education</b> at education.github.com with your school email or student ID. Verified students get Copilot Student free; on that plan Copilot chooses the AI model for you. Not verified yet? Every GitHub account also gets <b>Copilot Free</b>, with a monthly usage limit, so you can start today.",
                "To pick Claude by name, a parent or guardian can add a paid <b>Copilot Pro</b> plan. Then choose a Claude model from the model menu in the chat box.",
                "In VS Code, open Extensions, install <b>GitHub Copilot</b> and sign in with GitHub.",
                "Open the Chat panel and switch its mode to <b>Agent</b>. Agent mode reads your project, edits files and asks before running commands, like Claude Code.",
              ]),
              p("For the rest of the course: wherever a lesson says <b>Claude Code</b>, use <b>Copilot in Agent mode</b> with the same prompt. Open your project with <b>File → Open Folder</b> instead of typing <code>claude</code>, and run commands in VS Code's own terminal (<b>Terminal → New Terminal</b>). Skip the <code>claude --version</code> check below; a signed-in Copilot icon in VS Code means you're ready."),
            )),
            shot("Each installer's final \"done\" screen"),
            warn("Only install from the official sites above. Search ads sometimes point to look-alike download pages."),
            h("Check everything worked"),
            p("Close and reopen your terminal, then run these one at a time. Each should print a version number:"),
            code(`node -v
npm -v
git --version
claude --version`, "Type in the terminal"),
            img("m02-versions.png", "All four tools installed: each command prints a version number. Yours may be newer; any number means it worked."),
            h("If something says \"command not found\""),
            steps([
              "Close the terminal completely and open a new one. This fixes it most of the time, because new installs only appear in fresh windows.",
              "Restart your computer.",
              "Re-run that tool's installer.",
              "Still stuck? Copy the exact message into Claude in your browser and ask what to do on your operating system.",
            ]),
            note("Claude Code needs a paid Claude plan, and you must be 18 or older to use it. If you'd rather try free tools first, see the next chapter's comparison; the course method works with any of them."),
            h("What each tool actually does in a build"),
            p("When you ask Claude Code for a feature, it edits files (you review them in <b>VS Code</b>), runs your app with <b>Node.js</b>, and saves checkpoints with <b>Git</b>. Knowing which tool is doing what makes error messages far less mysterious: an error mentioning <code>npm</code> is a Node problem, one mentioning <code>commit</code> is a Git problem."),
            exercise("install and verify", ["Install VS Code, Node.js (LTS), Git and Claude Code in that order.", "Open a fresh terminal and run the four version commands above.", "Run <code>cd</code> into your <code>ai-builder</code> folder, then type <code>claude</code> and sign in.", "Ask Claude Code: <i>\"What folder are you in, and what files can you see?\"</i> Confirm the answer matches reality."], "30–45 min"),
            checklist(["All four version commands print a number", "Claude Code starts and you're signed in", "It correctly describes the folder you started it in"]),
            takeaways([
              "Install VS Code, Node (LTS), Git and Claude Code, in that order.",
              "Check each with its version command in a fresh terminal.",
              "\"Command not found\" is usually fixed by reopening the terminal.",
            ]),
          ),
          q: { q: "Claude Code says \"command not found\" right after you installed it. What should you try first?", o: ["Run the installer a second time to repair it", "Close the terminal and open a fresh one", "Restart the computer and reinstall Node.js", "Install a different version of Claude Code"], a: 1, w: "New installs usually only appear in a freshly opened terminal. Try that before anything else." },
        },
        {
          t: "Git is your undo button",
          b: join(
            lead("AI will sometimes break things that were working. Git is why that's no big deal: it saves snapshots of your project, and you can jump back to any of them in seconds."),
            goals(["Save snapshots of your project with commits", "Undo bad changes in seconds", "Back up your work privately on GitHub"]),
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
            p("First, tell Git who you are. You only do this once per computer, and it labels your snapshots. Use the same email you'll use for GitHub:"),
            code(`git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main`, "One-time setup"),
            p("Now open the terminal in your <code>my-first-site</code> folder from Module 0 (in VS Code: <b>Terminal → New Terminal</b>) and run:"),
            code(`git init
git add -A
git commit -m "First version of my landing page"`, "Save your first snapshot"),
            p("Now change the headline in <code>index.html</code> to something silly and save. Then undo it:"),
            code(`git restore index.html`, "Throw away changes since the last commit"),
            img("m02-git-commit-restore.png", "Your first commit, then an unwanted change (M = modified) thrown away with git restore. \"Working tree clean\" means you are back to the saved snapshot."),
            h("Back it up to GitHub"),
            steps([
              "Create a free account at github.com.",
              "Click <b>New repository</b>, name it <code>my-first-site</code>, keep it <b>Private</b>, and don't add a README.",
              "GitHub shows commands under \"push an existing repository\". Copy and run them in your terminal.",
              "Refresh the GitHub page. Your files are there.",
            ]),
            img("m02-github-private.png", "GitHub's new repository page. Name it, then set visibility to Private (highlighted) so only you can see your code."),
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
            h("Check what changed before you commit"),
            p("Two commands show you exactly what the AI did, so you never commit blind:"),
            code("git status      # which files changed\ngit diff        # the exact lines that changed", "Review before committing"),
            p("Professionals read the diff before every commit. You don't need to understand every line; look for surprises, like files you didn't expect to change."),
            exercise("practice the safety net", ["In <code>my-first-site</code>, run <code>git init</code> and make your first commit.", "Change the headline, run <code>git diff</code>, and read the change.", "Throw it away with <code>git restore index.html</code> and confirm the old headline is back.", "Create a private GitHub repository and push your commit to it."], "20 min"),
            checklist(["<code>git log --oneline</code> shows at least one commit", "You've undone a change with <code>git restore</code>", "Your files appear in a private GitHub repository"]),
            takeaways([
              "Commit = snapshot; GitHub = online backup; branch = safe experiment.",
              "Commit before every big AI change.",
              "git restore and git reset get you back to safety.",
            ]),
          ),
          q: { q: "You asked the AI for a big redesign and it broke the page. You committed right before. What's the fastest safe fix?", o: ["Ask the AI to undo its own changes from memory", "Discard the uncommitted changes and return to your last commit", "Delete the project folder and rebuild it from GitHub", "Keep asking for fixes until the page works again"], a: 1, w: "Your last commit is a known-good snapshot. Restoring it takes seconds; chasing fixes on a broken redesign can take hours." },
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
            goals(["Know what each major AI building tool is good at", "Choose the right tool for prototypes vs real products", "Start and use a Claude Code session properly"]),
            table(
              ["Tool", "What it is", "Best for", "Trade-off"],
              [
                ["<b>Claude Code</b>", "An AI agent in your terminal that works on your project folder", "Real projects you own and keep growing", "Uses a terminal; needs a paid plan; 18+"],
                ["<b>GitHub Copilot (Agent mode)</b>", "An AI agent inside VS Code that can use Claude models", "Students under 18 following this course", "Picking Claude by name needs Copilot Pro"],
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
            img("m02-claude-code-session.png", "Claude Code started inside a project folder: the folder path under the version is where it will work. Type your request at the ❯ prompt."),
            h("Write better instructions for any tool"),
            ul(["Say <b>which files or part</b> of the app to change.", "Say <b>what done looks like</b> so the tool can check itself.", "Ask it to <b>plan first</b> for anything bigger than a small fix.", "Ask it to <b>run the build</b> and report errors before saying it's finished."]),
            exercise("your first Claude Code task", ["Open your <code>my-first-site</code> folder in VS Code and start <code>claude</code> in its terminal.", "Ask: <i>\"Add a short FAQ section with 3 questions below the benefits. Don't change anything else. Show me which file you changed.\"</i>", "Open <code>index.html</code> in your browser and check the FAQ.", "Run <code>git diff</code> to see the change, then commit it."], "15 min"),
            checklist(["Claude Code changed only what you asked", "You reviewed the change with git diff", "The change is committed"]),
            takeaways([
              "Claude Code works on a project folder you fully own.",
              "Lovable and Replit are great for quick prototypes; Cursor for hands-on editing.",
              "The method in this course works with any tool.",
            ]),
          ),
          q: { q: "You want to test a rough app idea in an hour without installing anything, then rebuild it properly later. Which tool fits that first step best?", o: ["Claude Code working on a project folder", "A browser-based builder like Lovable or Replit", "Git with a new branch for the experiment", "VS Code with no AI extensions installed"], a: 1, w: "Browser builders are fastest for throwaway prototypes. For a product you'll grow and own, you'd move to a project folder with Claude Code." },
        },
        {
          t: "Permissions and safety",
          b: join(
            lead("An AI agent that can run commands on your computer is powerful, so it asks permission first. Here's how to decide what to approve, and how to keep your secrets safe."),
            goals(["Decide what an AI agent should be allowed to do", "Keep API keys out of chats, code and GitHub", "Respond correctly if a key leaks"]),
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
            img("m02-permission-prompt.png", "A permission prompt. Claude Code says what the command is for and shows it in full. Read it, then choose Yes once, Yes for this kind of command, or No."),
            tip("Always start Claude Code from <b>inside your project folder</b>, never from your home folder. That keeps its work contained."),
            teen("Copilot in Agent mode shows the command and waits for you to click <b>Continue</b> before running it. Use exactly the same rules from the table above. Open only your project folder in VS Code, so it works where you expect."),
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
            h("Which keys are secret?"),
            table(["Key type", "Example prefix", "Safe in frontend code?"], [["Publishable / public key", "<code>pk_</code>, <code>sb_publishable_</code>", "Yes, it's designed to be public"], ["Secret / service key", "<code>sk_</code>, <code>sb_secret_</code>", "Never; backend and .env.local only"], ["Webhook signing secret", "<code>whsec_</code>", "Never; backend only"]]),
            exercise("set up secret hygiene", ["In <code>my-first-site</code>, create a file named <code>.env.local</code> with a fake line: <code>TEST_SECRET=not-real</code>.", "Create <code>.gitignore</code> containing <code>.env.local</code> on its own line.", "Run <code>git status</code>. Confirm <code>.env.local</code> is <b>not</b> listed.", "Commit the <code>.gitignore</code> file."], "10 min"),
            checklist(["<code>.env.local</code> never appears in git status", "<code>.gitignore</code> is committed", "You can tell a publishable key from a secret key by its prefix"]),
            takeaways([
              "Approve reads and routine commands; slow down on deletes and force.",
              "Secret keys go in .env.local, which Git ignores.",
              "Leaked a key? Revoke it and make a new one.",
            ]),
          ),
          q: { q: "You pasted a Stripe secret key (sk_…) into a public GitHub repo by mistake. What fully fixes it?", o: ["Delete the commit that added the key", "Revoke the key in Stripe and create a new one", "Make the GitHub repository private immediately", "Move the key into a different file and commit"], a: 1, w: "Once a secret is exposed, assume it's copied. Only revoking it makes the old key useless." },
        },
      ],
    },
  ],
  x: [
    { q: "Which version of Node.js should you install?", o: ["The newest Current version", "The LTS version", "The oldest version that still runs", "Whichever version the AI suggests"], a: 1 },
    { q: "Which command shows the exact lines that changed since your last commit?", o: ["git log", "git diff", "git init", "git push"], a: 1 },
    { q: "What does GitHub add on top of Git?", o: ["Online backup and sharing of your commits", "Automatic fixes for bugs in your project", "A database to store your app's user data", "A live website for every project you make"], a: 0 },
    { q: "You're about to ask for a big change. What should you do first?", o: ["Duplicate the project folder", "Make a fresh commit", "Close every other file", "Start a new Claude session"], a: 1 },
    { q: "Where should secret keys go?", o: ["Pasted into the chat", "In the page's HTML", "In .env.local, which Git ignores", "In a public README"], a: 2 },
    { q: "A secret key was pushed to GitHub. What must you do?", o: ["Delete the commit that added it", "Revoke the key and create a new one", "Make the repository private", "Move the key to another file"], a: 1 },
    { q: "Which key prefix is safe to use in frontend code?", o: ["sk_", "whsec_", "pk_", "sb_secret_"], a: 2 },
    { q: "Claude Code asks to edit a file outside your project folder. What's the best response?", o: ["Approve it, since it knows what it's doing", "Usually deny; it should work only in your project", "Approve it and restart the computer afterwards", "Deny it and uninstall Claude Code"], a: 1 },
    { q: "Where should you start a Claude Code session?", o: ["In your home folder", "Inside your project folder", "On your desktop", "In your Downloads folder"], a: 1 },
    { q: "git status doesn't list .env.local after you created it. What does that mean?", o: ["Git is ignoring it, as intended", "The file failed to save", "Git is broken and must be reinstalled", "The key inside it has leaked"], a: 0 },
  ],
};

export default m02;
