import type { Module } from "../types";
import { flow, teen, img, doc, checklist, code, example, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

const m10: Module = {
  t: "Capstone: launch and sell",
  s: "Turn your idea into a launched product with real users.",
  ch: [
    {
      t: "Pick a winner",
      pg: [
        {
          t: "Ideas people pay for",
          b: join(
            lead("You can now build almost anything. The question becomes: what's worth building? The ideas that earn money fastest share a few traits, and you can test for them before writing a line of code."),
            goals(["Score an idea on the traits that predict people will pay", "Run five problem interviews before you build", "Decide whether to build, rework or drop an idea"]),
            
            flow([["Idea"], ["Score it", "aim for 16 out of 20"], ["Talk to five people", "about their problem"], ["Smallest version", "one core feature"], ["First 10 users", "direct outreach"]], "The capstone path, from idea to paying users."),h("Score your idea"),
            table(
              ["Trait", "Question", "1 (weak) → 5 (strong)"],
              [
                ["<b>Pain</b>", "How much does this problem hurt or cost them?", "Mild annoyance → costs real money or hours"],
                ["<b>Frequency</b>", "How often does it happen?", "Once a year → daily"],
                ["<b>Reach</b>", "Can you name 50 people who have it?", "Can't name any → can list them now"],
                ["<b>Spend</b>", "Do they pay for a worse solution today?", "Nothing exists → they pay for something clunky"],
              ],
            ),
            p("Add the four scores. <b>Under 12 out of 20:</b> rework the idea or pick another. <b>16 or more:</b> strong candidate."),
            doc("Idea scorecard", `<table><thead><tr><th>Trait</th><th>Booking app for dog walkers</th><th>Recipe-sharing app</th><th>Invoice tool for house cleaners</th></tr></thead><tbody><tr><td>Pain</td><td>4</td><td>2</td><td>4</td></tr><tr><td>Frequency</td><td>5</td><td>3</td><td>4</td></tr><tr><td>Reach</td><td>4</td><td>2</td><td>3</td></tr><tr><td>Spend</td><td>4</td><td>1</td><td>3</td></tr><tr><td><b>Total</b></td><td><b>17 / 20</b></td><td><b>8 / 20</b></td><td><b>14 / 20</b></td></tr><tr><td><b>Decision</b></td><td><b>Build:</b> run 5 interviews first</td><td><b>Drop:</b> fun, but nobody pays</td><td><b>Maybe:</b> interview to raise Reach</td></tr></tbody></table>`),
            h("Talk to five people first"),
            steps([
              "Find five people who have the problem: your network, local businesses, online communities.",
              "Ask about the problem, not your solution: \"How do you handle X today? What's annoying about it? What have you tried?\"",
              "Listen for money and time: \"I pay $40 a month for…\" or \"It takes me three hours every week.\"",
              "Only at the end: \"If something did X, would you pay for it?\"",
            ]),
            example("Instead of \"Would you use an app for dog-walk bookings?\" (everyone says yes), ask \"How do customers book walks with you now?\" The answer \"texts at 11pm, and I lose track\" is a real, painful problem."),
            tip("Your network is your unfair advantage. People who know you will take a 15-minute call, and they're often your first customers."),
            mistakes([
              ["Asking friends if they like your idea.", "Ask about their problems and what they pay today."],
              ["Building before talking to anyone.", "Five conversations can save five weeks."],
            ]),
            h("Questions that get honest answers"),
            ul(["\"Tell me about the last time this problem happened.\"", "\"What did you do about it? What did that cost you?\"", "\"What have you tried? What was annoying about it?\"", "Avoid \"Would you use an app that…?\" People say yes to be polite."]),
            exercise("validate your capstone idea", ["Score your idea out of 20 using the table in this lesson.", "Message five people who have the problem and ask for a 15-minute call.", "Ask only about their problem and what they do today. Don't pitch.", "Re-score the idea using what you heard. Under 12: rework it before building."], "1–2 days"),
            checklist(["Your idea has a score out of 20", "You've talked to five people who have the problem", "You know what they use today and what it costs them"]),
            takeaways([
              "Score pain, frequency, reach and spend; aim for 16+.",
              "Talk to five people about their problem before building.",
              "Listen for money and time already being spent.",
            ]),
          ),
          q: { q: "In a customer interview, which question gets the most honest signal?", o: ["Would you use an app that solves this for you?", "Tell me about the last time this problem happened.", "How much would you pay for my app idea?", "Don't you think this would be really useful?"], a: 1, w: "Past behavior is honest. Questions about a hypothetical app invite polite yeses." },
        },
        {
          t: "The smallest sellable version",
          b: join(
            lead("Version one should do one thing well enough that someone would pay for it. Everything else goes on a \"later\" list. That's how you launch in two weeks instead of never."),
            goals(["Cut your capstone to one core feature", "Pass the one-sentence test", "Plan a two-week build using everything you've learned"]),
            h("Cut to the core"),
            steps([
              "List every feature you imagine.",
              "Circle the <b>one</b> that solves the painful problem your interviews revealed.",
              "Add only what's required for that one thing to work: accounts? payments?",
              "Everything else goes on the \"later\" list.",
            ]),
            table(
              ["Idea", "Smallest sellable version", "Later"],
              [
                ["Dog-walk booking", "Customers book a slot; walker sees the schedule; pay per walk", "Photo updates, reviews, multiple walkers"],
                ["Invoice tool for freelancers", "Create and send a PDF invoice; mark paid", "Reminders, expenses, tax reports"],
                ["Gym class signup", "Members book classes with a capacity limit", "Waitlists, memberships, analytics"],
              ],
            ),
            h("The one-sentence test"),
            p("Can you describe it in one sentence a customer understands? \"<b>Book a dog walk in 30 seconds and pay online.</b>\" If you need a paragraph, cut more."),
            h("Build it with everything you know"),
            ul([
              "Spec with a strict Out of scope (Module 3)",
              "Small tasks, test, commit (Module 4)",
              "Accounts and RLS (Module 5)",
              "Payments by webhook (Module 7)",
              "12-point check and fresh review (Module 9)",
            ]),
            note("Aim to launch in about two weeks. Speed beats polish at this stage; real users will tell you what to polish."),
            mistakes([
              ["Adding \"just one more\" feature before launch.", "Every feature delays the moment you learn whether anyone will pay."],
              ["Building settings, dashboards and admin panels first.", "Customers pay for the core job, not the extras around it."],
              ["Waiting until it feels perfect.", "If you're not a little embarrassed by version one, you launched too late."],
            ]),
            exercise("define version one", ["List every feature you imagine for your capstone.", "Circle the one that solves the painful problem from your interviews.", "Write the one-sentence description a customer would understand.", "Write SPEC.md with a strict Out of scope list, and plan the build in PLAN.md."], "30 min"),
            checklist(["Version one has one core feature", "Your one-sentence description passes the test", "SPEC.md and PLAN.md are ready"]),
            takeaways([
              "One core feature, done well enough to pay for.",
              "Pass the one-sentence test.",
              "Launch in about two weeks; polish after real feedback.",
            ]),
          ),
          q: { q: "Your capstone plan has eight features. What should version one include?", o: ["All eight, so it competes with existing products", "The one that solves the painful problem, plus what it needs", "The four that are quickest to build this week", "The features competitors are missing"], a: 1, w: "One core feature done well ships fast and tells you quickly whether people will pay." },
        },
      ],
    },
    {
      t: "Launch",
      pg: [
        {
          t: "Landing page and pricing",
          b: join(
            lead("Your landing page has one job: help the right person understand what you do and take the next step. Five parts are enough."),
            teen("You can build and launch your product at any age. To take real payments, a parent or guardian needs to own the Stripe account (Module 7), and they should be part of any decision about registering a business or signing agreements."),
            goals(["Build a landing page with the five essential parts", "Set an honest first price", "Avoid claims that break trust or the law"]),
            h("The five parts"),
            flow([["Headline", "the outcome"], ["Who it's for"], ["Three benefits", "in customers' words"], ["Price", "or a waitlist"], ["One button"]], "A landing page, top to bottom. Five parts are enough."),
            steps([
              "<b>Headline:</b> the outcome, not the features. \"Never lose track of a booking again\" beats \"Booking management software\".",
              "<b>Who it's for:</b> \"For independent dog walkers and pet sitters.\"",
              "<b>Three benefits:</b> each one a reason to care, in your customer's words from your interviews.",
              "<b>Price or waitlist:</b> show the price, or collect emails if you're not ready to charge.",
              "<b>One button:</b> one clear action. Don't make people choose.",
            ]),
            code(`Build a landing page for [product] with: an outcome headline, who it's for,
3 benefits using these customer quotes [paste], the price [$X/month with an
early-user discount], and one button that goes to sign-up. Mobile first.`, "Prompt"),
            img("m10-capstone-landing.png", "A capstone landing page with all five parts: outcome headline, who it is for, three benefits in customers' own words, a price, and one button. Same page on desktop and phone."),
            h("Pricing your first version"),
            table(
              ["Principle", "Why"],
              [
                ["Start higher than feels comfortable", "Lowering a price is easy; raising it upsets people"],
                ["Offer an early-user discount", "Rewards first customers and creates urgency"],
                ["Anchor to what they pay today", "\"Less than the $40 tool you use now\""],
                ["Monthly for ongoing use, one-time for one-off value", "Match how customers get value"],
              ],
            ),
            warn("Only make claims you can back up. No fake testimonials, no invented user counts, no income promises. They're illegal in many places and destroy trust."),
            tip("Collect emails even before you can charge. A list of 50 interested people is the best possible launch."),
            h("A headline formula that works"),
            p("<b>[Outcome] for [who], without [pain].</b> For example: <i>\"Book a trusted dog walker in 30 seconds, without the back-and-forth texts.\"</i> Test it with the one-sentence test: a stranger should know what you do and who it's for."),
            exercise("launch your landing page", ["Build the five-part landing page from this lesson for your capstone.", "Write the headline using the formula above, then test it on two people.", "Set your first price and add a clear call to action.", "Check every claim on the page is true and provable."], "60 min"),
            checklist(["A stranger can explain your product in one sentence", "The page has a clear price and call to action", "No invented testimonials, numbers or income promises"]),
            takeaways([
              "Headline (outcome), who, three benefits, price, one button.",
              "Price higher with an early discount.",
              "Only make claims you can prove.",
            ]),
          ),
          q: { q: "Which landing page claim is acceptable?", o: ["Join 10,000 happy users (you have 12)", "A real quote from a real user who agreed to it", "Guaranteed to double your income in 30 days", "Rated #1 by experts (no rating exists)"], a: 1, w: "Only true, provable claims belong on your page. Invented numbers, fake ratings and income promises break trust and can break the law." },
        },
        {
          t: "First 10 users and beyond",
          b: join(
            lead("Your first ten users won't come from ads. They come from you, directly. Here's the playbook, plus the simple routine that keeps a launched product healthy."),
            goals(["Get your first ten users through direct outreach", "Run a simple weekly routine after launch", "Finish the course and earn your certificate"]),
            h("The first-ten playbook"),
            steps([
              "<b>Message your five interviewees</b> personally with the link and an early-user discount. They told you they have the problem.",
              "<b>Post where your users already gather</b> (local groups, forums, communities), following each community's rules. Lead with the problem, not the product.",
              "<b>Ask every happy user for one referral:</b> \"Know one other person who'd find this useful?\"",
              "<b>Do things that don't scale:</b> onboard early users on a call, fix their issues the same day.",
            ]),
            code(`Hi [name], you mentioned [their problem] when we talked.
I built something to fix it: [one sentence]. Here's early access with 40% off
for the first 10 people: [link]. I'd love your honest feedback.`, "Outreach template"),
            doc("Outreach message and community post", `<h4>Direct message to an interviewee</h4><blockquote>Hi Maria, when we talked last month you said you spend Sunday nights rescheduling walks over text. I built something to fix that: clients book and pay on your own page, and reminders go out automatically. Here's early access with 40% off for the first 10 walkers: walkbook.app/early. I'd love your honest feedback, even if it's "not for me".</blockquote><h4>Post in a local dog walkers group (rules allow tools posts on Fridays)</h4><blockquote>Fellow walkers: how do you handle bookings? I was losing 2 to 3 hours a week to rescheduling texts, so I built a simple booking page with card payment and next-day reminders. It's free to try for 14 days and I'm looking for 10 walkers to tell me what's missing. Happy to set it up with you on a call. Not trying to spam, so I'll only post this once.</blockquote>`),
            h("After launch: the weekly routine"),
            flow([["Talk to one user"], ["Fix what they report"], ["Check errors and costs"], ["Ship a small improvement"]], "Every week after launch.", "Repeat every week"),
            table(
              ["When", "Do"],
              [
                ["Every week", "Talk to one user · fix what they report · check errors and costs"],
                ["Every month", "Update packages · re-run the 12-point check · review pricing"],
                ["Every feature", "Spec → small tasks → test → commit → deploy"],
              ],
            ),
            h("Finish the course"),
            ul([
              "Launch your capstone with a live link and real sign-ups.",
              "Submit it to the project gallery.",
              "Take the final unit test to earn your certificate.",
            ]),
            example("Ads work best <i>after</i> you know which message converts. Use your first ten users to learn what makes people sign up, then put money behind that message."),
            note("You started this course without writing code. You now know how to plan, build, secure, launch and sell software. Keep using the method: it works on every idea you'll have."),
            exercise("start your first-ten list", ["Write the names of 20 people or communities who have the problem.", "Send 5 personal messages this week offering early access.", "Set up a weekly 30-minute review: numbers, one user conversation, one improvement.", "Pass the final unit test and download your certificate."], "Ongoing"),
            checklist(["You've contacted at least five potential users", "Your weekly routine is on the calendar", "Your certificate is issued"]),
            takeaways([
              "First users come from direct outreach and communities.",
              "Talk to a user every week; ship small improvements.",
              "Launch your capstone, then earn your certificate.",
            ]),
          ),
          q: { q: "You've launched and have 3 users. What should you do this week?", o: ["Spend $500 on ads to grow quickly", "Talk to those users and send more direct invites", "Add five new features so the product looks bigger", "Wait for word of mouth to bring more people"], a: 1, w: "Early on, conversations and direct outreach teach you what to fix and bring the next users. Ads work best once you know which message converts." },
        },
      ],
    },
  ],
  x: [
    { q: "Which idea traits predict people will pay?", o: ["A painful, frequent problem for a specific group that already spends on it", "A clever idea that nobody has built yet and that everyone could use", "A product with more features than any competitor at a lower price", "An idea that you personally find exciting and want to work on"], a: 0 },
    { q: "An idea scoring under 12 of 20 should be:", o: ["Reworked before building", "Built quickly to test it", "Launched with paid ads", "Shared with investors first"], a: 0 },
    { q: "In customer interviews, you should mainly ask about:", o: ["Their problem and what they do today", "Whether they like your idea", "Which features they'd want most", "What price they would pay"], a: 0 },
    { q: "Target time to launch the capstone:", o: ["About two weeks", "About six months", "About one year", "About one day"], a: 0 },
    { q: "What should version one of your product do?", o: ["Everything competitors do, a little better", "One thing well enough that someone would pay", "Enough features to look like a big company", "Whatever is quickest to build this weekend"], a: 1 },
    { q: "A landing page headline should name:", o: ["Every feature", "The outcome for the customer", "The tools you built it with", "Your company's founding story"], a: 1 },
    { q: "Early pricing should:", o: ["Start higher with an early-user discount", "Start free until you have many users", "Match the cheapest competitor you find", "Change often based on each customer"], a: 0 },
    { q: "Which claim is OK on your landing page?", o: ["Real quotes from real users who agreed", "Sample quotes written to show the style", "Estimated user numbers based on signups", "Typical results most users can expect"], a: 0 },
    { q: "Where do your first ten users usually come from?", o: ["Paid ads on social media", "Direct outreach and communities", "App store search results", "A launch on Product Hunt"], a: 1 },
    { q: "When do ads work best?", o: ["After you know which message converts", "On launch day, before any feedback", "As soon as the landing page is live", "Before you've talked to any users"], a: 0 },
  ],
};

export default m10;
