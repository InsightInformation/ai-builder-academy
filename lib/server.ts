import "server-only";
import { createClient, SupabaseClient, User } from "@supabase/supabase-js";
import M from "./content";
import type { PublicModule } from "./types";

import { SITE } from "./config";
export const PASS = SITE.passPct / 100;

// Service-role client: bypasses RLS. Only ever used on the server.
export function admin(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase server keys are not set");
  return createClient(url, key, { auth: { persistSession: false } });
}

// Reads the "Authorization: Bearer <token>" header and returns the logged-in user.
export async function userFrom(req: Request): Promise<User | null> {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data, error } = await admin().auth.getUser(token);
  return error ? null : data.user;
}

export function isAdmin(user: User): boolean {
  const list = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  // Email must be confirmed, so nobody can claim an admin address they don't control.
  return !!user.email && !!(user.email_confirmed_at || user.confirmed_at) && list.includes(user.email.toLowerCase());
}

// Access levels: free = Module 0, starter ($20) = Modules 0–2, full ($97 or $20 + $77 upgrade) = everything.
export type Tier = "free" | "starter" | "full";
export const STARTER_MODULES = 3; // Modules 0, 1, 2
export const openModules = (tier: Tier) => (tier === "full" ? M.length : tier === "starter" ? STARTER_MODULES : 1);

export async function getTier(user: User): Promise<Tier> {
  if (isAdmin(user)) return "full";
  const db = admin();
  const { data, error } = await db.from("enrollments").select("paid,tier").eq("user_id", user.id).maybeSingle();
  if (error) {
    // Tier column not added yet: fall back to the original paid flag so paying students keep access.
    const { data: old } = await db.from("enrollments").select("paid").eq("user_id", user.id).maybeSingle();
    return old?.paid ? "full" : "free";
  }
  if (data?.paid) return "full";
  return data?.tier === "starter" ? "starter" : "free";
}

// Full access (all modules, downloads, resource packs, certificate).
export async function isEnrolled(user: User): Promise<boolean> {
  return (await getTier(user)) === "full";
}

// Course for the browser: modules beyond the student's tier are locked (titles only).
// Unit-test answers are never sent.
export function publicCourse(tier: Tier): PublicModule[] {
  const open = openModules(tier);
  return M.map((m, i) => {
    const locked = i >= open;
    return {
      t: m.t,
      s: m.s,
      locked,
      ch: locked ? m.ch.map((c) => ({ t: c.t, pg: c.pg.map((p) => ({ t: p.t, b: "", q: { q: "", o: [], a: 0, w: "" } })) })) : m.ch,
      x: locked ? [] : m.x.map((q) => ({ q: q.q, o: q.o })),
    };
  });
}

// Course progress for a student, same formula as the progress meter (a unit test counts as 3 pages).
export async function progressPct(userId: string): Promise<number> {
  const db = admin();
  const pages = M.reduce((n, m) => n + m.ch.reduce((k, c) => k + c.pg.length, 0), 0);
  const { data: row } = await db.from("progress").select("data").eq("user_id", userId).maybeSingle();
  // A page counts once it was opened or its knowledge check answered.
  const d = (row?.data ?? {}) as { done?: Record<string, true>; seen?: Record<string, true> };
  const done = new Set([...Object.keys(d.done ?? {}), ...Object.keys(d.seen ?? {})]).size;
  const { data: tests } = await db.from("test_results").select("passed").eq("user_id", userId);
  const passed = (tests || []).filter((t) => t.passed).length;
  return Math.round(((Math.min(done, pages) + passed * 3) / (pages + M.length * 3)) * 100);
}

export { M };
