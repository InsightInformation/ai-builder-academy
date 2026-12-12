import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Certificate from "@/components/Certificate";
import M from "@/lib/content";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import Projects from "@/components/Projects";
import StickyCta from "@/components/StickyCta";
import { SITE } from "@/lib/config";

const DOUBTS = [
  ["“I'm not a tech person.”", "You don't need to be. Lesson one explains software in plain English, and you publish a real web page in your first hour."],
  ["“I've never written code.”", "Good. You'll learn to describe what you want and let AI write the code, then test and fix it. That's the skill employers and customers pay for now."],
  ["“I don't have much time.”", "Lessons are 10 to 15 minutes. About 5 hours a week gets you through in six weeks, at your own pace."],
  ["“I can't afford expensive tools.”", "Hosting, database and payments all start on free plans. The one tool you pay for is an AI coding assistant, about the cost of a streaming subscription."],
  ["“I'm too old, or too young.”", "If you can use a browser and type, you have what you need. No math beyond basic arithmetic."],
  ["“What if I get stuck?”", "Every lesson has step-by-step screenshots and starter files, and each module has a short walkthrough video. You can retake every test."],
];

export default function Home() {
  return (
    <>
      <Header />
      <Hero />

      <div className="band whynow"><div className="wrap">
        <p className="lead">AI is changing who gets to build software. Learn it now and you&apos;ll be <em>ahead of almost everyone you know.</em></p>
        <div className="three">
          <div><b>The tools just got good</b><p>Until recently you needed years of training to build an app. Now you describe what you want and AI writes the code. Most people haven&apos;t caught on yet.</p></div>
          <div><b>Early movers win</b><p>Every big technology shift rewards the people who learn it first. Right now, being able to build with AI is a rare skill, and that won&apos;t last forever.</p></div>
          <div><b>Builders own what they make</b><p>Once you can build, every idea you have becomes something you can test, launch and sell yourself, without hiring a developer or asking permission.</p></div>
        </div>
      </div></div>

      <div className="band you"><div className="wrap">
        <p className="big">If you can write a clear email, you can learn to build software with AI. <em>This course was made for people who think they can&apos;t.</em></p>
        <div className="doubts">{DOUBTS.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
        <div className="ctas" style={{ marginTop: 26 }}><Link className="btn red" href="/learn">Try Module 0 free: ship a page in 60 minutes</Link></div>
      </div></div>

      <div className="band trans"><div className="wrap">
        <h2>Day 1 to week 6</h2>
        <p style={{ color: "var(--mute)", maxWidth: "40em", margin: 0 }}>Nothing in this course assumes you know anything. Each lesson builds on the last, so the steps stay small while what you can build keeps growing.</p>
        <div className="cols">
          <div className="col"><h3>Day 1</h3><ul><li>Never written a line of code</li><li>Not sure what a “backend” is</li><li>Have an idea, no way to build it</li><li>Think software is for “tech people”</li></ul></div>
          <div className="col end"><h3>Week 6</h3><ul><li>Can build and launch your own apps from scratch</li><li>Can add logins, a database, payments and AI features</li><li>Can fix problems calmly instead of getting stuck</li><li>Have 5 live projects and a certificate to show for it</li><li>Know how to price, launch and find your first users</li></ul></div>
        </div>
      </div></div>

      <div className="band"><div className="wrap">
        <h2>How you earn the certificate</h2>
        <p style={{ color: "var(--mute)", maxWidth: "40em" }}>Every module mixes short reading pages with knowledge checks. A unit test closes each module: score 75% or higher to unlock the next.</p>
        <div className="statgrid">
          <div><b>44</b>Lesson pages with screenshot guides</div>
          <div><b>44</b>Knowledge checks as you read</div>
          <div><b>11</b>Unit tests, 75% to advance</div>
          <div><b>5</b>Live projects in your portfolio</div>
        </div>
      </div></div>

      <Projects />

      <div className="band curr" id="curriculum"><div className="wrap">
        <h2>Eleven modules, idea to income</h2>
        <div className="mlist">
          {M.map((m, i) => <div key={m.t}><small>Module {i}{i === 0 ? " · Free" : ""}</small><h3 style={{ margin: "4px 0 0" }}>{m.t}</h3><p>{m.s}</p></div>)}
          <div className="mcert"><small>Finish</small><h3 style={{ margin: "4px 0 0" }}>Your certificate</h3><p>Pass all 11 unit tests at 75% or higher and get a certificate anyone can verify.</p></div>
        </div>
      </div></div>

      <div className="band pricing" id="pricing"><div className="wrap">
        <div className="pcard">
          <div>
            <div className="kicker2">Founding member price · first {SITE.foundingSeats} students</div>
            <h2>Everything, one payment</h2>
            <div className="price"><span className="was">{SITE.regularPrice}</span> <strong>{SITE.foundingPrice}</strong> <span className="once">one time</span></div>
            <p style={{ color: "var(--mute)" }}>Sign in with Google or Apple, pay securely with Stripe, and start in under a minute. Or try Module 0 free first.</p>
            <div className="ctas"><Link className="btn red" href="/learn?enroll=1">Enroll now for {SITE.foundingPrice}</Link><Link className="btn ghost" href="/learn">Try Module 0 free</Link></div>
            <p className="small" style={{ marginTop: 12 }}>{SITE.refundDays}-day money-back guarantee. <Link href="/refunds">Refund policy</Link></p>
          </div>
          <ul className="incl">
            <li>All 11 modules and 44 lessons</li>
            <li>Step-by-step screenshots on every lesson</li>
            <li>Walkthrough video in every module</li>
            <li>5 projects with starter and finished code</li>
            <li>Knowledge checks and server-graded unit tests</li>
            <li>Verifiable certificate of completion</li>
            <li>Prompt templates, checklists and cheat sheets</li>
            <li>Lifetime access, including future updates</li>
          </ul>
        </div>
      </div></div>

      <div className="band certband"><div className="wrap">
        <div>
          <h2>Finish with a certificate you can show</h2>
          <p style={{ color: "var(--mute)" }}>Pass all eleven unit tests and the academy issues your certificate with a unique ID that anyone can verify online.</p>
          <Link className="btn red" href="/learn">Start learning free</Link>
        </div>
        <div>
          <Certificate name="Jordan Rivera" id="AIB-0000000000" />
          <p className="small" style={{ marginTop: 8 }}>Sample certificate.</p>
        </div>
      </div></div>

      <Faq />
      <Footer />
      <StickyCta />
    </>
  );
}
