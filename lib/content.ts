import type { Module } from "./types";
import { exercise, note } from "./h";
import m00 from "./lessons/m00";
import m01 from "./lessons/m01";
import m02 from "./lessons/m02";
import m03 from "./lessons/m03";
import m04 from "./lessons/m04";
import m05 from "./lessons/m05";
import m06 from "./lessons/m06";
import m07 from "./lessons/m07";
import m08 from "./lessons/m08";
import m09 from "./lessons/m09";
import m10 from "./lessons/m10";
import m11 from "./lessons/m11";

// The whole course, in order. Edit lessons in lib/lessons/mXX.ts.
const BASE: Module[] = [m00, m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11];

// The course is a path to a business: idea, build, payments, launch, customers.
// Each module opens with why it matters for your business, and a business-first subtitle.
const BIZ: [string, string][] = [
  ["Publish a real web page today: the first thing every online business needs.", "A business needs a place on the internet. In the next hour you'll put one there, and learn the build loop you'll use for every client project and product after this."],
  ["The parts of every website and app, so you can plan and price what you build.", "You can't quote a client or plan a product until you know what it's made of. This module gives you that map."],
  ["Set up the tools you'll build your business on.", "These are the same tools you'll use for every project you sell. Set them up once, properly, and every build after this is faster."],
  ["Plan before you build: the specs that keep client projects on time.", "A clear spec is how you win clients' trust, quote a fixed price and deliver on time. It's also how you get AI to build the right thing."],
  ["Build and launch your first real product, from spec to live link.", "This is your first finished, live project, and the first piece of your portfolio. A live link is the strongest thing you can show a client."],
  ["Logins and a database: the core of almost every app people pay for.", "Client portals, booking systems and subscription apps all need accounts and saved data. This is the skill that turns a page into a product."],
  ["Fix problems fast, so you can deliver with confidence.", "Clients and customers judge you by how quickly things get fixed. This module makes you the person who can fix them."],
  ["Take real payments with Stripe and go live: where a project becomes a business.", "Deposits, sales and subscriptions all run through what you learn here. Once you can take payments safely, you can sell."],
  ["Add AI features and automations: what clients increasingly ask for.", "AI features and time-saving automations are things businesses now ask for. You'll learn to build them safely and keep costs in check."],
  ["The security and quality checks every product passes before customers arrive.", "Real customers mean real data and real money. This review protects them, and protects your reputation."],
  ["Launch your own product and get your first users.", "This is where you put everything together: an idea people want, a launched product and your first users."],
  ["Turn what you can build into a business: clients, offers, pricing, payments and repeat work.", "Everything so far gave you the skills. This module shows you how to build a business with them."],
];

const TITLES = [
  "Start here: your business online in 60 minutes",
  "How online businesses run",
  "Set up your business toolkit",
  "Plan it like a founder",
  "Project 1: your first product, live",
  "Customer accounts and data",
  "Fix problems fast",
  "Take payments and go live",
  "AI features and automations",
  "Protect your customers and your business",
  "Launch your product",
  "Build your business",
];

// Every module ends by applying what was just learned to the student's own business.
const USE: string[][] = [
  ["Write one sentence: what business would you love to build, and who is it for?", "Note whether you'd start it as a side hustle or your main work.", "Keep the page you published today: it's the first piece of your business online."],
  ["List the parts your business would need: pages, accounts, data, payments.", "Mark which ones you could launch with first and which can wait."],
  ["Create a folder for your business and put this module's setup in it.", "Write down the monthly cost of each tool so you know your running costs."],
  ["Write a one-page spec for the first version of your business idea.", "Cut it down until you could build it in a weekend."],
  ["Share your live project link with three people and ask what they'd use it for.", "Write down one thing a customer would pay for."],
  ["Decide what your customers would need an account for, and what you'd save about them.", "Write a one-line privacy promise you'd show on your sign-up page."],
  ["Write the steps you'd follow if a paying customer reported a bug.", "Decide how fast you'd reply, and put it in your notes."],
  ["Decide how your business would charge: deposit, one-time price or subscription.", "Create a test product in Stripe with that price."],
  ["List three tasks in your business, or a client's, that AI could do automatically.", "Pick the one that saves the most time and note what it would cost to run."],
  ["Run this module's checklist on your own project before any customer sees it.", "Write down what you'd tell a customer if something went wrong."],
  ["Set a launch date for your product and tell one person.", "Write the launch post you'll share."],
  ["Send your first five outreach messages or launch posts this week.", "Book a weekly business hour on your calendar."],
];

const M: Module[] = BASE.map((m, i) => {
  const [s, why] = BIZ[i] ?? [m.s, ""];
  if (!why) return m;
  const t = TITLES[i] ?? m.t;
  const use = USE[i] ? exercise("use it in your business", USE[i], "10 minutes") : "";
  const ch = m.ch.map((c, ci) => ci !== m.ch.length - 1 ? c : { ...c, pg: c.pg.map((pg, pi) => pi !== c.pg.length - 1 ? pg : { ...pg, b: pg.b + use }) });
  m = { ...m, t, ch };
  const [c0, ...rest] = m.ch;
  const [p0, ...pages] = c0.pg;
  const cut = p0.b.indexOf("</p>") + 4; // after the lead paragraph
  const b = cut > 3 ? p0.b.slice(0, cut) + note(why, "Why this matters for your business") + p0.b.slice(cut) : note(why, "Why this matters for your business") + p0.b;
  return { ...m, s, ch: [{ ...c0, pg: [{ ...p0, b }, ...pages] }, ...rest] };
});

export default M;
