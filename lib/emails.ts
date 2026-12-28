import { SITE } from "@/lib/config";

// Follow-up emails sent by the daily cron. Honest and specific: no income or success promises.
export type Mail = { subject: string; lines: string[]; cta: { label: string; path: string } };

const hi = (first: string) => (first ? `Hi ${first},` : "Hi,");

// Free accounts that haven't bought, by days since sign-up. One email per day at most.
export function freeSequence(day: number, first: string, startedM0: boolean): Mail | null {
  switch (day) {
    case 0:
      return {
        subject: "Build your first app in the next 5 minutes",
        lines: [
          hi(first),
          "Welcome to AI Builder Academy. Let's start with a win.",
          "Open lesson 1, copy one prompt into a free AI chat, and watch it build you a working app. It takes about 5 minutes, and you don't need any coding experience.",
          "That's the skill behind every app people pay for: telling AI exactly what to build. The course takes you from there to your own product, live on the internet, with accounts and payments.",
          "Stuck anywhere? Every lesson has an AI tutor, and you can reply to this email to reach us.",
        ],
        cta: { label: "Build my first app", path: "/learn?start=1" },
      };
    case 1:
      return startedM0
        ? {
            subject: "Nice start. Here's what comes next",
            lines: [
              hi(first),
              "You've started, which puts you ahead of most people who only think about building something.",
              "Next up: put your first real page live on the internet. It's the rest of Module 0, and it's free.",
              "After that, the full course takes you step by step to your own app with accounts and payments, the kind of product people pay for. There's an AI tutor in every lesson, so you're never stuck for long.",
              `${SITE.refundShort}.`,
            ],
            cta: { label: "Keep going", path: "/learn" },
          }
        : {
            subject: "Did you build it yet?",
            lines: [
              hi(first),
              "Quick nudge: your 5-minute app is waiting in lesson 1.",
              "Copy one prompt, paste it into a free AI chat, and you'll have a working habit tracker app. Then change it with one sentence and watch it update.",
              "Once you've seen that work, the rest of the course makes sense: it turns that skill into real products you can put online and sell.",
            ],
            cta: { label: "Build my first app (5 min)", path: "/learn?start=1" },
          };
    case 3:
      return {
        subject: startedM0 ? "What comes after your first page" : "Your first live page takes about an hour",
        lines: [
          hi(first),
          startedM0
            ? "Nice work getting into Module 0. Once your page is live, the next step is the setup real builders use."
            : "Module 0 is free and walks you through publishing a real web page with AI, step by step. Most people finish it in under an hour.",
          `Modules 1 and 2 (the ${SITE.starterPrice} Starter) show you how software actually works and set up your full AI dev environment: the same tools you'll use to build every project after that.`,
          `If you move on to the full course later, your ${SITE.starterPrice} counts toward the ${SITE.foundingPrice} price.`,
        ],
        cta: { label: `Get Starter for ${SITE.starterPrice}`, path: "/learn?enroll=starter" },
      };
    case 5:
      return {
        subject: "From idea to launched product: what the full course covers",
        lines: [
          hi(first),
          "Here's the path the full academy takes you through, one short lesson at a time:",
          "• A personal tool you use yourself\n• An app with accounts and a database\n• Payments, so you can charge for what you build\n• AI features and automations\n• Security, cost and quality checks\n• A capstone: your own idea, launched\n• The business side: offers, clients, pricing and repeat work",
          "Every step is written out, there's an AI tutor inside each lesson, and a unit test after each module so you know you've got it.",
          `The easiest way in is Starter: ${SITE.starterPrice} for Modules 1 and 2. If you like it, upgrade later and the ${SITE.starterPrice} counts toward the full price.`,
        ],
        cta: { label: `Start with Starter (${SITE.starterPrice})`, path: "/learn?enroll=starter" },
      };
    case 7:
      return {
        subject: "\"I'm not technical.\" That's who this is for",
        lines: [
          hi(first),
          "The most common worry we hear: \"I've never coded.\" The course assumes that. You learn to describe what you want, have AI write the code, then test and fix it. The skill is directing the AI, and that's what each lesson practices.",
          `If it isn't for you, there's a 30-day money-back guarantee, no questions asked.`,
          "Questions? Just reply to this email.",
        ],
        cta: { label: `Start with Starter (${SITE.starterPrice})`, path: "/learn?enroll=starter" },
      };
    case 10:
      return {
        subject: "The founding price",
        lines: [
          hi(first),
          `The full academy is ${SITE.foundingPrice} for the first ${SITE.foundingSeats} students. After that it goes to ${SITE.regularPrice}.`,
          `That's all 12 modules, five projects plus your own capstone, the AI tutor, unit tests and a verifiable certificate, with lifetime access. Or start smaller with Starter for ${SITE.starterPrice}.`,
          "This is the last email in this series. Your free Module 0 stays yours either way.",
        ],
        cta: { label: `Enroll for ${SITE.foundingPrice}`, path: "/learn?enroll=1" },
      };
  }
  return null;
}

