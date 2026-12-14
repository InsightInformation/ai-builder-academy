import Link from "next/link";
import Legal from "@/components/Legal";
import { SITE } from "@/lib/config";
import SchoolForm from "./SchoolForm";

export const metadata = {
  title: "AI Builder Academy for schools: free class pilot",
  description:
    "A self-paced course where students use AI tools to plan, build and launch a real web app. For high school (13+) and adult learners. Free pilot for one class; pricing by quote.",
  alternates: { canonical: "/schools" },
};

export default function Schools() {
  return (
    <Legal dated={false} title="AI Builder Academy for schools">
      <p>
        Most students have used AI to answer questions. Very few have used it to build something real. {SITE.name} is a self-paced online
        course where students use AI tools to plan, build, test and launch their own web app, step by step. No coding background is needed,
        so it fits any program, not only computer classes.
      </p>

      <h2>What students get</h2>
      <ul>
        <li>11 modules and 44 short lessons, from a first live web page to launching a project of their own</li>
        <li>Five hands-on projects, four with downloadable starter and finished code, plus a debugging lab</li>
        <li>A knowledge check on every lesson, a graded unit test for every module, and a verifiable certificate of completion</li>
        <li>A built-in AI tutor in every lesson that explains and coaches instead of doing the work for them</li>
        <li>Self-paced: works as a class unit, an elective, enrichment or independent study</li>
      </ul>

      <h2>How it works for a class</h2>
      <ol>
        <li>We send you one class code with a seat for each student.</li>
        <li>Students open <strong>aibuilderacademy.app/join</strong>, create a free account and enter the code. The full course unlocks.</li>
        <li>They work at their own pace. Every lesson and test saves automatically.</li>
      </ol>

      <h2>Start with a free pilot</h2>
      <p>
        We offer one free class pilot per school so you can see how students do before you commit. After that:
      </p>
      <ul>
        <li><strong>$39 per student</strong> (10 students minimum), one time, with lifetime access for each student</li>
        <li><strong>$29 per student</strong> for 100 students or more</li>
        <li>Compared with $97 for an individual student. We can invoice your school or accept a purchase order.</li>
      </ul>
      <p>
      </p>

      <h2>Request a pilot or a quote</h2>
      <SchoolForm />

      <h2>Questions</h2>
      <p><strong>Do students need to know how to code?</strong><br />No. The course starts from zero.</p>
      <p><strong>What do students need?</strong><br />A Mac or Windows computer where they can install software, and internet access.
        School-managed Chromebooks and locked-down laptops usually can&apos;t install the build tools used from Module 1 on, so check with your IT team first.</p>
      <p><strong>Who is it for?</strong><br />High school students aged 13 and up, and adult learners. Students 18 and older build with Claude Code. Students
        under 18 use GitHub Copilot inside VS Code instead, because Claude Code is for people 18 and older. The lessons give them their own setup steps, and the
        projects, prompts and tests are the same.</p>
      <p><strong>What does it cost students beyond the course?</strong><br />Students 18+ need a paid Claude plan for Claude Code (see claude.com/pricing).
        Students under 18 can start free: every GitHub account includes Copilot Free, and verified students get Copilot Student through GitHub Education. On
        those plans Copilot picks the AI model automatically; choosing Claude by name needs a paid Copilot Pro plan. Hosting, database and payment tools all
        start on free plans.</p>
      <p><strong>Is the AI tutor safe for teens?</strong><br />The tutor asks each student&apos;s age group once. For students under 18 it stays strictly on
        the course, won&apos;t ask for personal information, avoids mature topics, and points students to a trusted adult if anything concerning comes up.</p>
      <p><strong>Can teachers see progress?</strong><br />Yes. The teacher on each class code gets a dashboard with every student&apos;s progress and test
        scores, plus a CSV download.</p>
      <p><strong>Can I try it first?</strong><br />Yes. Module 0 is free for anyone: <Link href="/learn">try it here</Link>, or ask us for full review access.</p>
      <p className="small">Prefer email? Write to {SITE.contactEmail}.</p>
    </Legal>
  );
}
