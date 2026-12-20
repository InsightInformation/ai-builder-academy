import "server-only";
import { admin } from "./server";

export type PublicReview = { id: string; rating: number; body: string; name: string; progress: number; purchased: boolean; knowsFounder: boolean; date: string };

// Approved reviews the students agreed to share. Never throws: an empty list just hides the section.
export async function approvedReviews(limit = 12): Promise<PublicReview[]> {
  try {
    const { data } = await admin().from("reviews").select("id,rating,body,display_name,progress_pct,purchased,knows_founder,created_at")
      .eq("status", "approved").eq("consent", true).order("created_at", { ascending: false }).limit(limit);
    return (data || []).map((r) => ({ id: r.id, rating: r.rating, body: r.body, name: r.display_name, progress: r.progress_pct, purchased: r.purchased, knowsFounder: r.knows_founder, date: r.created_at }));
  } catch { return []; }
}
