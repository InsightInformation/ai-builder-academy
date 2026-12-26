"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SALE, saleActive } from "@/lib/sale";

// Site-wide strip for the New Year launch sale. Checks the clock in the browser, so it disappears at the deadline on its own.
export default function SaleBanner() {
  const path = usePathname() || "";
  const [on, setOn] = useState(false);
  useEffect(() => setOn(saleActive()), []);
  if (!on || /^\/(admin|learn|paid|login|global)/.test(path)) return null;
  return (
    <div className="salebar">
      <span><strong>{SALE.name}:</strong> the full course is {SALE.full} (normally $97) until {SALE.endsLabel}. 30-day money-back guarantee.</span>
      <Link href="/free">Start free →</Link>
    </div>
  );
}
