import type { Module } from "./types";
import { note } from "./h";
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

const M: Module[] = BASE.map((m, i) => {
  const [s, why] = BIZ[i] ?? [m.s, ""];
  if (!why) return m;
  const [c0, ...rest] = m.ch;
  const [p0, ...pages] = c0.pg;
  const cut = p0.b.indexOf("</p>") + 4; // after the lead paragraph
  const b = cut > 3 ? p0.b.slice(0, cut) + note(why, "Why this matters for your business") + p0.b.slice(cut) : note(why, "Why this matters for your business") + p0.b;
  return { ...m, s, ch: [{ ...c0, pg: [{ ...p0, b }, ...pages] }, ...rest] };
});

export default M;
