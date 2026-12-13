import type { Module } from "../types";
import { code, example, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, warn } from "../h";

const m07: Module = {
  t: "Payments and going live",
  s: "Take money with Stripe, protect your keys, and monitor your live app.",
  ch: [
    {
      t: "Stripe",
      pg: [
        {
          t: "How online payments work",
          b: join(
            lead("Taking payments sounds scary, but Stripe does the hard and risky parts. You never touch card numbers. Your job is to send customers to Stripe and react when Stripe says a payment succeeded."),
            h("The four pieces"),
            table(
              ["Piece", "What it is", "Example"],
              [
                ["<b>Product</b>", "What you sell", "Pro membership"],
                ["<b>Price</b>", "How much, one-time or recurring", "$19/month, or $97 once"],
                ["<b>Checkout</b>", "Stripe's hosted payment page", "The page where the customer types their card"],
                ["<b>Webhook</b>", "Stripe's message to your backend: \"this payment succeeded\"", "checkout.session.completed"],
              ],
            ),
            shot("Diagram: your app → Stripe Checkout → Stripe sends webhook → your backend unlocks access"),
            h("The flow"),
            steps([
              "Customer clicks <b>Buy</b> in your app.",
              "Your backend creates a Checkout session and sends the customer to Stripe's page.",
              "Customer pays on Stripe. Card details never touch your app.",
              "Stripe sends the customer back to your site <b>and</b> separately sends a webhook to your backend.",
              "Your backend checks the webhook is genuine and unlocks what they paid for.",
            ]),
            h("The rule beginners break"),
            p("Never unlock paid features just because the customer landed on your \"thank you\" page. Anyone can type that URL into their browser. Unlock <b>only</b> when your backend receives and verifies the webhook. That's Stripe's signed confirmation that money actually moved."),
            warn("\"Unlocks on the thank-you page\" is the most common payment bug in beginner apps, and it means anyone can get your product free."),
            example("This academy works exactly this way: clicking Enroll creates a Checkout session, and a verified webhook marks your account as enrolled."),
            takeaways([
              "Product, price, checkout, webhook.",
              "Stripe handles cards; you never see card numbers.",
              "Unlock only on a verified webhook, never on a page visit.",
            ]),
          ),
          q: { q: "When should your app unlock a paid feature?", o: ["When the user reaches the thank-you page", "When your backend receives Stripe's verified payment webhook", "When the user clicks the Buy button on your pricing page", "When the Stripe checkout page finishes loading for the user"], a: 1, w: "Pages can be visited by anyone. The webhook is Stripe's verified confirmation." },
        },
        {
          t: "Build it in test mode",
          b: join(
            lead("Stripe gives you a sandbox (test mode) with fake money and test cards. You'll build and test the full payment flow there before a single real dollar moves."),
            h("Step 1: Create a product"),
            steps([
              "In Stripe, make sure you're in the <b>sandbox</b> (banner at the top).",
              "<b>Product catalog → Create product</b>: name it, choose <b>One-off</b> (or Recurring for subscriptions), set a price.",
              "Open the product and copy the <b>price ID</b> (starts with <code>price_</code>).",
              "<b>Developers → API keys</b>: copy the <b>secret key</b> (<code>sk_test_…</code>).",
            ]),
            shot("Stripe product page in sandbox with the price ID visible"),
            code(`STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...`, ".env.local"),
            h("Step 2: Build checkout and the webhook"),
            code(`Add Stripe payments (install the stripe package):
1. A backend route that creates a Checkout session for STRIPE_PRICE_ID,
   with client_reference_id set to the logged-in user's id.
2. A webhook route at /api/stripe-webhook that verifies the signature
   with STRIPE_WEBHOOK_SECRET and, on checkout.session.completed,
   marks that user as paid in the database.
3. A Buy button that calls the route and redirects to Stripe.
Paid features unlock only from the database flag set by the webhook.`, "Prompt"),
            h("Step 3: Test webhooks on your computer"),
            p("Stripe can't reach <code>localhost</code> directly. The Stripe CLI forwards test webhooks to your computer:"),
            code(`stripe login
stripe listen --forward-to localhost:3000/api/stripe-webhook`, "Stripe CLI"),
            p("It prints a signing secret (<code>whsec_…</code>). Put it in <code>.env.local</code> as <code>STRIPE_WEBHOOK_SECRET</code> and restart <code>npm run dev</code>."),
            h("Step 4: Pay with a test card"),
            table(
              ["Field", "Enter"],
              [["Card number", "<code>4242 4242 4242 4242</code>"], ["Expiry", "Any future date"], ["CVC", "Any 3 digits"], ["ZIP", "Any"]],
            ),
            p("After paying, check: the terminal running <code>stripe listen</code> shows the event, and the user's row in your database flips to paid."),
            shot("Stripe CLI showing checkout.session.completed and the database row marked paid"),
            h("Step 5: Webhook for your live site"),
            steps([
              "Stripe → <b>Developers → Webhooks → Add destination</b>.",
              "Event: <code>checkout.session.completed</code>. URL: <code>https://yoursite.com/api/stripe-webhook</code>.",
              "Copy its signing secret into Vercel as <code>STRIPE_WEBHOOK_SECRET</code>, then redeploy.",
            ]),
            tip("Only switch to live keys after every step passes in the sandbox. Then buy once yourself with a real card and refund it."),
            note("Reference code for this project (starter and finished) is on the Resources page: <b>Project 3: Stripe deposits</b>."),
            takeaways([
              "Build everything in Stripe's sandbox first.",
              "The Stripe CLI forwards webhooks to localhost.",
              "Test card 4242 4242 4242 4242; check the database flag flips.",
            ]),
          ),
          q: { q: "What should you use to test payments?", o: ["Your own real card, then refund yourself", "Stripe's sandbox and its published test card", "A friend's card with a small real charge", "Live mode with the price set to one cent"], a: 1, w: "The sandbox lets you run the full flow with fake money." },
        },
      ],
    },
    {
      t: "Going live safely",
      pg: [
        {
          t: "Environment variables",
          b: join(
            lead("Your app now has keys that can charge cards and read your whole database. Where you keep them is the difference between a safe app and a disaster."),
            h("Where keys live"),
            table(
              ["Where", "How", "Committed to Git?"],
              [
                ["On your computer", "<code>.env.local</code> in the project folder", "Never (listed in .gitignore)"],
                ["On Vercel", "Project → Settings → Environment Variables", "No, stored by Vercel"],
              ],
            ),
            h("Public vs secret"),
            table(
              ["Variable", "Visible in browser?", "Why"],
              [
                ["<code>NEXT_PUBLIC_SUPABASE_URL</code>", "Yes", "Prefix NEXT_PUBLIC_ sends it to the browser on purpose"],
                ["<code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>", "Yes", "Safe only because RLS protects your tables"],
                ["<code>SUPABASE_SERVICE_ROLE_KEY</code>", "No", "Bypasses all database rules"],
                ["<code>STRIPE_SECRET_KEY</code>", "No", "Can create charges and refunds"],
                ["<code>STRIPE_WEBHOOK_SECRET</code>", "No", "Proves webhooks are really from Stripe"],
              ],
            ),
            warn("Anything starting with <code>NEXT_PUBLIC_</code> is visible to every visitor. Never put a secret key in a variable with that prefix."),
            shot("Vercel Environment Variables page (values hidden)"),
            h("After changing variables"),
            p("Vercel only reads environment variables when it builds. After adding or changing one: <b>Deployments → ⋯ → Redeploy</b>. Locally, restart <code>npm run dev</code>."),
            h("If a key leaks"),
            steps([
              "Revoke or roll the key immediately in that service's dashboard.",
              "Create a new one and update Vercel and .env.local.",
              "Redeploy.",
              "Check the service's logs for anything you don't recognize.",
            ]),
            note("Deleting a leaked key from your code or Git history isn't enough. Bots scan public GitHub for keys within minutes. Only revoking makes it useless."),
            mistakes([
              ["Pasting keys in a chat or screenshot.", "Treat secret keys like your bank password."],
              ["Forgetting to redeploy.", "New variables don't apply until the next build."],
            ]),
            takeaways([
              "Keys live in .env.local and Vercel, never in Git.",
              "NEXT_PUBLIC_ = public. Secrets never get that prefix.",
              "Leaked key: revoke, replace, redeploy.",
            ]),
          ),
          q: { q: "A secret key was pushed to a public GitHub repo. What must you do?", o: ["Delete the commit and move on", "Revoke the key and create a new one", "Make the repo private only", "Rename the key in your code"], a: 1, w: "Assume any exposed key is compromised. Only revoking it makes it useless." },
        },
        {
          t: "Watch your live app",
          b: join(
            lead("Once real people use your app, you need to know when something breaks before they tell you. Or before they quietly leave."),
            table(
              ["Need", "Tool type", "Free options"],
              [
                ["Who visits and what they do", "Analytics", "Vercel Web Analytics (built in)"],
                ["Errors real users hit", "Error tracking", "Sentry free tier, or Vercel logs"],
                ["Is the site up?", "Uptime monitor", "UptimeRobot, Better Stack free tiers"],
                ["Payment problems", "Stripe dashboard", "Stripe emails you about failed payments and disputes"],
              ],
            ),
            h("Set up in 15 minutes"),
            steps([
              "Vercel → your project → <b>Analytics</b> → Enable.",
              "Create a free uptime monitor that checks your home page every 5 minutes and emails you if it's down.",
              "Ask Claude Code to add error tracking: <i>\"Add Sentry error tracking using its free tier. Keys in env variables.\"</i>",
              "Trigger a test alert so you know notifications reach you.",
            ]),
            shot("Uptime monitor dashboard showing the site as up"),
            h("A weekly 10-minute check"),
            ul2(),
            example("A broken signup button can cost you every new customer for days without a single complaint. Monitoring catches it in minutes."),
            tip("Vercel → Logs shows every server error in real time. It's the first place to look when someone reports a problem."),
            mistakes([
              ["Sending alerts to an inbox you never check.", "Point them at the email or phone you look at every day."],
              ["Waiting for users to report problems.", "Most people hit a bug and leave without a word. Your monitors are their voice."],
              ["Turning on every alert at once.", "Too many emails and you'll start ignoring all of them. Start with uptime and errors."],
            ]),
            takeaways([
              "Analytics, error tracking and uptime monitoring are all free to start.",
              "Test that alerts actually reach you.",
              "Check dashboards weekly.",
            ]),
          ),
          q: { q: "What tells you the site is down before users complain?", o: ["An uptime monitor", "Your Git history", "The Vercel build log", "A weekly manual check"], a: 0, w: "Uptime monitors check your site every few minutes and alert you." },
        },
      ],
    },
  ],
  x: [
    { q: "What is a Stripe webhook?", o: ["Stripe's message to your backend about a payment event", "The page on Stripe where customers enter their card", "A setting that chooses which currency you charge", "The key your app uses to log in to Stripe"], a: 0 },
    { q: "Where do you build payments first?", o: ["Stripe's sandbox (test mode)", "Live mode with a low price", "Directly in your production site", "In a copy of your live account"], a: 0 },
    { q: "How do you receive test webhooks on localhost?", o: ["The Stripe CLI's stripe listen command", "Add localhost as a webhook URL in Stripe", "They arrive automatically in test mode", "Forward Stripe's emails to your app"], a: 0 },
    { q: "Which variable is visible to every visitor?", o: ["STRIPE_SECRET_KEY", "Anything starting with NEXT_PUBLIC_", "SUPABASE_SERVICE_ROLE_KEY", "STRIPE_WEBHOOK_SECRET"], a: 1 },
    { q: "Do you ever handle raw card numbers in your app?", o: ["No, Stripe handles them", "Yes, saved in your database", "Yes, but only encrypted", "Only for returning customers"], a: 0 },
    { q: "You added an environment variable on Vercel. What next?", o: ["Redeploy", "Wait an hour", "Commit it to GitHub", "Restart your computer"], a: 0 },
    { q: "Why is a thank-you page not proof of payment?", o: ["Anyone can visit the URL", "It loads before Stripe is done", "Stripe hides it after a day", "It doesn't show the price"], a: 0 },
    { q: "When do you switch to live Stripe keys?", o: ["After every step passes in the sandbox", "As soon as you've created your product in Stripe", "Before you start writing any payment code", "Right after your first visitor signs up"], a: 0 },
  ],
};

function ul2() {
  return `<ul><li>Uptime: any outages?</li><li>Errors: anything new or repeating?</li><li>Stripe: failed payments or disputes?</li><li>Costs: Supabase, Vercel and AI usage normal?</li></ul>`;
}

export default m07;
