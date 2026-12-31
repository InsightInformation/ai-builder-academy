"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SALE, saleActive } from "@/lib/sale";
import { PRO, dollars, proUpgradeCents } from "@/lib/pro";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { api, sb } from "@/lib/client";
import type { PublicModule } from "@/lib/types";
import { SITE } from "@/lib/config";
import StudyPlan, { type Plan as StudyPlanT } from "@/components/StudyPlan";
import Launch30 from "@/components/Launch30";
import ReviewCard from "@/components/ReviewCard";
import InviteCard from "@/components/InviteCard";
import { storedRef } from "@/components/RefCapture";

const storedGift = () => { try { return localStorage.getItem("aiba_gift"); } catch { return null; } };
import Tutor from "@/components/Tutor";
import SaveEmail from "@/components/SaveEmail";
import { trackCheckout, trackPurchase, trackSignup } from "@/lib/track";
import { splitLesson } from "@/lib/steps";

// Visitors without an account can try Module 0; their progress is kept on this device until they sign up.
const GUEST_KEY = "aiba_guest_prog";
const readGuest = (): Progress | null => { try { const x = localStorage.getItem(GUEST_KEY); return x ? JSON.parse(x) : null; } catch { return null; } };

type Results = Record<number, { best: number; passed: boolean }>;
type Progress = { done: Record<string, true>; ans: Record<string, number>; cur: string; seen?: Record<string, true>; plan?: StudyPlanT; view?: "guided" | "full"; l30?: Record<string, true> };
type Tier = "free" | "starter" | "full";
type Plan = "starter" | "full" | "pro";
type CourseRes = { course: PublicModule[]; enrolled: boolean; tier: Tier; admin: boolean; results: Results; certificate: { id: string } | null };
type Graded = { score: number; right: number; total: number; passed: boolean; wrong: boolean[]; correct: number[] | null; certificateId: string | null };

const TW = 3; // a unit test counts as 3 pages toward the progress meter

