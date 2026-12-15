import type { Module } from "../types";
import { clip, teen, img, flow, checklist, code, example, exercise, goals, h, join, lead, mistakes, note, p, shot, steps, table, takeaways, tip, warn } from "../h";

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
            goals(["Explain the four pieces of a Stripe payment", "Follow a payment from Buy button to unlocked access", "Know why only the webhook can unlock paid features"]),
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
            flow([["Your app", "Customer clicks Buy"], ["Stripe Checkout", "Customer pays on Stripe"], ["Webhook", "Stripe tells your server"], ["Your backend", "Unlocks access"]], "How a payment unlocks access. Only the webhook step can unlock anything."),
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
            h("Why the success page can't be trusted"),
            p("After paying, Stripe sends the customer to your success URL. But anyone can type that URL into their browser without paying. The <b>webhook</b> is different: it's a signed message from Stripe's servers to yours, and your backend verifies the signature. Only a verified webhook proves a payment happened."),
            exercise("map your payment flow", ["Draw the flow for your Project 3 app: Buy button → Checkout → payment → webhook → unlock.", "Mark which steps run in the browser and which on your server.", "Circle the single step that's allowed to mark a customer as paid.", "Write one sentence: what would go wrong if the success page unlocked access?"], "10 min"),
            checklist(["Your diagram shows the webhook as the only unlock", "You know which steps run on the server", "You can explain the success-page risk in one sentence"]),
            takeaways([
              "Product, price, checkout, webhook.",
              "Stripe handles cards; you never see card numbers.",
              "Unlock only on a verified webhook, never on a page visit.",
            ]),
          ),
          q: { q: "A customer visits your thank-you page URL directly without paying. What should happen?", o: ["Their account unlocks, since they reached the thank-you page", "Nothing unlocks, because only a verified webhook marks them paid", "Stripe automatically charges their saved card", "They're shown an error and banned from the site"], a: 1, w: "The thank-you page is just a page. Only the signed webhook from Stripe proves payment." },
        },
        {
          t: "Build it in test mode",
          b: join(
            lead("Stripe gives you a sandbox (test mode) with fake money and test cards. You'll build and test the full payment flow there before a single real dollar moves."),
            teen("You can open a Stripe account from age 13 and build everything in this module in the sandbox. Before an account can take <b>real</b> payments, Stripe requires a parent or legal guardian to become the account owner. Stripe will ask for their name, date of birth, address, the last 4 digits of their Social Security number and their consent, so do that step with them when you're ready to sell. Use Stripe in your web browser: its phone app is 18+."),
            goals(["Create a product and price in Stripe's sandbox", "Build checkout and a verified webhook", "Test the full flow with test cards and the Stripe CLI"]),
            clip("m07-test-payments", "Setting up payments safely"),
            h("Step 1: Create a product"),
            steps([
              "In Stripe, make sure you're in the <b>sandbox</b> (banner at the top).",
              "<b>Product catalog → Create product</b>: name it, choose <b>One-off</b> (or Recurring for subscriptions), set a price.",
              "Open the product and copy the <b>price ID</b> (starts with <code>price_</code>).",
              "<b>Developers → API keys</b>: copy the <b>secret key</b> (<code>sk_test_…</code>).",
            ]),
            img("m07-stripe-price-id.png", "A test product in your Stripe sandbox (note the Sandbox bar at the top). On the price row, click ⋯ then Copy price ID: that price_… value goes in your .env.local."),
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
            h("Test cards worth knowing"),
            table(["Card number", "What it simulates"], [["4242 4242 4242 4242", "A successful payment"], ["4000 0000 0000 9995", "Declined: insufficient funds"], ["4000 0025 0000 3155", "Requires extra authentication (3D Secure)"]]),
            p("Use any future expiry date, any 3-digit CVC and any ZIP code."),
            exercise("run the full test flow", ["Build checkout and the webhook from this lesson.", "Run <code>stripe listen</code> and pay with 4242 4242 4242 4242. Confirm access unlocks.", "Pay with the declined card. Confirm nothing unlocks and the customer sees a clear message.", "Check the Stripe dashboard shows both attempts."], "45 min"),
            checklist(["A successful test payment unlocks access", "A declined card unlocks nothing", "The webhook signature is verified in your code"]),
            takeaways([
              "Build everything in Stripe's sandbox first.",
              "The Stripe CLI forwards webhooks to localhost.",
              "Test card 4242 4242 4242 4242; check the database flag flips.",
            ]),
          ),
          q: { q: "Your test payment succeeds in Stripe, but the app never unlocks locally. What's the most likely cause?", o: ["The test card number was typed incorrectly", "Webhooks aren't reaching localhost; stripe listen isn't running", "Stripe doesn't allow payments under $1 in test mode", "Your browser blocked the success page from loading"], a: 1, w: "Stripe can't reach your computer directly. The Stripe CLI's stripe listen forwards webhooks to localhost." },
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
            goals(["Keep keys out of code using environment variables", "Tell public variables from secret ones", "Redeploy correctly after changing variables"]),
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
            img("m07-vercel-env-add.png", "Adding a key in Vercel: paste the name and value, and choose Secret so nobody can read the value again after saving.") + img("m07-vercel-env.png", "Saved keys show only their name, never the value (the lock). Vercel reminds you to Redeploy: a new key only takes effect after the next deployment."),
            h("After changing variables"),
            teen("On Netlify (if you're under 16), add keys under <b>Project configuration → Environment variables</b>, then redeploy from <b>Deploys → Trigger deploy</b>. Same rules: secret keys never start with <code>NEXT_PUBLIC_</code>."),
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
            h("The NEXT_PUBLIC_ trap"),
            p("In Next.js, any variable starting with <code>NEXT_PUBLIC_</code> is copied into the code every visitor downloads. That's correct for publishable keys and your site URL, and a disaster for anything secret. Before adding a variable, ask: <i>would I be fine if a stranger saw this?</i> If not, it must not start with NEXT_PUBLIC_."),
            exercise("audit your variables", ["List every variable in your Vercel project.", "Mark each as public or secret using the table in this lesson.", "Confirm no secret one starts with <code>NEXT_PUBLIC_</code>.", "Change one harmless value, redeploy, and confirm the live site picked it up."], "15 min"),
            checklist(["No secret variable starts with NEXT_PUBLIC_", "Every variable exists in Vercel, not just locally", "You redeployed after changing a variable"]),
            takeaways([
              "Keys live in .env.local and Vercel, never in Git.",
              "NEXT_PUBLIC_ = public. Secrets never get that prefix.",
              "Leaked key: revoke, replace, redeploy.",
            ]),
          ),
          q: { q: "You added STRIPE_SECRET_KEY in Vercel but checkout still says \"Payments are not set up\". What did you probably forget?", o: ["To restart your computer after saving", "To redeploy so the new variable takes effect", "To also paste the key into the frontend code", "To make the GitHub repository public"], a: 1, w: "Running deployments keep the old variables. A redeploy picks up the new ones." },
        },
        {
          t: "Watch your live app",
          b: join(
            lead("Once real people use your app, you need to know when something breaks before they tell you. Or before they quietly leave."),
            goals(["Set up analytics, error tracking and uptime monitoring", "Make sure alerts actually reach you", "Run a 10-minute weekly health check"]),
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
            exercise("switch on monitoring", ["Enable your host's analytics.", "Create a free uptime monitor for your home page with email alerts.", "Ask Claude Code to add error tracking with keys in environment variables.", "Trigger a test alert and confirm it arrives on your phone."], "20 min"),
            checklist(["Analytics shows today's visits", "An uptime monitor checks your site every few minutes", "A test alert reached you"]),
            takeaways([
              "Analytics, error tracking and uptime monitoring are all free to start.",
              "Test that alerts actually reach you.",
              "Check dashboards weekly.",
            ]),
          ),
          q: { q: "Your checkout broke on Friday night. With monitoring set up, when should you find out?", o: ["When a customer emails you on Monday", "Within minutes, from an error or uptime alert", "At the end of the month, from the Stripe report", "Never, because broken checkouts fix themselves"], a: 1, w: "Monitoring exists so you hear about problems in minutes, not when customers have already left." },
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
    { q: "Which test card simulates a declined payment?", o: ["4242 4242 4242 4242", "4000 0000 0000 9995", "Any card with CVC 000", "Any card expiring this month"], a: 1 },
    { q: "When do you switch to live Stripe keys?", o: ["After every step passes in the sandbox", "As soon as you've created your product in Stripe", "Before you start writing any payment code", "Right after your first visitor signs up"], a: 0 },
    { q: "What tells you the site is down before users complain?", o: ["An uptime monitor", "Your Git history", "The Vercel build log", "A weekly manual check"], a: 0 },
  ],
};

function ul2() {
  return `<ul><li>Uptime: any outages?</li><li>Errors: anything new or repeating?</li><li>Stripe: failed payments or disputes?</li><li>Costs: Supabase, Vercel and AI usage normal?</li></ul>`;
}

export default m07;
