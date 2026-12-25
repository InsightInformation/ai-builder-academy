import { SITE } from "@/lib/config";

// Follow-up emails sent by the daily cron. Honest and specific: no income or success promises.
export type Mail = { subject: string; lines: string[]; cta: { label: string; path: string } };

const hi = (first: string) => (first ? `Hi ${first},` : "Hi,");

// Free accounts that haven't bought, by days since sign-up. One email per day at most.
export function freeSequence(day: number, first: string, startedM0: boolean): Mail | null {
  switch (day) {
    case 0:
      return {
        subject: "Welcome: your first lesson is ready",
        lines: [
          hi(first),
          "Thanks for joining AI Builder Academy. Your free first module is ready whenever you are.",
          startedM0
            ? "You've already started, nice. Keep going: by the end of Module 0 you'll have a real web page live on the internet."
            : "Module 0 takes about an hour. You'll describe a web page to AI, get the code, and publish it live, step by step. No coding experience needed.",
          "Stuck anywhere? Every lesson has an AI tutor, and you can reply to this email to reach us.",
          `P.S. When you're ready for more, Starter is ${SITE.starterPrice} one time and unlocks Modules 1 and 2: how software works, and your own AI build setup. It counts toward the full course if you upgrade.`,
        ],
        cta: { label: startedM0 ? "Continue Module 0" : "Start Module 0", path: "/learn" },
      };
    case 1:
      return {
        subject: "The difference between playing with AI and building with it",
        lines: [
          hi(first),
          "Most people try an AI app builder, get something that looks right, and get stuck the moment it breaks or needs a login, a database or a payment.",
          "The gap isn't coding. It's knowing what to ask for, how the pieces fit, and how to check what the AI gave you. That's exactly what Modules 1 and 2 teach.",
          `Starter is ${SITE.starterPrice}, one time. By the end of Module 2 you'll understand how apps work under the hood and have the same AI setup used for every project in the course.`,
          `${SITE.refundShort}.`,
        ],
        cta: { label: `Get Starter for ${SITE.starterPrice}`, path: "/learn?enroll=starter" },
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
          "• A personal tool you use yourself\n• An app with accounts and a database\n• Payments, so you can charge for what you build\n• AI features and automations\n• Security, cost and quality checks\n• A capstone: your own idea, launched",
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
          `That's all 11 modules, five projects plus your own capstone, the AI tutor, unit tests and a verifiable certificate, with lifetime access. Or start smaller with Starter for ${SITE.starterPrice}.`,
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
          "That's all 11 modules, 5 real projects you build and put online, an AI tutor in every lesson, and a certificate anyone can verify.",
          "New: it also includes a personalized lesson built around your own project. Tell us what you want to build and we'll make it for you.",
          "30-day money-back guarantee, no questions asked.",
        ],
        cta: { label: "Get the full course for $47", path: "/learn?enroll=1" },
      }
    : {
        subject: "Last day: $47 ends tonight",
        lines: [
          hi(first),
          "Today's the last day to get AI Builder Academy for $47. At midnight Eastern it goes back to $97.",
          "Your $47 includes a personalized lesson built around your own project. Just tell us what you want to build.",
          "If you've been thinking about it, this is the lowest it will be. And if it's not for you, you get your money back within 30 days, no questions asked.",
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
