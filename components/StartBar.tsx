"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// Bottom bar that slides in once the first screen (and its big button) has scrolled away.
export default function StartBar({ href }: { href: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.75);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`st-bar ${show ? "on" : ""}`} aria-hidden={!show}>
      <span>Module 0 is free</span>
      <Link href={href} tabIndex={show ? 0 : -1}>Start now</Link>
    </div>
  );
}
