"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { sb } from "@/lib/client";

// Email confirmation links can land on any page with login tokens in the URL.
// This picks the login up anywhere and sends the student to the course.
export default function AuthRedirect() {
  const router = useRouter();
  const path = usePathname();
  useEffect(() => {
    const hasTokens = /access_token=|refresh_token=/.test(window.location.hash) || new URLSearchParams(window.location.search).has("code");
    const client = sb();
    if (!client) return;
    if (hasTokens) {
      client.auth.getSession().then(({ data }) => {
        if (data.session) {
          history.replaceState(null, "", window.location.pathname);
          if (path !== "/learn" && path !== "/teacher") router.replace("/learn");
        }
      });
    }
  }, [router, path]);
  return null;
}
