// Splits a lesson's HTML into short, guided steps (runs in the browser).
// A new step starts at each section heading and at each "Do it now" exercise.
// Takeaways and common mistakes move to the last step, next to the knowledge check.
export type Step = { title: string; html: string; kind: "intro" | "read" | "do" | "wrap" };

export function splitLesson(html: string): Step[] {
  if (typeof window === "undefined") return [{ title: "Lesson", html, kind: "read" }];
  const root = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html").body.firstElementChild!;
  const steps: Step[] = [];
  let cur: Step = { title: "Overview", html: "", kind: "intro" };
  const wrap: string[] = [];
  const push = () => { if (cur.html.trim()) steps.push(cur); };
  for (const el of Array.from(root.children)) {
    const cls = el.classList;
    if (cls.contains("takeaways") || cls.contains("mistakes")) { wrap.push(el.outerHTML); continue; }
    if (el.tagName === "H2") {
      push();
      cur = { title: el.textContent || "Next", html: el.outerHTML, kind: "read" };
      continue;
    }
    if (el.tagName === "SECTION" && cls.contains("exercise")) {
      push();
      cur = { title: "Do it now", html: el.outerHTML, kind: "do" };
      continue;
    }
    // Text after an exercise (other than its checklist and short notes) starts a fresh reading step.
    if (cur.kind === "do" && !cls.contains("checklist") && !cls.contains("callout")) {
      push();
      cur = { title: "Keep going", html: "", kind: "read" };
    }
    cur.html += el.outerHTML;
  }
  push();
  // Merge tiny steps into the one before so nothing feels empty.
  const merged: Step[] = [];
  for (const s of steps) {
    const text = s.html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
    const prev = merged[merged.length - 1];
    if (prev && s.kind === "read" && prev.kind === "read" && text < 45) prev.html += s.html;
    else merged.push({ ...s });
  }
  merged.push({ title: "Wrap up", html: wrap.join(""), kind: "wrap" });
  return merged;
}
