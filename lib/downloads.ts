// Course files students can download. Files live in private/materials (not public).
export type Download = { file: string; title: string; module: string; desc: string; free?: boolean };

export const DOWNLOADS: Download[] = [
  { file: "module-00-first-page.zip", title: "Your first landing page", module: "Module 0", desc: "A finished example landing page to compare with yours.", free: true },
  { file: "project-1-budget-tracker.zip", title: "Project 1: Budget Tracker", module: "Module 4", desc: "Starter (spec + rules file) and the complete reference app." },
  { file: "project-2-bookings.zip", title: "Project 2: Bookings with accounts", module: "Module 5", desc: "Starter and finished app with Supabase logins, database and RLS." },
  { file: "module-06-debugging-lab.zip", title: "Debugging lab", module: "Module 6", desc: "The broken Budget Tracker with 5 planted bugs and a bug log." },
];