// Starter students, by days since buying Starter.
export function starterSequence(day: number, first: string): Mail | null {
  if (day === 4)
    return {
      subject: "Ready for your first real project?",
      lines: [
        hi(first),
        "Once your AI dev setup is done (Module 2), Module 4 is where you build your first real project: a personal tool you'll actually use.",
        `Upgrade for ${SITE.upgradePrice}: your ${SITE.starterPrice} already counts toward the full ${SITE.foundingPrice}.`,
      ],
      cta: { label: `Upgrade for ${SITE.upgradePrice}`, path: "/learn?enroll=1" },
    };
  if (day === 9)
    return {
      subject: "Accounts, payments, and your own idea",
      lines: [
        hi(first),
        "The full course takes you from your setup to an app with user accounts and a database, then payments, AI features, and finally launching your own idea in the capstone.",
        `The founding price is for the first ${SITE.foundingSeats} students. Upgrade for ${SITE.upgradePrice} any time.`,
      ],
      cta: { label: `Upgrade for ${SITE.upgradePrice}`, path: "/learn?enroll=1" },
    };
  return null;
}

export function render(mail: Mail, siteUrl: string, unsub: string) {
  const url = `${siteUrl}${mail.cta.path}`;
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const text = `${mail.lines.join("\n\n")}\n\n${mail.cta.label}: ${url}\n\n— AI Builder Academy\n\nDon't want these emails? Unsubscribe: ${unsub}${SITE.mailingAddress ? `\nAI Builder Academy · ${SITE.mailingAddress}` : ""}`;
  const html = `<div style="font:15px/1.6 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0c0d10;max-width:560px">${mail.lines
    .map((l) => `<p>${esc(l).replace(/\n/g, "<br>")}</p>`)
    .join("")}<p><a href="${url}" style="display:inline-block;background:#0c0d10;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:600">${esc(mail.cta.label)}</a></p><p>— AI Builder Academy</p><p style="font-size:12px;color:#5d6672">You're getting this because you have an AI Builder Academy account. <a href="${unsub}" style="color:#5d6672">Unsubscribe</a>.${SITE.mailingAddress ? `<br>AI Builder Academy · ${esc(SITE.mailingAddress)}` : ""}</p></div>`;
  return { text, html };
}

// New Year sale deadline emails (Dec 28 and Dec 31), one each, to everyone who hasn't bought the full course.
export function deadlineMail(kind: "d28" | "d31", first: string): Mail {
  return kind === "d28"
    ? {
        subject: "3 days left at $47",
        lines: [
          hi(first),
          "Quick heads up: the New Year price ends Dec 31 at midnight Eastern. The full course is $47 until then, and $97 after.",
          "It's a step-by-step walkthrough for building a business with AI: websites, apps, live payments, and the new business module on finding clients, pricing, proposals and repeat work.",
          "Think of it as an investment in a skill you'll use for years: 12 modules, 5 real projects, an AI tutor in every lesson, and a personalized lesson built around your own idea.",
          "Want the business toolkit too? Pro ($197) adds 3 business playbooks, proposal, contract and invoice templates, and 3 starter apps.",
          `${SITE.refundShort}.`,
        ],
        cta: { label: "Get the full course for $47", path: "/learn?enroll=1" },
      }
    : {
        subject: "Last day: $47 ends tonight",
        lines: [
          hi(first),
          "Today's the last day to get AI Builder Academy for $47. At midnight Eastern it goes back to $97.",
          "Your $47 gets you the full step-by-step walkthrough for building a business with AI: websites, apps, live payments, finding clients and pricing, plus a personalized lesson built around your own idea.",
          "If you've been thinking about it, this is the lowest it will be. And the guarantee is simple: learn it or get your money back within 30 days, no questions asked.",
        ],
        cta: { label: "Get it for $47 before midnight", path: "/learn?enroll=1" },
      };
}

// Someone started the guest checkout from an ad page, typed their email, and didn't finish. Sent once, ever.
export function guestCartMail(): Mail {
  return {
    subject: "Your checkout is still open",
    lines: [
      "Hi,",
      "You started checking out for AI Builder Academy but didn't finish. No problem: the button below takes you straight back.",
      "The New Year price is $47 until Dec 31 (normally $97), with a 30-day money-back guarantee, no questions asked.",
      "If something went wrong at checkout, just reply to this email and we'll sort it out.",
    ],
    cta: { label: "Finish checkout", path: "/api/buy-now?from=email-cart" },
  };
}

// Pro upgrade offer, once, to full-course students who don't have Pro yet.
export function proOfferMail(first: string, upgrade: string): Mail {
  return {
    subject: "New: AI Builder Academy Pro",
    lines: [
      hi(first),
      "You already have the full course, so you've got the skills to build websites, apps and live payments. Two things are new.",
      "First, Module 11, \"Build your business\", is now in your course at no extra cost: choosing a business model, packaging an offer, finding your first clients, pricing, deposits and repeat work.",
      `Second, there's Pro. It adds 3 business playbooks (client work, your own app, digital products), a business kit with proposal, contract and invoice templates, a pricing worksheet and outreach scripts, 3 starter apps to customize (rolling out by Jan 9), and a Pro lesson built around your own business idea.`,
      `Because you own the course, you only pay the difference: ${upgrade}. ${SITE.refundShort}.`,
      "We teach skills and give you templates. Results depend on your effort and your market; we don't promise earnings.",
    ],
    cta: { label: `Upgrade to Pro for ${upgrade}`, path: "/learn" },
  };
}
