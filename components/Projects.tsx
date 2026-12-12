const P = [
  { n: "01", t: "Your first live page", d: "A landing page for your idea, published to the internet in under an hour.", tag: "Module 0" },
  { n: "02", t: "A personal tool", d: "A budget tracker or tool of your choice, built from a spec and deployed with auto-updates.", tag: "Module 4" },
  { n: "03", t: "An app with accounts", d: "Sign-up, login and a real database, with each user's data kept private.", tag: "Module 5" },
  { n: "04", t: "An app that takes payments", d: "Stripe checkout that unlocks paid features the right way, via webhooks.", tag: "Module 7" },
  { n: "05", t: "An AI-powered tool", d: "AI features inside your own app, plus scheduled automations that run while you sleep.", tag: "Module 8" },
];

export default function Projects() {
  return (
    <div className="band projects"><div className="wrap">
      <h2>Five real projects. Then your own.</h2>
      <p style={{ color: "var(--mute)", maxWidth: "42em" }}>Every project is live on the internet with a link you can share. The capstone puts it all together around your own idea.</p>
      <div className="pgrid">
        {P.map((p) => (
          <div className="pcardsm" key={p.n}>
            <div className="pnum">{p.n}</div>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
            <span className="ptag">{p.tag}</span>
          </div>
        ))}
        <div className="pcardsm capstone">
          <div className="pnum">★</div>
          <h3>Capstone: your idea, launched</h3>
          <p>A real product with a landing page, pricing and your first sign-ups.</p>
          <span className="ptag">Module 10</span>
        </div>
      </div>
    </div></div>
  );
}
