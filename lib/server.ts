import "server-only";
import { createClient, SupabaseClient, User } from "@supabase/supabase-js";
import M from "./content";
import type { PublicModule } from "./types";

export const PASS = 0.75;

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

export async function isEnrolled(user: User): Promise<boolean> {
  if (isAdmin(user)) return true;
  const { data } = await admin().from("enrollments").select("paid").eq("user_id", user.id).maybeSingle();
  return !!data?.paid;
}

// Course for the browser: Module 0 is free; the rest is locked until enrolled.
// Unit-test answers are never sent.
export function publicCourse(enrolled: boolean): PublicModule[] {
  return M.map((m, i) => {
    const locked = i > 0 && !enrolled;
    return {
      t: m.t,
      s: m.s,
      locked,
      ch: locked ? m.ch.map((c) => ({ t: c.t, pg: c.pg.map((p) => ({ t: p.t, b: "", q: { q: "", o: [], a: 0, w: "" } })) })) : m.ch,
      x: locked ? [] : m.x.map((q) => ({ q: q.q, o: q.o })),
    };
  });
}

export { M };
