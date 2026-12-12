export default function Certificate({ name, date, id }: { name: string; date?: string; id: string }) {
  const d = date ? new Date(date + "T12:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "Date of completion";
  return (
    <div className="cert">
      <div className="seal">
        <svg width="34" height="34" viewBox="0 0 16 16"><path d="M3 13 L8 3 L13 13 L8 10Z" fill="#fff" /></svg>
      </div>
      <div className="org">AI BUILDER ACADEMY</div>
      <h2>Certificate of Completion</h2>
      <div>This certifies that</div>
      <div className="nm">{name || "Your name"}</div>
      <p>
        By our standards, you have been certified in software development with AI from AI Builder Academy, having completed all 11
        modules and passed every unit test with a score of 75% or higher.
      </p>
      <div className="certfine">Issued by AI Builder Academy, an independent course provider. Not an accredited degree or license.</div>
      <div className="meta">
        <span>Issued {d}</span>
        <span>Certificate ID {id}</span>
      </div>
    </div>
  );
}