// Stable shuffle so options don't always appear in the same order.
function order(n: number, seed: number) {
  const a = [...Array(n).keys()];
  let s = seed;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const hash = (str: string) => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export default function CourseApp() {
  const router = useRouter();
  const [data, setData] = useState<CourseRes | null>(null);
  const [prog, setProg] = useState<Progress>({ done: {}, ans: {}, cur: "home" });
  const [firstName, setFirstName] = useState("");
  const [error, setError] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const [testAns, setTestAns] = useState<Record<number, number>>({});
  const [graded, setGraded] = useState<Graded | null>(null);
  const [busy, setBusy] = useState(false);
  const [buying, setBuying] = useState<Plan | null>(null);
  const [msg, setMsg] = useState("");
  const [welcome, setWelcome] = useState(false);
  const [joined, setJoined] = useState(false);
  const proWait = useRef(0);
  const [isPro, setIsPro] = useState(false);
  const [mine, setMine] = useState<{ t: string; s: string; pro?: boolean; pg: PublicModule["ch"][number]["pg"] }[]>([]);
  // A wrong knowledge-check answer locks the options briefly, then reshuffles them.
  const [miss, setMiss] = useState<{ id: string; n: number; locked: boolean } | null>(null);
  const [guest, setGuest] = useState(false);
  const [step, setStep] = useState(0);
  const [tutorAsk, setTutorAsk] = useState(0);
  const loadedProg = useRef(false);
  const [sent, setSent] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(async () => {
    try {
      setData(await api<CourseRes>("/api/course"));
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);

  // Require login, then load the course and saved progress.
  useEffect(() => {
    const client = sb();
    if (!client) return setError("The site isn't connected to Supabase yet. Add the keys from .env.example.");
    (async () => {
      // Local design preview only (never set on the live site).
      if (process.env.NEXT_PUBLIC_DEMO === "1") {
        const demo = await api<CourseRes>("/api/course");
        const dt = (new URLSearchParams(window.location.search).get("tier") as Tier) || "full";
        const open = dt === "full" ? demo.course.length : dt === "starter" ? 3 : 1;
        demo.course = demo.course.map((m, i) => ({ ...m, locked: i >= open }));
        setData({ ...demo, enrolled: dt === "full", tier: dt, admin: dt === "full", results: { 0: { best: 100, passed: true }, 1: { best: 88, passed: true } } });
        setProg({ done: { m0c0p0: true, m0c0p1: true, m0c1p0: true, m0c1p1: true, m1c0p0: true, m1c0p1: true, m1c1p0: true, m1c1p1: true, m2c0p0: true }, ans: { m2c0p0: 1 }, cur: "home" });
        setFirstName("Jordan");
        return;
      }
      const { data: s } = await client.auth.getSession();
      try {
        const g = new URLSearchParams(window.location.search).get("gift")?.toUpperCase();
        if (g && /^GIFT-[A-Z0-9]{10}$/.test(g)) localStorage.setItem("aiba_gift", g);
        const k = new URLSearchParams(window.location.search).get("class")?.toUpperCase();
        if (k && /^CLASS-[A-HJ-NP-Z2-9]{8}$/.test(k)) localStorage.setItem("aiba_class", k);
      } catch {}
      if (!s.session) {
        const q0 = new URLSearchParams(window.location.search);
        if (q0.get("sent")) setSent(true);
        const e = q0.get("enroll");
        // Buying or joining a class needs an account first; everyone else can try Module 0 right away.
        if (e || q0.get("class") || q0.get("gift")) return router.replace(e === "starter" ? "/login?next=starter" : e ? "/login?next=enroll" : "/login");
        const free = await api<CourseRes>("/api/course").catch((err) => { setError((err as Error).message); return null; });
        if (!free) return;
        setGuest(true);
        setData(free);
        const saved = readGuest();
        // From a poster QR code (?start=1): first-time visitors land straight in lesson 1.
        const jump = q0.get("start") && !saved?.done?.m0c0p0 ? "m0c0p0" : "home";
        setProg((p) => ({ ...p, ...(saved || {}), cur: jump, seen: jump === "home" ? saved?.seen : { ...(saved?.seen || {}), m0c0p0: true } }));
        loadedProg.current = true;
        return;
      }
      let first = await api<CourseRes>("/api/course").catch((e) => { setError((e as Error).message); return null; });
      if (first) setData(first);
      // Joining a class: redeem the stored class code once, then reload the course.
      const classCode = (() => { try { return localStorage.getItem("aiba_class"); } catch { return null; } })();
      if (classCode) {
        try {
          const r = await api<{ status: string; message: string }>("/api/redeem", { code: classCode });
          const fresh = await api<CourseRes>("/api/course").catch(() => null);
          if (fresh) { first = fresh; setData(fresh); }
          if (r.status === "ok") setJoined(true); else setMsg(r.message);
        } catch (e) { setMsg((e as Error).message); }
        try { localStorage.removeItem("aiba_class"); } catch {}
        if (window.location.search.includes("class=")) history.replaceState(null, "", "/learn");
      }
      const q = new URLSearchParams(window.location.search);
      const wantPlan: Plan | null = q.get("enroll") === "starter" ? "starter" : q.get("enroll") ? "full" : null;
      if (first && wantPlan && !(first.tier === "full" || (wantPlan === "starter" && first.tier === "starter"))) {
        try {
          const { url } = await api<{ url: string }>("/api/checkout", { plan: wantPlan, ref: storedRef(), gift: storedGift() });
          trackCheckout(wantPlan);
          window.location.href = url;
          return;
        } catch (e) { setMsg((e as Error).message); }
      }
      const { data: row } = await client.from("progress").select("data").maybeSingle();
      // Carry over anything done in the free preview before the account existed.
      const g = readGuest();
      const acct = (row?.data as Progress | undefined) || null;
      if (acct || g) setProg((p) => ({
        ...p, ...(g || {}), ...(acct || {}), cur: "home",
        done: { ...(g?.done || {}), ...(acct?.done || {}) },
        ans: { ...(g?.ans || {}), ...(acct?.ans || {}) },
        seen: { ...(g?.seen || {}), ...(acct?.seen || {}) },
      }));
      // Nothing done yet (new sign-up from an ad or the email link): open lesson 1 right away, not the dashboard.
      if (!Object.keys({ ...(g?.done || {}), ...(acct?.done || {}) }).length) setProg((p) => ({ ...p, cur: "m0c0p0", seen: { ...(p.seen || {}), m0c0p0: true } }));
      try { localStorage.removeItem(GUEST_KEY); } catch {}
      const meta = s.session.user.user_metadata || {};
      // New account (created in the last 15 minutes): count a sign-up once per browser.
      try {
        const created = new Date(s.session.user.created_at).getTime();
        if (Date.now() - created < 864e5 && !localStorage.getItem("aiba_su")) { localStorage.setItem("aiba_su", "1"); trackSignup(); }
      } catch {}
      setFirstName(String(meta.full_name || meta.name || "").split(" ")[0]);
      loadedProg.current = true;
      // Back from Stripe: the webhook can take a few seconds to unlock the course.
      const bought = new URLSearchParams(window.location.search).get("enrolled");
      const gotIt = (d: CourseRes | null) => !!d && (d.tier === "full" || (bought === "starter" && d.tier === "starter"));
      const plan = bought === "starter" ? "starter" : bought === "upgrade" ? "upgrade" : bought === "pro" ? "pro" : "full";
      if (bought === "pro") proWait.current = 6;
      const sid = new URLSearchParams(window.location.search).get("sid");
      const email = s.session.user.email || null;
      if (bought && gotIt(first)) {
        trackPurchase(plan, sid, email);
        setWelcome(true); try { localStorage.removeItem("aiba_gift"); } catch {}
        history.replaceState(null, "", "/learn");
      } else if (bought) {
        setMsg("Confirming your payment… this takes a few seconds.");
        for (let i = 0; i < 8; i++) {
          await new Promise((r) => setTimeout(r, 2500));
          const fresh = await api<CourseRes>("/api/course").catch(() => null);
          if (gotIt(fresh)) { trackPurchase(plan, sid, email); setData(fresh); setMsg(""); setWelcome(true); try { localStorage.removeItem("aiba_gift"); } catch {} history.replaceState(null, "", "/learn"); break; }
        }
        setMsg((m) => (m.startsWith("Confirming") ? "Payment received but still processing. Refresh in a minute; if your modules are still locked, email us and we'll fix it right away." : m));
      }
    })();
  }, [router]);

  // Save progress (debounced) after the first load.
  useEffect(() => {
    if (!loadedProg.current) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      if (guest) { try { localStorage.setItem(GUEST_KEY, JSON.stringify(prog)); } catch {} return; }
      const client = sb();
      const { data: s } = (await client?.auth.getSession()) ?? { data: { session: null } };
      if (client && s.session) await client.from("progress").upsert({ user_id: s.session.user.id, data: prog, updated_at: new Date().toISOString() });
    }, 700);
  }, [prog, guest]);

  useEffect(() => {
    if (!data?.enrolled || guest) return;
    // Back from a Pro checkout, the webhook may still be adding the Pro lessons: check again a few times.
    let t: ReturnType<typeof setTimeout>;
    const load = () => api<{ lessons: typeof mine; pro?: boolean }>("/api/custom").then((r) => {
      setMine(r.lessons || []);
      setIsPro(!!r.pro);
      if (!r.pro && proWait.current-- > 0) t = setTimeout(load, 2500);
    }).catch(() => {});
    load();
    return () => clearTimeout(t);
  }, [data?.enrolled, guest]);

  const pages = useMemo(() => {
    const out: { id: string; mi: number; ci: number; pi: number }[] = [];
    data?.course.forEach((m, mi) => m.ch.forEach((c, ci) => c.pg.forEach((_, pi) => out.push({ id: `m${mi}c${ci}p${pi}`, mi, ci, pi }))));
    return out;
  }, [data]);

  // The current lesson, broken into short guided steps.
  const lessonSteps = useMemo(() => {
    const id = prog.cur.match(/^m(\d+)c(\d+)p(\d+)$/);
    const pg = id && data?.course[+id[1]]?.ch[+id[2]]?.pg[+id[3]];
    return pg && pg.b ? splitLesson(pg.b) : [];
  }, [data, prog.cur]);

  if (error) return (<><Header /><div className="notice"><h2>Something needs attention</h2><p>{error}</p></div></>);
  if (!data) return (<><Header /><p style={{ padding: 40, color: "var(--mute)" }}><span className="spin" />Loading your course…</p></>);

  const C = data.course;
  const R = data.results;
  const passed = (i: number) => !!R[i]?.passed;
  const unlocked = (i: number) => i === 0 || (!C[i].locked && (data.admin || passed(i - 1)));
  const modDone = (i: number) => pages.filter((p) => p.mi === i).every((p) => prog.done[p.id]);
  const doneCount = pages.filter((p) => prog.done[p.id]).length;
  const testCount = C.filter((_, i) => passed(i)).length;
  const pct = Math.round(((doneCount + testCount * TW) / (pages.length + C.length * TW)) * 100);
  const complete = C.every((_, i) => passed(i));
  const tier = data.tier ?? (data.enrolled ? "full" : "free");
  const starter = tier === "starter";
  const lockWord = starter ? "Upgrade" : "Enroll";

  // Plan picker (free students) or upgrade card (Starter students).
  const offer = (where: "dash" | "lock") => tier === "full" ? null : starter ? (
    <div className={`offer up at-${where}`}>
      <div className="offer-kicker">You&apos;ve built your foundation</div>
      <h2>Unlock your full potential.</h2>
      <p>The rest of the academy takes you from setup to real apps with accounts, payments and AI features, plus your certificate.</p>
      <ul className="offer-list">
        <li>Modules 3–11: 38 more lessons, 4 real projects and the business module</li>
        <li>Starter and finished code for the build projects</li>
        <li>Prompt templates, checklists and cheat sheets</li>
        <li>Your verifiable certificate of completion</li>
      </ul>
      <div className="offer-row">
        <button className="btn red" disabled={busy} onClick={() => enroll("full")}>{buying === "full" ? "Opening checkout…" : `Upgrade for ${SITE.upgradePrice}`}</button>
        <span className="small">Your {SITE.starterPrice} counts toward the full {SITE.foundingPrice} price. {SITE.refundShort}.</span>
      </div>
      <p className="trustrow"><span>Secure checkout by Stripe. We never see your card number.</span><span><a href="/refunds">Refund policy</a></span></p>
    </div>
  ) : (
    <div className={`offer at-${where}`}>
      <div className="offer-kicker">Keep going after Module 0</div>
      <div className="plans">
        <div className="plan">
          <div className="plan-name">Starter</div>
          <div className="plan-price"><b>{SITE.starterPrice}</b><span>one time</span></div>
          <p>Modules 1–2: how software works and your full AI dev setup.</p>
          <button className="btn ghost" disabled={busy} onClick={() => enroll("starter")}>{buying === "starter" ? "Opening checkout…" : `Start for ${SITE.starterPrice}`}</button>
          <span className="small">Upgrade later for {SITE.upgradePrice}.</span>
        </div>
        <div className="plan best">
          <div className="plan-name">Full academy <em>Best value</em></div>
          <div className="plan-price"><b>{SITE.foundingPrice}</b><span>one time</span></div>
          <p>All 12 modules, 5 real projects, unit tests and your certificate.</p>
          <button className="btn red" disabled={busy} onClick={() => enroll("full")}>{buying === "full" ? "Opening checkout…" : `Enroll for ${SITE.foundingPrice}`}</button>
          <span className="small">{SITE.refundShort}.</span>
        </div>
        <div className="plan pro">
          <div className="plan-name">Pro <em>Business</em></div>
          <div className="plan-price"><b>{PRO.price}</b><span>one time</span></div>
          <p>Everything in the full academy, plus 3 business playbooks, the business kit and 3 ready-to-customize starter apps.</p>
          <button className="btn ghost" disabled={busy} onClick={() => enroll("pro")}>{buying === "pro" ? "Opening checkout…" : `Go Pro for ${PRO.price}`}</button>
          <span className="small">Starter apps rolling out by {PRO.appsBy}. {SITE.refundShort}.</span>
        </div>
      </div>
      <p className="trustrow"><span>Secure checkout by Stripe. We never see your card number.</span><span>{SITE.refundShort}. <a href="/refunds">Refund policy</a></span></p>
      <p className="small" style={{ marginTop: 12 }}>Have a class code from your teacher? <a href="/join">Enter it here</a>. Under 18? A parent or guardian can <a href="/gift?for=teen">buy it for you as a gift</a>.</p>
    </div>
  );

  // Full-course students: the Pro upgrade (the difference in price).
  const proOffer = () => (
    <div className="offer at-dash prooffer">
      <div className="offer-kicker">AI Builder Academy Pro</div>
      <h2>The course teaches you to build it. Pro gives you the tools to sell it.</h2>
      <ul className="offer-list">
        <li>3 business playbooks: client work, your own app, digital products</li>
        <li>Business kit: proposal, contract and invoice templates, pricing worksheet, outreach scripts, launch checklist</li>
        <li>3 starter apps: booking + payments, client portal, subscription app (rolling out by {PRO.appsBy})</li>
        <li>A Pro lesson built around your business idea</li>
      </ul>
      <div className="offer-row">
        <button className="btn red" disabled={busy} onClick={() => enroll("pro")}>{buying === "pro" ? "Opening checkout…" : `Upgrade to Pro for ${dollars(proUpgradeCents("full"))}`}</button>
        <span className="small">You only pay the difference. {SITE.refundShort}. We teach skills and give you templates; results depend on your effort and market.</span>
      </div>
    </div>
  );

  // Free and guest learners: the buy offer at the moments they feel progress (first lesson done, end of Module 0).
  // Guests buy without an account: Stripe takes the email and the webhook sends their login link.
  const winOffer = (where: "win" | "end") => tier !== "free" ? null : (
    <div className={`winoffer at-${where}`}>
      <div className="wo-kicker">{where === "win" ? "You just built your first app" : "That's Module 0 done"}</div>
      <h2>{where === "win" ? "Now build the real thing." : "Keep the momentum going."}</h2>
      <p>AI Business Builder takes you from this first win to your own online business: a live app with logins, a database, real payments and AI features, step by step.</p>
      <ul className="wo-list">
        <li>All 12 modules and 5 real projects</li>
        <li>An AI tutor on every lesson, plus a lesson built around your idea</li>
        <li>Lifetime access and your certificate</li>
      </ul>
      <div className="wo-row">
        {guest
          ? <a className="btn red" href={`/api/buy-now?from=course-${where}`}>Unlock the full course for {SITE.foundingPrice}</a>
          : <button className="btn red" disabled={busy} onClick={() => enroll("full")}>{buying === "full" ? "Opening checkout…" : `Unlock the full course for ${SITE.foundingPrice}`}</button>}
        <span className="small">{saleActive() ? `${SALE.name} price until ${SALE.endsLabel}, then $97. ` : ""}{SITE.refundShort}.</span>
      </div>
    </div>
  );

  // Shown to preview visitors wherever an account is needed.
  const saveCard = (why: string) => <SaveEmail why={why} />;

  const go = (id: string) => {
    setMsg("");
    // "seen" records every lesson page opened (used for the refund policy's progress check).
    setProg((p) => ({ ...p, cur: id, seen: /^m\d+c\d+p\d+$/.test(id) && unlocked(Number(id.slice(1, id.indexOf("c")))) ? { ...(p.seen || {}), [id]: true } : p.seen }));
    setTestAns({});
    setGraded(null);
    setMiss(null);
    setStep(0);
    setNavOpen(false);
    window.scrollTo({ top: 0 });
  };

  async function enroll(plan: Plan = "full") {
    if (guest) { if (plan === "pro") { window.location.href = "/api/buy-now?plan=pro&from=course-pro"; return; } return router.push(plan === "starter" ? "/login?next=starter" : "/login?next=enroll"); }
    setBusy(true);
    setBuying(plan);
    try {
      const { url } = await api<{ url: string }>("/api/checkout", { plan, ref: storedRef(), gift: storedGift() });
      trackCheckout(tier === "starter" && plan === "full" ? "upgrade" : plan);
      window.location.href = url;
    } catch (e) {
      setMsg((e as Error).message);
      setBusy(false);
      setBuying(null);
    }
  }

  async function submitTest(mi: number) {
    setBusy(true);
    try {
      const g = await api<Graded>("/api/test", { module: mi, answers: testAns });
      setGraded(g);
      await load();
      window.scrollTo({ top: 0 });
    } catch (e) {
      setMsg((e as Error).message);
      window.scrollTo({ top: 0 });
    }
    setBusy(false);
  }

  // ---------- main area ----------
  let main: React.ReactNode;
  const cur = prog.cur;
  // Where "Continue" goes: first unfinished page or test in an open module.
  const nextStep = (() => {
    for (let i = 0; i < C.length; i++) {
      if (!unlocked(i)) return C[i].locked ? `m${i}c0p0` : `t${i - 1}`;
      const pg = pages.find((p) => p.mi === i && !prog.done[p.id]);
      if (pg) return pg.id;
      if (!passed(i)) return `t${i}`;
    }
    return "done";
  })();
  const stepLabel = (id: string) => {
    if (id === "done") return "Course complete";
    if (id.startsWith("t")) return `Module ${id.slice(1)} unit test`;
    const p = pages.find((x) => x.id === id)!;
    return `Module ${p.mi} · ${C[p.mi].ch[p.ci].pg[p.pi].t}`;
  };
  if (cur === "home") {
    const started = doneCount > 0;
    main = (
      <div className="dash">
        <h1 style={{ fontSize: "clamp(28px,4vw,42px)" }}>{started ? `Welcome back${firstName ? `, ${firstName}` : ""}.` : `Welcome${firstName ? `, ${firstName}` : ""}. Let's build.`}</h1>
        <p style={{ color: "var(--mute)", marginTop: 0 }}>{complete ? "You've completed every module. Your certificate is ready." : started ? "Pick up right where you left off." : "Your 30-Day Business Launch starts today: Day 1 puts your first page online in under an hour."}</p>
        <figure className="welcome-vid">
          <video controls playsInline preload="metadata" poster="/videos/welcome.jpg" aria-label="Welcome to AI Builder Academy">
            <source src="/videos/welcome.mp4" type="video/mp4" />
          </video>
          {tier !== "full" && (
            <div className="welcome-cta">
              {guest
                ? <a className="btn red" href="/api/buy-now?from=welcome-video">Unlock the full course</a>
                : <button className="btn red" disabled={busy} onClick={() => enroll("full")}>{buying === "full" ? "Opening checkout…" : starter ? `Upgrade for ${SITE.upgradePrice}` : "Unlock the full course"}</button>}
              <span className="small">All 12 modules · a lesson built around your idea · 30-day money-back guarantee</span>
            </div>
          )}
        </figure>
        {guest && sent && <div className="banner pass"><strong>You&apos;re in.</strong> Start reading below. We also emailed you a link: tap it later to save your progress on any device.</div>}
        {guest && !sent && <div className="banner guest"><strong>You&apos;re trying Module 0 free, no account needed.</strong> Your progress is saved on this device. <Link href="/login">Create a free account</Link> to keep it everywhere and take the Module 0 test.</div>}
        {!guest && !prog.plan && !complete && <StudyPlan onSave={(plan) => setProg((s) => ({ ...s, plan }))} />}
        {joined && <div className="banner pass"><strong>You&apos;re in your class.</strong> Modules 1–11, all project files and your certificate path are now yours. Each module opens as soon as you pass the test before it.</div>}
        {welcome && <div className="banner pass"><strong>{starter ? "You're in." : "You're enrolled."}</strong> {starter ? "Modules 1 and 2 are now yours. Each module opens as soon as you pass the test before it." : "Modules 1–11, all project files and your certificate path are now yours. Each module opens as soon as you pass the test before it."} A receipt is on its way to your email.</div>}
        <div className="continue">
          <div>
            <div className="small">{complete ? "Finished" : started ? "Continue" : "Start here"}</div>
            <strong>{stepLabel(nextStep)}</strong>
          </div>
          {complete ? <Link className="btn red" href="/certificate">View certificate</Link>
            : <button className="btn red" onClick={() => go(nextStep === "done" ? "m0c0p0" : nextStep)}>{started ? "Continue" : "Start Module 0"}</button>}
        </div>
        <Launch30
          done={prog.l30 || {}}
          onToggle={(d) => setProg((s) => { const l = { ...(s.l30 || {}) }; if (l[d]) delete l[d]; else l[d] = true; return { ...s, l30: l }; })}
          onOpen={(m) => go(`m${m}c0p0`)}
          canOpen={(m) => unlocked(m)}
        />
        {(prog.plan || (guest && doneCount > 0)) && !complete && <StudyPlan plan={prog.plan} onSave={(plan) => setProg((s) => ({ ...s, plan }))} />}
        {!guest && <ReviewCard course={C} done={prog.done} current={nextStep} />}
        {!guest && <InviteCard />}
        {SITE.communityUrl && (
          <a className="community" href={SITE.communityUrl} target="_blank" rel="noopener noreferrer">
            <div><strong>Join the student community</strong><div className="small">Share your builds, get unstuck and meet other students.</div></div>
            <span className="btn ghost">Join</span>
          </a>
        )}
        {starter && !passed(2) ? (
          <div className="upsell">
            <div><strong>You&apos;re on Starter</strong><div className="small">Modules 0–2 are yours. Upgrade anytime for {SITE.upgradePrice} to unlock the full academy.</div></div>
            <button className="btn ghost" disabled={busy} onClick={() => enroll("full")}>{buying === "full" ? "Opening checkout…" : `Upgrade for ${SITE.upgradePrice}`}</button>
          </div>
        ) : tier === "full" && !isPro && !data.admin ? proOffer() : offer("dash")}
        {mine.length > 0 && (
          <div className="mine">
            <h2>{isPro ? "Made for you and Pro" : "Made for you"}</h2>
            <p className="small">{isPro ? "Your Pro playbooks, business kit and starter apps, plus any lessons built around your own project." : "Lessons built around your own project."}</p>
            {mine.map((l, li) => (
              <button key={li} className="mcard" onClick={() => go(`x${li}p0`)}>
                <div className="mtop"><span className="small">{l.pro ? "Pro" : "Personal lesson"}</span><span className="chip go">{l.pg.length} parts</span></div>
                <h3>{l.t}</h3>
                <p>{l.s}</p>
              </button>
            ))}
          </div>
        )}
        <div className="mgrid">
          {C.map((m, i) => {
            const mp = pages.filter((p) => p.mi === i);
            const d = mp.filter((p) => prog.done[p.id]).length;
            const pct2 = Math.round(((d + (passed(i) ? 1 : 0)) / (mp.length + 1)) * 100);
            const state = passed(i) ? "Passed" : !unlocked(i) ? (m.locked ? `${lockWord} to unlock` : `Pass Module ${i - 1} test`) : d > 0 ? "In progress" : "Not started";
            return (
              <button key={i} className={`mcard ${!unlocked(i) && !m.locked ? "off" : ""}`} disabled={!unlocked(i) && !m.locked} onClick={() => go(`m${i}c0p0`)}>
                <div className="mtop"><span className="small">Module {i}</span><span className={`chip ${passed(i) ? "ok" : d > 0 && unlocked(i) ? "go" : ""}`}>{state}{passed(i) && R[i] ? ` · ${R[i].best}%` : ""}</span></div>
                <h3>{m.t}</h3>
                <p>{m.s}</p>
                <div className="meter"><i style={{ width: `${pct2}%` }} /></div>
              </button>
            );
          })}
        </div>
        {data.enrolled && <p className="small" style={{ marginTop: 18 }}>Need the starter code, checklists or prompt templates? <Link href="/resources">Open resources</Link></p>}
      </div>
    );
  } else if (cur.startsWith("x")) {
    const [li, pi] = cur.slice(1).split("p").map(Number);
    const l = mine[li];
    const pg = l?.pg[pi];
    if (!pg) {
      main = <div className="lockcard"><h2>Loading your lesson…</h2><p>If this doesn&apos;t load, go back to <button className="linkbtn" onClick={() => go("home")}>Course home</button>.</p></div>;
    } else {
      const fixT = (h: string) => h.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, "</table></div>");
      main = (
        <>
          <div className="crumbs">Made for you · {l.t} · Part {pi + 1} of {l.pg.length}</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,42px)" }}>{pg.t}</h1>
          <div className="body" dangerouslySetInnerHTML={{ __html: fixT(pg.b) }} />
          {pg.q?.q && (
            <details className="minecheck">
              <summary><strong>Check yourself:</strong> {pg.q.q}</summary>
              <ol>{pg.q.o.map((o, i) => <li key={i} className={i === pg.q.a ? "ok" : ""}>{o}</li>)}</ol>
              <p>{pg.q.w}</p>
            </details>
          )}
          <div className="stepnav">
            {pi > 0 ? <button className="btn ghost" onClick={() => go(`x${li}p${pi - 1}`)}>Back</button> : <button className="btn ghost" onClick={() => go("home")}>Course home</button>}
            {pi + 1 < l.pg.length ? <button className="btn red" onClick={() => go(`x${li}p${pi + 1}`)}>Next part</button> : <button className="btn red" onClick={() => go("home")}>Done</button>}
          </div>
        </>
      );
    }
  } else if (cur.startsWith("t")) {
    const mi = Number(cur.slice(1));
    const m = C[mi];
    if (guest) {
      main = (
        <>
          <div className="crumbs">Module {mi} · {m.t}</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,42px)" }}>Module {mi} unit test</h1>
          {winOffer("end")}
          {saveCard("Or create your free account to take the test")}
          <p className="small">Tests are graded and saved on your account, so you can earn your certificate later.</p>
        </>
      );
    } else if (!unlocked(mi) || (!modDone(mi) && !data.admin)) {
      main = <p>Finish every page in Module {mi} to unlock its unit test.</p>;
    } else if (graded) {
      const next = mi + 1 < C.length;
      main = (
        <>
          <div className="crumbs">Module {mi} · {m.t}</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,42px)" }}>Module {mi} unit test</h1>
          <div className={`banner ${graded.passed ? "pass" : "fail"}`}>
            <div className="res">{graded.score}%</div>
            <strong>{graded.passed ? "Passed." : "Not yet."}</strong> {graded.right} of {graded.total} correct.{" "}
            {graded.passed ? (next ? (C[mi + 1].locked ? `That's everything in your ${starter ? "Starter plan" : "free module"}.` : `Module ${mi + 1} is unlocked.`) : "You have completed every module.") : `You need ${SITE.passPct}% to unlock the next module. Review the lessons behind the questions marked incorrect; you can retake the test in ${SITE.retakeMinutes} minutes.`}
          </div>
          {m.x.map((q, i) => {
            const good = !graded.wrong[i];
            return (
              <div className="tq" key={i}>
                <h3>{i + 1}. {q.q}</h3>
                <div className="small" style={{ color: good ? "var(--ok)" : "var(--redink)" }}>
                  {good ? "Correct" : `Incorrect · Your answer: ${q.o[testAns[i]] ?? "—"}`}
                  {graded.correct && !good ? ` · Answer: ${q.o[graded.correct[i]]}` : ""}
                </div>
              </div>
            );
          })}
          {graded.passed && next && C[mi + 1].locked && offer("lock")}
          <div className="pager">
            <button className="btn ghost" onClick={() => { setGraded(null); setTestAns({}); window.scrollTo({ top: 0 }); }}>Retake test</button>
            {graded.passed
              ? next && C[mi + 1].locked
                ? <span />
                : next
                ? <button className="btn red" onClick={() => go(`m${mi + 1}c0p0`)}>Start Module {mi + 1}</button>
                : <Link className="btn red" href="/certificate">Get your certificate</Link>
              : <button className="btn" onClick={() => go(`m${mi}c0p0`)}>Review Module {mi}</button>}
          </div>
        </>
      );
    } else {
      const n = Object.keys(testAns).length;
      main = (
        <>
          <div className="crumbs">Module {mi} · {m.t}</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,42px)" }}>Module {mi} unit test</h1>
          <p style={{ color: "var(--mute)" }}>{m.x.length} questions · pass mark {SITE.passPct}% · {SITE.retakeMinutes}-minute wait after a failed attempt</p>
          {m.x.map((q, qi) => (
            <div className="tq" key={qi}>
              <h3>{qi + 1}. {q.q}</h3>
              {order(q.o.length, hash(cur + qi + (R[mi]?.best ?? 0))).map((o) => (
                <button key={o} className={`opt ${testAns[qi] === o ? "sel" : ""}`} onClick={() => setTestAns((a) => ({ ...a, [qi]: o }))}>{q.o[o]}</button>
              ))}
            </div>
          ))}
          <div className="pager">
            <span className="small">{n} of {m.x.length} answered</span>
            <button className="btn red" disabled={n < m.x.length || busy} onClick={() => submitTest(mi)}>{busy ? "Grading…" : "Submit test"}</button>
          </div>
        </>
      );
    }
  } else {
    const k = Math.max(0, pages.findIndex((p) => p.id === cur));
    const P = pages[k];
    const m = C[P.mi];
    if (m.locked) {
      main = (
        <>
          <div className="crumbs">Module {P.mi} · {m.t}</div>
          {offer("lock")}
        </>
      );
    } else if (!unlocked(P.mi)) {
      main = <div className="lockcard"><h2>Module {P.mi} is locked</h2><p>Pass the Module {P.mi - 1} unit test with {SITE.passPct}% or higher to unlock it.</p><button className="btn" onClick={() => go(`t${P.mi - 1}`)}>Go to the Module {P.mi - 1} test</button></div>;
    } else {
      const c = m.ch[P.ci];
      const p = c.pg[P.pi];
      const solved = !!prog.done[P.id];
      const next = pages[k + 1];
      const last = !next || next.mi !== P.mi;
      const full = prog.view === "full" || lessonSteps.length < 2;
      const S = lessonSteps;
      const si = Math.min(step, Math.max(0, S.length - 1));
      const st = S[si];
      const atWrap = full || st?.kind === "wrap";
      const lessonNo = m.ch.slice(0, P.ci).reduce((n, c) => n + c.pg.length, 0) + P.pi + 1;
      const fix = (h: string) => h.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, "</table></div>");
      // Tap an exercise or checklist item to tick it off.
      const tick = (e: React.MouseEvent) => {
        const li = (e.target as HTMLElement).closest(".exercise li, .checklist li");
        if (li && !(e.target as HTMLElement).closest("a,code,button")) li.classList.toggle("ticked");
      };
      const toStep = (n: number) => { setStep(n); window.scrollTo({ top: 0, behavior: "smooth" }); };
      const check = (
        <div className="check">
          <h3>Quick check</h3>
          <div style={{ fontWeight: 600 }}>{p.q.q}</div>
          {order(p.q.o.length, hash(P.id + (miss?.id === P.id ? miss.n : 0))).map((i) => {
            const cls = solved ? (i === p.q.a ? "right" : "") : "";
            return (
              <button key={i} className={`opt ${cls}`} disabled={solved || (miss?.id === P.id && miss.locked)}
                onClick={() => {
                  if (i === p.q.a) {
                    setMiss(null);
                    setProg((s) => ({ ...s, ans: { ...s.ans, [P.id]: i }, done: { ...s.done, [P.id]: true } }));
                  } else {
                    const n = (miss?.id === P.id ? miss.n : 0) + 1;
                    setMiss({ id: P.id, n, locked: true });
                    setTimeout(() => setMiss((m) => (m && m.id === P.id && m.n === n ? { ...m, locked: false } : m)), 3000);
                  }
                }}>
                {p.q.o[i]}
              </button>
            );
          })}
          {solved && <div className="why"><strong>Correct.</strong> {p.q.w}</div>}
          {!solved && miss?.id === P.id && (
            <div className="why miss"><strong>Not quite.</strong> {p.q.w} {miss.locked ? "Read that, then pick again in a moment." : "Now pick the answer that matches."}</div>
          )}
        </div>
      );
      main = (
        <>
          <div className="crumbs">Module {P.mi} · {m.t} · Chapter {P.ci + 1}: {c.t}</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,42px)" }}>{p.t}</h1>
          <div className="lessonmeta">
            <span>Lesson {lessonNo} of {m.ch.reduce((n, c) => n + c.pg.length, 0)}</span>
            {!full && <span>Step {si + 1} of {S.length}</span>}
            {lessonSteps.length > 1 && (
              <button className="linkbtn viewtoggle" onClick={() => { setProg((s) => ({ ...s, view: full ? "guided" : "full" })); setStep(0); }}>
                {full ? "Go step by step" : "Show the whole lesson"}
              </button>
            )}
          </div>
          {!full && (
            <nav className="stepbar" aria-label="Lesson steps">
              {S.map((x, i) => (
                <button key={i} className={`sb ${i === si ? "on" : i < si ? "past" : ""}`} onClick={() => toStep(i)} aria-current={i === si} title={x.title}>
                  <i /><span>{x.kind === "do" ? "Do it" : x.kind === "wrap" ? "Check" : x.kind === "intro" ? "Start" : `Part ${S.slice(0, i + 1).filter((y) => y.kind === "read").length}`}</span>
                </button>
              ))}
            </nav>
          )}
          {P.ci === 0 && P.pi === 0 && (full || si === 0) && (
            <div className="modintro">
              <h3>In this module</h3>
              <ol>{m.ch.flatMap((c) => c.pg.map((pg) => <li key={pg.t}>{pg.t}</li>))}<li>Unit test ({SITE.passPct}% to pass)</li></ol>
            </div>
          )}
          {full ? (
            <div className="body" onClick={tick} dangerouslySetInnerHTML={{ __html: fix(p.b) }} />
          ) : (
            <section className={`stepcard k-${st.kind}`} key={`${P.id}-${si}`}>
              {st.kind === "do" && <p className="stephint">Your turn. Do each item on your computer, then tap it to tick it off.</p>}
              {st.kind === "wrap" && <p className="stephint">{st.html ? "Here's what to remember. Then answer one question to finish the lesson." : "Answer one question to finish the lesson."}</p>}
              {st.html && <div className="body" onClick={tick} dangerouslySetInnerHTML={{ __html: fix(st.html) }} />}
            </section>
          )}
          {atWrap && check}
          {!atWrap && (
            <div className="stepnav">
              {si > 0 ? <button className="btn ghost" onClick={() => toStep(si - 1)}>Back</button> : <span />}
              <button className="btn red" onClick={() => toStep(si + 1)}>
                {st.kind === "do" ? "I did it, next" : S[si + 1]?.kind === "wrap" ? "Finish the lesson" : "Next"}
              </button>
            </div>
          )}
          {!atWrap && <button className="linkbtn stuck" onClick={() => setTutorAsk((n) => n + 1)}>Stuck on this step? Ask the tutor</button>}
          {atWrap && (
            <div className="pager">
              {!full && si > 0 ? <button className="btn ghost" onClick={() => toStep(si - 1)}>Back</button>
                : k > 0 ? <button className="btn ghost" onClick={() => go(pages[k - 1].id)}>Previous lesson</button> : <span />}
              {last
                ? <button className="btn red" disabled={!solved} onClick={() => go(`t${P.mi}`)}>Take the Module {P.mi} unit test</button>
                : <button className="btn red" disabled={!solved} onClick={() => go(next.id)}>Next lesson</button>}
            </div>
          )}
          {atWrap && !solved && <p className="small">Answer the question correctly to continue.</p>}
          {atWrap && solved && k === 0 && winOffer("win")}
          {atWrap && solved && guest && last && P.mi === 0 && k !== 0 && winOffer("end")}
          {guest && atWrap && solved && saveCard("Nice work. Save your progress so you don't lose it")}
          <Tutor lesson={P.id} title={p.t} guest={guest} openSignal={tutorAsk} />
        </>
      );
    }
  }

  return (
    <>
      <Header pct={pct} guest={guest} />
      <div className="learn">
        <aside className={`nav ${navOpen ? "open" : ""}`} aria-label="Course modules">
          <button className="pg homebtn" aria-current={cur === "home"} onClick={() => go("home")}>Course home</button>
          {mine.map((l, li) => (
            <details key={`x${li}`} open={cur.startsWith(`x${li}p`)}>
              <summary><span className="st cur">★</span><span>{l.t}</span><span className="lock">For you</span></summary>
              {l.pg.map((pg, pi) => (
                <button key={pi} className="pg" aria-current={cur === `x${li}p${pi}`} onClick={() => go(`x${li}p${pi}`)}>{pg.t}</button>
              ))}
            </details>
          ))}
          {C.map((m, i) => {
            const open = cur.startsWith(`m${i}c`) || cur === `t${i}`;
            return (
              <details key={i} open={open}>
                <summary>
                  <span className={`st ${passed(i) ? "done" : open ? "cur" : ""}`}>{passed(i) ? "✓" : i}</span>
                  <span>{m.t}</span>
                  {!unlocked(i) && <span className="lock">{m.locked ? lockWord : "Locked"}</span>}
                </summary>
                {m.ch.map((c, ci) => (
                  <div key={ci}>
                    <div className="chap">Chapter {ci + 1}: {c.t}</div>
                    {c.pg.map((p, pi) => {
                      const id = `m${i}c${ci}p${pi}`;
                      return (
                        <button key={id} className="pg" aria-current={cur === id} disabled={!unlocked(i) && !m.locked} onClick={() => go(id)}>
                          <span className={`d ${prog.done[id] ? "on" : ""}`} />{p.t}
                        </button>
                      );
                    })}
                  </div>
                ))}
                <button className="pg" aria-current={cur === `t${i}`} disabled={!unlocked(i) || (!modDone(i) && !data.admin)} onClick={() => go(`t${i}`)}>
                  <span className={`d ${passed(i) ? "on" : ""}`} /><strong>Unit test</strong>
                  {R[i] && <span className="lock">Best {R[i].best}%</span>}
                </button>
              </details>
            );
          })}
        </aside>
        <main className={`main ${data.admin ? "admin" : ""}`}>
          <button className="btn ghost navtoggle" onClick={() => setNavOpen(!navOpen)}>Course menu</button>
          {msg && <p className="err" role="alert">{msg}</p>}
          {main}
        </main>
        <aside className="panel" aria-label="Course progress">
          <div className="sticky">
            <svg className="ring" viewBox="0 0 150 150" role="img" aria-label={`${pct}% complete`}>
              <defs><linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fa6ff" /><stop offset=".55" stopColor="#b9a8ff" /><stop offset="1" stopColor="#9fe3c4" /></linearGradient></defs>
              <circle cx="75" cy="75" r="62" fill="none" stroke="rgba(12,13,16,.07)" strokeWidth="12" />
              <circle cx="75" cy="75" r="62" fill="none" stroke="url(#ringg)" strokeWidth="12" strokeLinecap={pct > 0 ? "round" : "butt"} strokeDasharray="389.6" strokeDashoffset={(389.6 * (1 - pct / 100)).toFixed(1)} transform="rotate(-90 75 75)" style={{ transition: "stroke-dashoffset .5s" }} />
              <text x="75" y="82" textAnchor="middle" fontFamily="Geist, Inter, system-ui, sans-serif" fontWeight="500" fontSize="30" fill="var(--ink)">{pct}%</text>
            </svg>
            <div>
              <div className="lbl">{complete ? "Course complete" : `${pct}% of the course complete`}</div>
              <div className="small">Lesson pages</div><div className="meter"><i style={{ width: `${(doneCount / pages.length) * 100}%` }} /></div>
              <div className="small">Unit tests passed</div><div className="meter"><i style={{ width: `${(testCount / C.length) * 100}%` }} /></div>
              <div className="mstat">
                <div><span>Pages</span><b>{doneCount} of {pages.length}</b></div>
                <div><span>Unit tests</span><b>{testCount} of {C.length}</b></div>
                {C.map((_, i) => (
                  <div key={i}><span>Module {i}</span>
                    {passed(i) ? <b className="p">Passed {R[i].best}%</b> : unlocked(i) ? <b>{R[i] ? `Best ${R[i].best}%` : pages.some((p) => p.mi === i && prog.done[p.id]) ? "In progress" : "Not started"}</b> : <b className="l">{C[i].locked ? lockWord : "Locked"}</b>}
                  </div>
                ))}
              </div>
              {complete ? <Link className="btn red" href="/certificate" style={{ width: "100%" }}>View your certificate</Link>
                : starter ? <button className="btn red" style={{ width: "100%" }} disabled={busy} onClick={() => enroll("full")}>Upgrade for {SITE.upgradePrice}</button>
                : !data.enrolled ? <button className="btn red" style={{ width: "100%" }} disabled={busy} onClick={() => enroll("full")}>Enroll to unlock everything</button>
                : <div className="small">Pass all {C.length} unit tests to earn your certificate.</div>}
              <div style={{ marginTop: 14 }}>
                {data.enrolled && <><Link className="linkbtn" href="/resources">Resource packs</Link><br /></>}
                {data.admin && <><Link className="linkbtn" href="/admin">Admin dashboard</Link><br /></>}
                {guest ? <><Link className="linkbtn" href="/login">Create a free account</Link><br /><Link className="linkbtn" href="/login?mode=login">Log in</Link></>
                  : <button className="linkbtn" onClick={async () => { await sb()?.auth.signOut(); router.push("/"); }}>Log out</button>}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
