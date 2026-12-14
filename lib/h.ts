// Small helpers for writing lessons as clean, consistent HTML.
// Lesson HTML is written by us (never by users), so it is trusted.

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const lead = (x: string) => `<p class="lead">${x}</p>`;
export const p = (...xs: string[]) => xs.map((x) => `<p>${x}</p>`).join("");
export const h = (x: string) => `<h2>${x}</h2>`;
export const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
export const steps = (items: string[]) => `<ol class="steps">${items.map((i) => `<li>${i}</li>`).join("")}</ol>`;
export const code = (s: string, label?: string) =>
  `<div class="codeblock">${label ? `<div class="codelabel">${esc(label)}</div>` : ""}<pre><code>${esc(s)}</code></pre></div>`;
export const tip = (x: string, title = "Tip") => `<aside class="callout tip"><strong>${title}</strong><div>${x}</div></aside>`;
export const warn = (x: string, title = "Watch out") => `<aside class="callout warn"><strong>${title}</strong><div>${x}</div></aside>`;
// Callout for students under 18, who use Claude through GitHub Copilot instead of Claude Code.
export const teen = (x: string) => `<aside class="callout teen"><strong>Under 18? Using GitHub Copilot</strong><div>${x}</div></aside>`;
export const note = (x: string, title = "Good to know") => `<aside class="callout note"><strong>${title}</strong><div>${x}</div></aside>`;
export const example = (x: string, title = "Example") => `<aside class="callout example"><strong>${title}</strong><div>${x}</div></aside>`;
export const table = (head: string[], rows: string[][]) =>
  `<table><thead><tr>${head.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;
export const mistakes = (pairs: [string, string][]) =>
  `<aside class="callout mistakes"><strong>Common mistakes</strong><ul>${pairs
    .map(([m, fix]) => `<li><b>${m}</b> ${fix}</li>`)
    .join("")}</ul></aside>`;
export const takeaways = (items: string[]) =>
  `<aside class="takeaways"><strong>Key takeaways</strong><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul></aside>`;

// Screenshot slot: shows a dashed placeholder to admins only until an image is added.
// Placeholder for a screenshot not taken yet: renders nothing for students (list in Screenshots-to-take.md).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const shot = (caption: string) => "";
// Simple step diagram: boxes joined by arrows; wraps to a vertical stack on phones. loop=true adds a "repeat" marker.
export const flow = (steps: [string, string?][], caption: string, loop: boolean | string = false) =>
  `<figure class="flow"><div class="flowrow${steps.length > 4 ? " many" : ""}">${steps
    .map(([t, d], i) => `${i ? '<span class="flowarrow" aria-hidden="true">→</span>' : ""}<div class="flowbox"><b>${t}</b>${d ? `<span>${d}</span>` : ""}</div>`)
    .join("")}${loop ? `<span class="flowarrow" aria-hidden="true">↺</span><div class="flowloop">${typeof loop === "string" ? loop : "Repeat until it works"}</div>` : ""}</div><figcaption>${caption}</figcaption></figure>`;
// Real screenshot: put the file in public/lessons/ and swap shot("…") for img("file.png", "…").
export const img = (file: string, caption: string) =>
  `<figure><img src="/lessons/${file}" alt="${caption.replace(/"/g, "&quot;")}" loading="lazy"><figcaption>${caption}</figcaption></figure>`;
// Video: paste the YouTube or Vimeo embed URL.
export const video = (src: string, title: string) =>
  `<div class="video"><iframe src="${src}" title="${title.replace(/"/g, "&quot;")}" allowfullscreen loading="lazy"></iframe></div>`;

// Walkthrough video hosted with the site: file in public/videos/ (poster image with the same name, .jpg).
export const clip = (name: string, title: string) =>
  `<figure class="clip"><video controls playsinline preload="none" poster="/videos/${name}.jpg" aria-label="${title.replace(/"/g, "&quot;")}"><source src="/videos/${name}.mp4" type="video/mp4"></video><figcaption>Watch: ${title} (about 1 minute, captions built in)</figcaption></figure>`;

export const join = (...parts: string[]) => parts.join("");

// "In this lesson you'll…" learning goals, shown under the lead.
export const goals = (items: string[]) =>
  `<aside class="goals"><strong>In this lesson you'll</strong><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul></aside>`;
// Hands-on exercise with numbered steps.
export const exercise = (title: string, items: string[], time?: string) =>
  `<section class="exercise"><div class="exhead"><strong>Do it now: ${title}</strong>${time ? `<span>${time}</span>` : ""}</div><ol>${items.map((i) => `<li>${i}</li>`).join("")}</ol></section>`;
// "Check your work" list of observable results.
export const checklist = (items: string[]) =>
  `<aside class="checklist"><strong>Check your work</strong><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul></aside>`;

// A filled-in example document (spec, bug log, report...): shown as a paper-style card.
export const doc = (title: string, body: string) =>
  `<figure class="doc"><div class="dochead"><span>Example</span>${title}</div><div class="docbody">${body}</div></figure>`;
