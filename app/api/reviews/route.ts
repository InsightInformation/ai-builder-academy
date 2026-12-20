import { NextResponse } from "next/server";
import { approvedReviews } from "@/lib/reviews";

// Public: approved student reviews for the sales pages. Cached for 5 minutes.
export const revalidate = 300;
export async function GET() {
  const reviews = await approvedReviews(12);
  const avg = reviews.length ? Math.round((reviews.reduce((a, r) => a + r.rating, 0) / reviews.length) * 10) / 10 : 0;
  return NextResponse.json({ reviews, count: reviews.length, avg });
}
