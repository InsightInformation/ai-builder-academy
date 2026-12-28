import type { Module } from "../types";
import { checklist, doc, example, exercise, flow, goals, h, join, lead, mistakes, note, p, steps, table, takeaways, tip, ul, warn } from "../h";

// Module 11: the business side. How to turn the skills from Modules 0–10 into a business:
// client work, your own product, or digital products. Skills and methods only: never an income promise.
const m11: Module = {
  t: "Build your business",
  s: "Turn what you can build into a business: clients, offers, pricing, payments and repeat work.",
  ch: [
    {
      t: "Your business model",
      pg: [
        {
          t: "Three ways to build a business with your skills",
          b: join(
            lead("You can now plan, build, put online and take payments for real software. That's a skill businesses pay for, and it's also the skill you need to run a product of your own. This module shows you how to turn it into a business, step by step. How it goes for you depends on your effort, your market and the work you put in."),
            goals(["Compare the three business models open to you", "Pick the one that fits your time, money and goals", "Write a one-page business plan you'll use for the rest of the module"]),
            flow([["Skill", "plan, build, launch, take payments"], ["Pick a model", "clients, product or digital goods"], ["First offer", "one clear thing you sell"], ["First customer", "outreach, not ads"], ["Repeat work", "care plans, referrals, upgrades"]], "From skill to business."),
            h("The three models"),
            table(
              ["Model", "What you sell", "Speed to first payment", "Grows by"],
              [
                ["<b>Client work</b>", "Websites, booking pages, payment setups and small apps built for local businesses and creators", "Fastest: one client can pay this month", "More clients, referrals and monthly care plans"],
                ["<b>Your own product</b>", "An app people subscribe to, like the capstone you planned in Module 10", "Slower: you need users first", "More users on the same product"],
                ["<b>Digital products</b>", "Templates, starter kits or small tools sold as a one-time download", "Medium: one listing can sell many times", "More listings and an audience"],
              ],
            ),
            h("How to choose"),
            ul([
              "<b>Need cash flow soon?</b> Start with client work. It pays while you learn what people need.",
              "<b>Have a problem you know well?</b> Build a product for it, using the Module 10 scoring.",
              "<b>Already built things you could reuse?</b> Package them as digital products.",
            ]),
            p("Many people combine them: client work pays the bills while a product grows on the side. Pick one to start. Two half-started businesses lose to one finished one."),
            doc("BUSINESS.md (one page)", "<h4>Model</h4><p>Client work: websites with booking and deposits for local service businesses.</p><h4>Who I help</h4><p>Dog walkers, groomers and cleaners in my city who still take bookings by text.</p><h4>What I sell</h4><p>A booking site that takes a deposit, live in 7 days.</p><h4>Why me</h4><p>I build fast with AI and handle setup, payments and launch for them.</p><h4>First 30 days</h4><ul><li>Build one example site for my offer</li><li>Contact 20 businesses</li><li>Land one paying project</li></ul>"),
            exercise("write your business plan", ["Pick your model from the table.", "Name one specific type of customer, not \"everyone\".", "Write the one thing you'll sell, in one sentence.", "Save it as BUSINESS.md next to your projects."], "20 minutes"),
            checklist(["BUSINESS.md names one model, one customer type and one offer", "Your offer is one sentence a customer would understand"]),
            takeaways(["Your skills can power client work, your own product or digital products.", "Client work usually pays first; products grow over time.", "Start with one model and one clear offer."]),
          ),
          q: { q: "You need your first income soon and have no audience yet. Which model usually pays first?", o: ["A subscription app that needs many users", "Client work for local businesses", "A course about your journey", "Paid ads for a product idea"], a: 1, w: "One client can pay for one project this month. Products and digital goods need users or an audience before they sell." },
        },
        {
          t: "Package an offer people understand",
          b: join(
            lead("People don't buy \"I can build anything.\" They buy a clear result, by a clear date, for a clear price. Turning your skills into a named package is what makes them easy to buy."),
            goals(["Turn your skills into 3 named packages", "Write each package as a result, not a list of tech", "Build one example project you can show"]),
            h("Packages that small businesses understand"),
            table(
              ["Package", "What it includes", "Built with (from this course)"],
              [
                ["<b>Launch site</b>", "A one-page site with contact form, live on their domain", "Modules 0 and 4"],
                ["<b>Booking + deposits</b>", "Online booking, customer accounts and a Stripe deposit at booking", "Modules 5 and 7"],
                ["<b>Smart helper</b>", "An AI feature, like auto-written updates or a FAQ assistant", "Module 8"],
              ],
            ),
            h("Write it as a result"),
            mistakes([
              ["\"Next.js site with Supabase and Stripe\"", "\"Clients book and pay a deposit online, so you stop chasing no-shows\""],
              ["\"Custom web development\"", "\"Your booking site, live in 7 days\""],
              ["\"I can build whatever you need\"", "\"Three packages, one clear price each\""],
            ]),
            h("Show, don't tell"),
            p("Build one example of your main package for a made-up business, like the dog-walking site from the course. A live link you can open on a call does more than any description. Use a fictional name so nobody mistakes it for a real client."),
            tip("Give each package a fixed scope: what's included and what isn't. Fixed packages are easier to sell, easier to price and stop projects from growing forever."),
            exercise("package your offer", ["Write 3 packages in the table format above.", "Rewrite each name and description as a customer result.", "Build or polish one example project for your main package and put it online.", "Add a short \"What's included / Not included\" list to each package."], "1–2 hours"),
            checklist(["3 packages, each with a result-focused description", "One live example link you can share", "Each package lists what's included and what isn't"]),
            takeaways(["Sell named packages with a clear result and scope.", "Describe outcomes for the customer, not the tools.", "A live example link is your best sales tool."]),
          ),
          q: { q: "Which package description will make the most sense to a busy salon owner?", o: ["A responsive Next.js site with a Postgres database", "Clients book and pay a deposit online, live in 7 days", "Full-stack custom development at an hourly rate", "Whatever you need, built with the latest AI tools"], a: 1, w: "It names the result the owner cares about and a clear timeline. Tech words and open-ended offers make buying harder." },
        },
      ],
    },
    {
      t: "Win and serve clients",
      pg: [
        {
          t: "Find your first clients",
          b: join(
            lead("Your first clients come from people you can reach directly: local businesses, people you know and communities where your customers already are. Ads come later, once you know which message works."),
            goals(["Build a list of 20 real prospects", "Send outreach that's helpful, short and honest", "Follow up without being pushy"]),
            h("Where to find prospects"),
            ul([
              "Map search for your customer type in your area: look for no website, a broken site or \"book by text\".",
              "People you already know who run a business, or know someone who does.",
              "Local groups and community boards where business owners ask for help.",
            ]),
            h("A message that gets replies"),
            doc("Outreach message", "<p>Hi [name], I'm [your name], I build booking sites for [type of business] in [city]. I noticed clients book with you by text. I made an example of a booking page with deposits for a business like yours: [link]. Would a 10-minute call this week be useful? If not, no worries at all.</p>"),
            steps([
              "Personalize the first line: mention something real about their business.",
              "Show the live example link. It does the selling.",
              "Ask for one small step: a 10-minute call.",
              "Follow up once after 3–4 days, then stop.",
            ]),
            warn("Only contact businesses through public business channels, follow each platform's rules, and never buy email lists. If someone says no or asks you to stop, stop."),
            h("Track it"),
            p("Keep a simple sheet: business, contact, date sent, follow-up date, reply, next step. Twenty well-chosen messages beat two hundred copied ones."),
            exercise("start your prospect list", ["List 20 businesses that match your customer type.", "Write one personal first line for each.", "Send 5 messages today with your example link.", "Set follow-up dates in your sheet."], "1 hour"),
            checklist(["20 prospects in a sheet with contact info", "5 personalized messages sent", "Follow-up dates set"]),
            takeaways(["First clients come from direct, personal outreach.", "A live example link does most of the selling.", "Follow up once, politely, then move on."]),
          ),
          q: { q: "A business owner didn't reply to your first message. What should you do?", o: ["Send a message every day until they reply", "Follow up once after a few days, then move on", "Post about them publicly to get attention", "Lower your price and message again right away"], a: 1, w: "One polite follow-up is helpful. More than that feels pushy and hurts your reputation." },
        },
        {
          t: "Price, propose and take a deposit",
          b: join(
            lead("Price by project, not by the hour, write a one-page proposal, and take a deposit before you start. That protects your time and makes you look professional."),
            goals(["Set a project price for each package", "Write a one-page proposal", "Take a deposit with a Stripe payment link"]),
            h("How to set a price"),
            p("There's no single right number. Research what local agencies and freelancers charge for similar work, then price your packages so the work is worth your time. Start a little higher than feels comfortable and offer an early-client discount, the same idea as Module 10."),
            table(
              ["Price factor", "Ask yourself"],
              [
                ["Value to them", "What does fewer no-shows or more bookings mean for their business?"],
                ["Your time", "How many hours will it take, including changes and support?"],
                ["Market", "What do others charge for the same result in your area?"],
                ["Running costs", "Who pays for the domain, hosting and any paid APIs?"],
              ],
            ),
            h("The one-page proposal"),
            doc("PROPOSAL", "<h4>Goal</h4><p>Clients book and pay a 20% deposit online.</p><h4>What's included</h4><ul><li>Booking page with your services and times</li><li>Customer accounts</li><li>Stripe deposits to your account</li><li>Live on your domain</li></ul><h4>Not included</h4><p>Logo design, content writing, extra pages.</p><h4>Timeline</h4><p>Live 7 days after the deposit.</p><h4>Price</h4><p>[Your price]. 50% deposit to start, 50% at launch.</p><h4>Next step</h4><p>Pay the deposit with this link to book your start date: [Stripe payment link]</p>"),
            h("Take the deposit"),
            steps([
              "In your Stripe dashboard, create a product for the package deposit.",
              "Create a <b>Payment Link</b> for it. No code needed: it's a hosted checkout page.",
              "Paste the link into your proposal's Next step.",
              "Start the work only after the deposit arrives.",
            ]),
            note("You learned how Stripe works in Module 7. A Payment Link is the no-code version: perfect for client deposits and invoices."),
            exercise("send-ready proposal", ["Set a price for each package using the four factors.", "Fill in the one-page proposal for your main package.", "Create a Stripe Payment Link for the deposit (test mode first).", "Ask a friend to read the proposal and tell you anything unclear."], "1 hour"),
            checklist(["Each package has a project price", "Your proposal fits on one page and lists what's not included", "A working deposit link is in the proposal"]),
            takeaways(["Price by project, based on value, time, market and costs.", "A one-page proposal makes scope and price clear.", "Take a deposit before starting any work."]),
          ),
          q: { q: "Why take a deposit before starting a client project?", o: ["It's required by Stripe for all payments", "It confirms the client is committed and protects your time", "It lets you skip writing a proposal", "It means the client can't ask for changes"], a: 1, w: "A deposit shows commitment and means you're not working for free if the project stops." },
        },
        {
          t: "Deliver, keep clients and earn repeat work",
          b: join(
            lead("A happy client is the best marketing you'll have. Deliver on time, hand over cleanly, and offer ongoing care so the relationship continues after launch."),
            goals(["Run a project from deposit to launch without surprises", "Hand over a site the client can actually use", "Offer a monthly care plan and ask for referrals"]),
            h("Delivery checklist"),
            ul([
              "Kickoff: confirm services, prices, times and who gets booking emails.",
              "Build with your spec (Module 3) and test it like a customer would (Module 6).",
              "Show a preview link and collect one round of changes.",
              "Launch on their domain and test a real booking with a small deposit, then refund it.",
            ]),
            h("Handover"),
            p("Give the client a one-page guide: how to log in, change services and prices, see bookings and where payments go. Make sure the Stripe account and domain are in <b>their</b> name, so they own their business tools."),
            h("Monthly care plan"),
            table(
              ["Care plan includes", "Why clients pay for it"],
              [
                ["Hosting and updates checked monthly", "They don't want to think about it"],
                ["Small text and price changes", "Faster than learning to do it"],
                ["A monthly check that bookings and payments work", "Peace of mind"],
              ],
            ),
            p("Set it up as a Stripe subscription so it renews on its own. Recurring care plans turn one-off projects into ongoing work."),
            h("Ask for referrals"),
            doc("Referral ask", "<p>Glad the new booking page is working well! If you know another business owner who'd like the same, I'd really appreciate an introduction.</p>"),
            exercise("build your delivery kit", ["Write a kickoff checklist for your main package.", "Write a one-page client guide template.", "Create a care-plan product and subscription price in Stripe test mode.", "Save your referral message."], "1 hour"),
            checklist(["Kickoff and launch checklists are written", "A client guide template is ready", "A care plan exists as a Stripe subscription in test mode"]),
            takeaways(["Deliver on time with a clear handover.", "Accounts and domains belong to the client.", "Care plans and referrals bring repeat work."]),
          ),
          q: { q: "Whose name should the client's Stripe account and domain be in?", o: ["Yours, so you can manage everything", "The client's, so they own their business tools", "Nobody's until the care plan ends", "A shared account for all your clients"], a: 1, w: "The client owns their business. You can be added as a helper, but accounts and domains should be in their name." },
        },
      ],
    },
    {
      t: "Run it like a business",
      pg: [
        {
          t: "The business basics",
          b: join(
            lead("A few simple habits keep your business organized and protected: clear agreements, tidy records and knowing which rules apply to you. This lesson is general information, not legal or tax advice; check the rules where you live."),
            goals(["Use a simple written agreement for every project", "Keep income and costs organized from day one", "Know which questions to ask a professional"]),
            h("Agreements"),
            p("Every project needs something in writing: the proposal plus a short agreement covering scope, price, payment schedule, timeline, who owns the finished work and what happens if the project stops. Have a professional review your template once before you use it widely."),
            h("Records"),
            ul([
              "Use a separate account or card for business income and costs.",
              "Save every invoice, receipt and Stripe payout in one folder or sheet.",
              "Track monthly: income, costs, profit and hours spent.",
            ]),
            h("Questions to ask a professional"),
            ul([
              "Do I need to register a business name or company where I live?",
              "Which taxes apply to my income, and should I set money aside each month?",
              "Do I need to collect sales tax on what I sell?",
              "Is my agreement template enough to protect me?",
            ]),
            warn("Under 18? Some of this needs a parent or guardian: contracts, payment accounts and tax registration usually require an adult. Ask them to help set things up."),
            h("Your weekly business hour"),
            steps([
              "Check messages and follow-ups from your prospect sheet.",
              "Update your records: payments in, costs out.",
              "Review one number that matters: replies, calls, projects or users.",
              "Pick one improvement for next week.",
            ]),
            example("You've now got everything to run your business: a model, packages, outreach, proposals, deposits, delivery, care plans and records. The next step is the most important one: send your first messages and keep showing up each week."),
            exercise("set up your basics", ["Write a one-page project agreement template.", "Open a simple income and costs sheet.", "Write your questions for a tax or legal professional.", "Book your weekly business hour on your calendar."], "1 hour"),
            checklist(["An agreement template is saved", "Your records sheet has columns for income, costs and hours", "Your weekly business hour is on the calendar"]),
            takeaways(["Put every project in writing.", "Keep business money and records separate from day one.", "Ask a professional about registration, taxes and agreements."]),
          ),
          q: { q: "What should a project agreement cover?", o: ["Only the final price", "Scope, price, payment schedule, timeline and ownership", "Just a handshake and a start date", "The tools and code you'll use"], a: 1, w: "Writing down scope, price, payments, timeline and ownership prevents most disagreements before they start." },
        },
      ],
    },
  ],
  x: [
    { q: "Which business model usually brings the fastest first payment?", o: ["A subscription app", "Client work", "A big ad campaign", "A digital product with no audience"], a: 1 },
    { q: "A good package description focuses on:", o: ["The tech stack", "The customer's result and timeline", "Your hourly rate", "Every feature you could add"], a: 1 },
    { q: "Your best sales tool for a new client is usually:", o: ["A long list of skills", "A live example link", "A discount code", "A logo"], a: 1 },
    { q: "Where do first clients usually come from?", o: ["Paid ads", "Direct, personal outreach", "App store listings", "Buying email lists"], a: 1 },
    { q: "How many times should you follow up after no reply?", o: ["Every day", "Once, then move on", "Never", "Until they answer"], a: 1 },
    { q: "Client projects are best priced by:", o: ["The hour", "The project, based on value, time, market and costs", "Whatever the client offers", "The cheapest competitor"], a: 1 },
    { q: "When should you start building a client project?", o: ["After the deposit arrives", "Before sending a proposal", "As soon as they reply", "After launch"], a: 0 },
    { q: "A Stripe Payment Link is:", o: ["A hosted checkout page made without code", "A bank account number", "A webhook endpoint", "A type of invoice PDF"], a: 0 },
    { q: "Which brings repeat work after launch?", o: ["A monthly care plan and referrals", "Keeping the client's accounts in your name", "Raising prices without notice", "Ending contact after launch"], a: 0 },
    { q: "Questions about taxes and business registration should go to:", o: ["A qualified professional where you live", "The AI tutor only", "Your clients", "Nobody, they don't apply"], a: 0 },
  ],
};

export default m11;
