import type { ReactNode } from "react";

// Renders guide blocks: "## Heading", "- item" lists, "1. item" numbered lists, paragraphs.
export default function GuideBody({ body }: { body: string[] }) {
  const out: ReactNode[] = [];
  let i = 0;
  while (i < body.length) {
    const b = body[i];
    if (b.startsWith("## ")) { out.push(<h2 key={i}>{b.slice(3)}</h2>); i++; continue; }
    const ul = b.startsWith("- "), ol = /^\d+\. /.test(b);
    if (ul || ol) {
      const items: string[] = [];
      while (i < body.length && (ul ? body[i].startsWith("- ") : /^\d+\. /.test(body[i]))) { items.push(body[i].replace(ul ? /^- / : /^\d+\. /, "")); i++; }
      const lis = items.map((t, k) => <li key={k}>{t}</li>);
      out.push(ul ? <ul key={`u${i}`}>{lis}</ul> : <ol key={`o${i}`}>{lis}</ol>);
      continue;
    }
    out.push(<p key={i}>{b}</p>); i++;
  }
  return <>{out}</>;
}
