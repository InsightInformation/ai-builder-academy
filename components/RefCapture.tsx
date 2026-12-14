"use client";
import { useEffect } from "react";

// Remembers a ?ref= code from a referral link for 30 days, so the purchase is credited to the person who shared it.
export const REF_KEY = "aiba_ref";
export function storedRef(): string | null {
  try {
    const r = JSON.parse(localStorage.getItem(REF_KEY) || "null") as { c: string; t: number } | null;
    return r && Date.now() - r.t < 30 * 864e5 ? r.c : null;
  } catch { return null; }
}
export default function RefCapture() {
  useEffect(() => {
    try {
      const c = new URLSearchParams(window.location.search).get("ref")?.toLowerCase();
      if (c && /^[a-z0-9]{4,24}$/.test(c)) localStorage.setItem(REF_KEY, JSON.stringify({ c, t: Date.now() }));
    } catch {}
  }, []);
  return null;
}
