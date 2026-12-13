import type { Module } from "../types";
import { code, example, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, ul, warn } from "../h";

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
            h("Score your idea"),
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
            shot("A filled-in idea scorecard comparing three ideas"),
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
            takeaways([
              "Score pain, frequency, reach and spend; aim for 16+.",
              "Talk to five people about their problem before building.",
              "Listen for money and time already being spent.",
            ]),
          ),
          q: { q: "What should you do before writing your capstone spec?", o: ["Run a few ads to see how many people click", "Talk to five people who have the problem", "List every feature your competitors offer", "Design the logo and pick your brand colors"], a: 1, w: "Real conversations tell you whether the problem is worth solving." },
        },
        {
          t: "The smallest sellable version",
          b: join(
            lead("Version one should do one thing well enough that someone would pay for it. Everything else goes on a \"later\" list. That's how you launch in two weeks instead of never."),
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
            takeaways([
              "One core feature, done well enough to pay for.",
              "Pass the one-sentence test.",
              "Launch in about two weeks; polish after real feedback.",
            ]),
          ),
          q: { q: "What should version one of your product do?", o: ["Everything competitors do, a little better", "One thing well enough that someone would pay", "Enough features to look like a big company", "Whatever is quickest to build this weekend"], a: 1, w: "A narrow version ships faster and tells you quickly whether people will pay." },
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
            h("The five parts"),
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
            shot("A finished capstone landing page on desktop and phone"),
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
            takeaways([
              "Headline (outcome), who, three benefits, price, one button.",
              "Price higher with an early discount.",
              "Only make claims you can prove.",
            ]),
          ),
          q: { q: "A landing page headline should name:", o: ["Every feature", "The outcome for the customer", "The tools you built it with", "Your company's founding story"], a: 1, w: "People buy outcomes. Features support the outcome." },
        },
        {
          t: "First 10 users and beyond",
          b: join(
            lead("Your first ten users won't come from ads. They come from you, directly. Here's the playbook, plus the simple routine that keeps a launched product healthy."),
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
            shot("An outreach message and a community post"),
            h("After launch: the weekly routine"),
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
            takeaways([
              "First users come from direct outreach and communities.",
              "Talk to a user every week; ship small improvements.",
              "Launch your capstone, then earn your certificate.",
            ]),
          ),
          q: { q: "Where do your first ten users usually come from?", o: ["Paid ads on social media", "Direct outreach and communities", "App store search results", "A launch on Product Hunt"], a: 1, w: "Early users come from personal outreach; ads work better once you know what converts." },
        },
      ],
    },
  ],
  x: [
    { q: "Which idea traits predict people will pay?", o: ["Painful, frequent problem for a specific group that already spends on it", "A clever idea that nobody has built yet and that everyone could use", "A product with more features than any competitor at a lower price", "An idea that you personally find exciting and want to work on"], a: 0 },
    { q: "An idea scoring under 12 of 20 should be:", o: ["Reworked before building", "Built quickly to test it", "Launched with paid ads", "Shared with investors first"], a: 0 },
    { q: "In customer interviews, you should mainly ask about:", o: ["Their problem and what they do today", "Whether they like your idea", "Which features they'd want most", "What price they would pay"], a: 0 },
    { q: "Target time to launch the capstone:", o: ["About two weeks", "About six months", "About one year", "About one day"], a: 0 },
    { q: "Early pricing should:", o: ["Start higher with an early-user discount", "Start free until you have many users", "Match the cheapest competitor you find", "Change often based on each customer"], a: 0 },
    { q: "Which claim is OK on your landing page?", o: ["Real quotes from real users who agreed", "Sample quotes written to show the style", "Estimated user numbers based on signups", "Typical results most users can expect"], a: 0 },
    { q: "After launch, how often should you talk to a user?", o: ["Every week", "Every quarter", "Once at launch", "Only when they complain"], a: 0 },
    { q: "When do ads work best?", o: ["After you know which message converts", "On launch day, before any feedback", "As soon as the landing page is live", "Before you've talked to any users"], a: 0 },
  ],
};

export default m10;
