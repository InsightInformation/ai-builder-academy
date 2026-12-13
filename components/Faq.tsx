const QA: [string, string][] = [
  ["Do I need any coding experience?", "No. The course starts from zero and explains everything in plain English. You learn to direct AI to write the code, then test and fix it, which is the skill that matters now."],
  ["How long does it take?", "Most students finish in about six weeks at roughly 5 hours a week. Lessons are 10 to 15 minutes, and it's fully self-paced, so you can go faster or slower."],
  ["What will I actually build?", "Five live projects: a landing page, a personal tool, an app with user accounts and a database, an app that takes payments, and an AI-powered tool. Then a capstone built around your own idea."],
  ["What do I need to get started?", "A Mac or Windows computer and an internet connection. Hosting, database and payments all start on free plans. The one tool you pay for is an AI coding assistant, about the cost of a streaming subscription."],
  ["Is the certificate accredited?", "No. It's a certificate of completion from AI Builder Academy, an independent course. Each one has a unique ID that anyone can verify online, and it proves you passed every unit test at 75% or higher."],
  ["Will this make me money?", "The course teaches you to build and launch software, including pricing and finding your first users. What you earn depends on your idea and effort, so we don't promise any income."],
  ["What if it's not for me?", "You're covered by a 14-day money-back guarantee. Email us within 14 days and we'll refund you in full."],
  ["Can I try it first?", "Yes. Module 0 is free. You'll publish a real web page in under an hour, so you'll know if the course is a fit before you pay anything."],
  ["Can I start smaller?", "Yes. The $20 Starter plan unlocks Modules 1 and 2: how software works and your full AI dev setup. When you're ready, upgrade for $77 and your $20 counts toward the full $97 price."],
];

export default function Faq() {
  return (
    <div className="band faq" id="faq"><div className="wrap">
      <h2>Questions, answered</h2>
      <div className="faqlist">
        {QA.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div></div>
  );
}
