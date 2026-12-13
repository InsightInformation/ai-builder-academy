import { QA } from "@/lib/faq";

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
