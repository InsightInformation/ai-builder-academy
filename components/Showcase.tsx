import { PROOF } from "@/lib/proof";

// Ad landing showcase: live products built with AI, a look inside the course, and what buyers can do by the end.
// Capability claims only: no promise of what any buyer will earn.

const SCREENS = [
  { img: "/showcase/lesson1.jpg", tag: "Lesson 1", t: "Build your first app in 5 minutes" },
  { img: "/showcase/m3.jpg", tag: "Module 3", t: "Talk to AI like an engineer" },
  { img: "/showcase/payments.jpg", tag: "Module 7", t: "Take live payments with Stripe" },
  { img: "/showcase/m8.jpg", tag: "Module 8", t: "Put AI features inside your app" },
];

const CLIPS = [
  { src: "/showcase/clip-page.mp4", poster: "/showcase/clip-page.jpg", t: "Your first page goes live", s: "Prompt in, real website out. Module 0." },
  { src: "/showcase/clip-deploy.mp4", poster: "/showcase/clip-deploy.jpg", t: "Your app gets a real link", s: "Deployed in about 20 seconds. Module 4." },
  { src: "/showcase/clip-pay.mp4", poster: "/showcase/clip-pay.jpg", t: "Your app takes payments", s: "Stripe checkout, set up safely. Module 7." },
];

const CAN = [
  "Tell AI agents exactly what to build, and check what they wrote",
  "Put a website or app live on the internet with your own link",
  "Add sign-ups, logins and a database",
  "Take real payments with Stripe",
  "Add AI features people expect, like summaries and smart replies",
  "Fix errors calmly instead of starting over",
  "Launch your own idea and get your first users",
];

export default function Showcase({ video = true }: { video?: boolean }) {
  return (
    <>
      <section className="sc-built">
        <div className="sc-in">
          <h2>Built with AI agents.</h2>
          <p>These are live products, built with the same method this course teaches, step by step.</p>
        </div>
        <div className="sc-sites" role="list">
          {PROOF.map((x) => (
            <figure key={x.name} role="listitem" className="sc-site">
              <div className="sc-bar" aria-hidden="true"><i /><i /><i /><span>{x.name}</span><em>Live</em></div>
              <img src={x.img} alt={`Screenshot of ${x.name}, a live product`} loading="lazy" width={900} height={562} />
              <figcaption><b>{x.name}</b><span>{x.what}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="sc-block">
        <h2>See exactly what you&apos;ll build.</h2>
        <p>Every lesson shows you what to type, what you should see, and how to check it. These clips are from the course.</p>
        <div className="sc-clips">
          {CLIPS.map((c) => (
            <figure key={c.src} className="sc-clip">
              <video src={c.src} poster={c.poster} autoPlay muted loop playsInline preload="none" aria-label={c.t} />
              <figcaption><b>{c.t}</b><span>{c.s}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="sc-block sc-inside">
        <h2>Inside the course.</h2>
        <p>Short lessons, clear steps, an AI tutor on every page, and a quick test at the end of each module.</p>
        {video && (
          <figure className="sc-video">
            <video controls playsInline preload="none" poster="/videos/welcome.jpg" aria-label="A 55-second look at what you'll learn">
              <source src="/videos/welcome.mp4" type="video/mp4" />
            </video>
            <figcaption>A 55-second look at what you&apos;ll learn</figcaption>
          </figure>
        )}
        <div className="sc-screens" role="list">
          {SCREENS.map((s) => (
            <figure key={s.img} role="listitem" className="sc-screen">
              <img src={s.img} alt={`${s.tag}: ${s.t}`} loading="lazy" width={1200} height={750} />
              <figcaption><span>{s.tag}</span><b>{s.t}</b></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="sc-block">
        <h2>By the end, you can:</h2>
        <ul className="sc-can">
          {CAN.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </section>
    </>
  );
}
