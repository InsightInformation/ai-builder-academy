"use client";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

let c: SupabaseClient | null = null;

export function sb(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || url.includes("your-project")) return null;
  if (!c) c = createClient(url, key);
  return c;
}

// Calls one of our API routes as the logged-in user.
export async function api<T>(path: string, body?: unknown): Promise<T> {
  const client = sb();
  const token = client ? (await client.auth.getSession()).data.session?.access_token : undefined;
  const res = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || `Request failed (${res.status})`);
  return json as T;
}
