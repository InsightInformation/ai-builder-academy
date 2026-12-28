import type { CustomLesson } from "./custom";
import { checklist, doc, exercise, flow, goals, h, join, lead, mistakes, note, p, steps, table, takeaways, tip, ul, warn } from "./h";

// Pro lessons (AI Builder Academy Pro). Course material only: no calls, no done-for-you work, no income promises.
const pg = (t: string, b: string, q: { q: string; o: string[]; a: number; w: string }) => ({ t, b, q });

const PRO_LESSONS: Record<string, CustomLesson> = {
  "pro-start": {
    t: "Pro: start here",
    s: "How to use Pro, and your business plan built around your own idea.",
    pg: [
      pg("Welcome to Pro", join(
        lead("Pro is the business side of AI Builder Academy. The course teaches you to build. Pro gives you the playbooks, templates and starter apps to turn what you build into a business. Everything here is course material you work through at your own pace."),
        goals(["Know what's in Pro and where to start", "Send us your business idea for your Pro lesson", "Pick the playbook that matches your plan"]),
        flow([["Pick a playbook", "clients, product or digital"], ["Use the kit", "proposal, contract, invoice, pricing"], ["Start from a starter app", "booking, portal or subscription"], ["Launch", "first customers"]], "How Pro fits together."),
        table(["Part", "What it gives you"], [
          ["<b>Client work playbook</b>", "A step-by-step system to land, deliver and keep client projects"],
          ["<b>Your own app playbook</b>", "Turn an idea into a subscription product: pricing, launch, first users"],
          ["<b>Digital products playbook</b>", "Package templates and starter kits you build once and sell as downloads"],
          ["<b>Business kit</b>", "Proposal, contract and invoice templates, pricing worksheet, outreach scripts, launch checklist"],
          ["<b>Starter apps</b>", "Booking + payments site, client portal with logins, subscription app (rolling out by Jan 9)"],
          ["<b>Your Pro lesson</b>", "A lesson built around your own business idea"],
        ]),
        h("Your Pro lesson"),
        p("Reply to your welcome email, or email hello@aibuilderacademy.app, with three lines: what you want to build, who it's for, and how you want to charge. We'll write a lesson around it and add it here."),
        note("We teach skills and provide templates. Results depend on your effort and your market; we don't guarantee earnings."),
        exercise("get set up", ["Finish Module 11 (or skim it now if you're early in the course).", "Pick one playbook below.", "Email your business idea for your Pro lesson."], "15 minutes"),
        takeaways(["Pro turns your building skills into a business system.", "Start with one playbook.", "Send your idea to get your Pro lesson."]),
      ), { q: "What's the best first step in Pro?", o: ["Work through all three playbooks at once", "Pick the one playbook that matches your plan", "Wait until the starter apps are all released", "Run paid ads for your idea right away"], a: 1, w: "One playbook, followed all the way, beats three half-started ones." }),
    ],
  },
  "pro-clients": {
    t: "Playbook: client work",
    s: "A repeatable system to land, deliver and keep client projects.",
    pg: [
      pg("Your client pipeline", join(
        lead("Client work is a pipeline: prospects go in, conversations happen, proposals go out, projects close, and happy clients send referrals. This playbook makes each stage a routine you can run every week."),
        goals(["Set up a pipeline sheet with six stages", "Run a weekly outreach routine", "Know what to say on a first call"]),
        table(["Stage", "Move it forward by", "Kit item"], [
          ["Prospect", "Personal message with your example link", "Outreach scripts"],
          ["Conversation", "10-minute call: their problem, how they handle it today", "Call guide (below)"],
          ["Proposal", "One-page proposal within 24 hours", "Proposal template"],
          ["Deposit", "Stripe Payment Link in the proposal", "Pricing worksheet"],
          ["Delivery", "Kickoff, preview, one round of changes, launch", "Launch checklist"],
          ["Care + referral", "Monthly care plan and a referral ask", "Invoice template"],
        ]),
        h("Weekly routine"),
        steps(["Monday: add 10 new prospects to your sheet.", "Tuesday to Thursday: send 5 personal messages a day, follow up on last week's.", "Friday: send proposals, update your sheet, review one number."]),
        h("First call guide"),
        ul(["What does your business do, and who are your customers?", "How do people book or buy from you today?", "What's the most annoying part of that?", "If it worked perfectly online, what would change for you?", "Close: \"I can send a one-page proposal by tomorrow. Would that help?\""]),
        mistakes([["Pitching features on the call", "Asking about their problem and listening"], ["Custom quotes for every request", "Fitting them into one of your three packages"], ["Starting before the deposit", "Starting the day the deposit lands"]]),
        exercise("build your pipeline", ["Copy the six stages into a sheet.", "Add 20 prospects.", "Block your weekly routine on your calendar."], "45 minutes"),
        checklist(["Pipeline sheet with six stages", "20 prospects added", "Weekly routine on your calendar"]),
        takeaways(["Client work is a pipeline you run weekly.", "Listen first on calls, then propose a package.", "Every finished project should lead to a care plan or referral."]),
      ), { q: "On a first call with a business owner, you should mostly:", o: ["Explain every feature you can build", "Ask about their problem and how they handle it now", "Quote your hourly rate early on", "Show them the code you've written"], a: 1, w: "Understanding the problem lets you propose the right package, and it's what makes them trust you." }),
    ],
  },
  "pro-product": {
    t: "Playbook: your own app",
    s: "Turn your idea into a subscription product people can sign up for and pay for.",
    pg: [
      pg("From idea to paying users", join(
        lead("Your own product is the slow-build model: fewer customers at first, but every new user joins the same product. This playbook builds on Module 10 and adds the business decisions: pricing tiers, subscriptions, onboarding and keeping users."),
        goals(["Choose a pricing model and tiers", "Set up Stripe subscriptions for your tiers", "Plan onboarding and a weekly growth routine"]),
        table(["Pricing model", "Good for", "Watch out for"], [
          ["Monthly subscription", "Tools people use every week", "Users cancel if they forget to use it"],
          ["Annual plan with a discount", "Committed users, steadier cash", "Fewer people try it at first"],
          ["Free plan + paid plan", "Products that spread by sharing", "Too generous a free plan means nobody upgrades"],
          ["One-time price", "Small tools and templates", "No recurring income from it"],
        ]),
        h("Tiers that make sense"),
        p("Most small products need two or three tiers. Make the middle one the obvious choice, and limit tiers by something users understand, like number of clients, projects or bookings."),
        doc("Example tiers", "<table><thead><tr><th>Tier</th><th>Includes</th></tr></thead><tbody><tr><td>Solo</td><td>1 calendar, 50 bookings a month</td></tr><tr><td>Business (most popular)</td><td>3 calendars, unlimited bookings, deposits</td></tr><tr><td>Team</td><td>10 calendars, staff accounts, reports</td></tr></tbody></table><p class=\"docnote\">Set your own prices after looking at what similar tools charge.</p>"),
        h("Subscriptions in Stripe"),
        steps(["Create one product per tier with a monthly price (and an annual one if you offer it).", "Use Stripe Checkout in subscription mode, the same flow as Module 7.", "Handle the subscription webhooks: created, updated, deleted. Save the tier on the user.", "Turn on the Stripe customer portal so users can change plans or cancel themselves."]),
        warn("Always decide access from your database (set by verified webhooks), never from what the browser says. Module 7's security rules apply to subscriptions too."),
        h("Weekly growth routine"),
        ul(["Talk to one user.", "Fix the biggest point where new users get stuck.", "Post once where your users spend time.", "Check three numbers: sign-ups, paying users, cancellations."]),
        exercise("price your product", ["Pick a pricing model.", "Write two or three tiers.", "Create them in Stripe test mode.", "Write your onboarding: the first 3 things a new user should do."], "1–2 hours"),
        takeaways(["Pick a model that matches how often people use your product.", "Two or three clear tiers, with an obvious middle choice.", "Access comes from verified webhooks, not the browser."]),
      ), { q: "Where should your app decide which tier a user has paid for?", o: ["From a value the browser sends", "From your database, updated by verified Stripe webhooks", "From the success page URL after checkout", "From the user's email address"], a: 1, w: "Only verified webhooks can be trusted. Anything from the browser can be changed by the user." }),
    ],
  },
  "pro-digital": {
    t: "Playbook: digital products",
    s: "Package what you've built into templates and starter kits you can sell as downloads.",
    pg: [
      pg("Build once, sell as a download", join(
        lead("Every project you build teaches you something others want: a booking site template, a Notion-style tracker, a prompt pack, a starter kit. Packaged well, one listing can sell many times."),
        goals(["Pick a digital product from what you've already built", "Package it so a buyer can use it in minutes", "Sell it with a Stripe Payment Link or your own site"]),
        table(["Product", "Built from", "Buyer"], [
          ["Booking site template", "Module 5 + 7 projects", "Freelancers and small businesses"],
          ["Landing page kit", "Module 0 and 4 pages", "Creators launching something"],
          ["Prompt and rules-file pack", "Your CLAUDE.md files and prompts", "Other AI builders"],
          ["Starter app with logins and payments", "Your capstone, cleaned up", "Developers who want a head start"],
        ]),
        h("Package it"),
        ul(["A README with setup in five steps or fewer.", "A short video or screenshots of the finished result.", "Clear license: what buyers can and can't do with it.", "Remove all your keys, personal data and test accounts before you zip it."]),
        warn("Never include API keys, passwords or real customer data in anything you sell. Search the files for 'sk_', 'key' and your email before you publish."),
        h("Sell it"),
        steps(["Create a product in Stripe and a Payment Link.", "Deliver the file after payment (Stripe's after-payment redirect to a download page, or a marketplace that handles delivery).", "Write a listing: who it's for, what they get, a picture of the result.", "Share it where your buyers already are."]),
        exercise("ship one digital product", ["Pick one project to package.", "Clean it, write the README and take screenshots.", "Create a Payment Link in test mode and buy it yourself to test delivery."], "2–3 hours"),
        takeaways(["Package what you've already built.", "Make setup fast and remove every secret.", "Test the full buy-and-download flow yourself."]),
      ), { q: "Before selling a template you built, you must:", o: ["Remove all keys, passwords and personal data", "Add more features than competitors have", "Get at least 100 followers first", "Copy a competitor's listing text"], a: 0, w: "Secrets in a sold file can be used by anyone who buys it. Remove them every time." }),
    ],
  },
  "pro-kit": {
    t: "Business kit",
    s: "Proposal, contract and invoice templates, pricing worksheet, outreach scripts and launch checklist.",
    pg: [
      pg("Your templates", join(
        lead("Copy these into your own documents and fill in the brackets. They're starting points: adjust them to your business and the rules where you live."),
        h("Outreach scripts"),
        doc("1. Local business", "<p>Hi [name], I build booking sites for [type of business] in [city]. I made an example for a business like yours: [link]. Would a 10-minute call this week be useful? If not, no worries.</p>"),
        doc("2. Someone you know", "<p>Hey [name], I've been building websites and apps with AI and I'm taking on a couple of local projects. Do you know a business owner who still takes bookings by text or phone? I'd really appreciate an intro.</p>"),
        doc("3. Follow-up (once)", "<p>Hi [name], just bumping this in case it got buried. Happy to send the example over again. Either way, thanks!</p>"),
        h("Proposal"),
        doc("PROPOSAL", "<h4>Goal</h4><p>[The result in one sentence]</p><h4>Included</h4><ul><li>[Item]</li><li>[Item]</li></ul><h4>Not included</h4><p>[Items]</p><h4>Timeline</h4><p>[X] days after the deposit</p><h4>Price</h4><p>[Price]. 50% deposit, 50% at launch.</p><h4>Next step</h4><p>[Stripe Payment Link]</p>"),
        h("Project agreement"),
        doc("AGREEMENT (not legal advice)", "<p>This agreement is between [you] and [client] for [project].</p><ol><li><b>Scope:</b> as listed in the proposal dated [date]. Changes outside it are quoted separately.</li><li><b>Payment:</b> [price], 50% before work starts, 50% at launch. Work pauses if a payment is late.</li><li><b>Timeline:</b> launch within [X] days of the deposit, if the client provides content and feedback on time.</li><li><b>Ownership:</b> the client owns the finished site and their accounts once paid in full.</li><li><b>Stopping early:</b> either side can stop with written notice; the deposit covers work done.</li><li><b>Support:</b> [X] days of fixes after launch; ongoing changes through a care plan.</li></ol><p class=\"docnote\">This template is general information, not legal advice. Have a professional review it before you use it.</p>"),
        h("Invoice"),
        doc("INVOICE", "<p>Invoice #[number] · Date [date] · Due [date]</p><p>From: [business name, business email]<br>To: [client]</p><table><thead><tr><th>Item</th><th>Amount</th></tr></thead><tbody><tr><td>[Project], final 50%</td><td>[amount]</td></tr></tbody></table><p>Pay online: [Stripe Payment Link]</p>"),
        h("Pricing worksheet"),
        table(["Line", "Your number"], [["Hours to build (include changes and support)", "[ ]"], ["Hourly value you want for your time", "[ ]"], ["Running costs you cover (domain, hosting, APIs)", "[ ]"], ["What others charge for this result locally", "[ ]"], ["Your project price", "[ ]"]]),
        tip("If your price is far below what others charge for the same result, raise it. If it's far above, cut the scope rather than the price."),
        h("Launch checklist"),
        ul(["Real booking or purchase tested end to end with a small amount, then refunded", "Domain connected, HTTPS working", "Webhooks verified in live mode", "Error emails or logs turned on", "Client guide sent", "Care plan offered, referral asked"]),
        takeaways(["Use the templates as starting points.", "Get the agreement reviewed once by a professional.", "Run the launch checklist on every project."]),
      ), { q: "What should happen before you use the agreement template with clients?", o: ["Nothing, it's ready as is", "Have a professional review it for where you live", "Remove the payment terms", "Ask the client to write their own"], a: 1, w: "Laws differ by place. A one-time review makes sure the template protects you where you work." }),
    ],
  },
  "pro-apps": {
    t: "Starter apps",
    s: "Ready-to-customize apps: booking + payments, client portal, subscription app. Rolling out by Jan 9.",
    pg: [
      pg("Your starter apps", join(
        lead("Each starter app is a working base you customize for a client or your own product, built with the same stack and security rules as the course."),
        table(["Starter app", "What it does", "Status"], [
          ["<b>Booking + payments site</b>", "Services, time slots, customer accounts, Stripe deposits, owner dashboard", "Rolling out by Jan 9"],
          ["<b>Client portal</b>", "Logins for clients, files and updates per client, invoices", "Rolling out by Jan 9"],
          ["<b>Subscription app</b>", "Sign-up, pricing tiers, Stripe subscriptions, customer portal, gated features", "Rolling out by Jan 9"],
        ]),
        p("When each app is ready, its download and setup steps appear on this page and we'll email you. Each one comes with a README, a SPEC.md and a CLAUDE.md so you can customize it with AI the way the course taught you."),
        note("Until then, the Module 5 and Module 7 project files on the Resources page are the closest starting points for a booking site with payments."),
        takeaways(["Three starter apps, rolling out by Jan 9.", "Each comes with a spec and rules file for customizing with AI."]),
      ), { q: "Which starter app fits a monthly software product?", o: ["The booking + payments site", "The client portal", "The subscription app", "None of them"], a: 2, w: "The subscription app includes pricing tiers and Stripe subscriptions out of the box." }),
    ],
  },
};

for (const l of Object.values(PRO_LESSONS)) l.pro = true;

export default PRO_LESSONS;
