import "server-only";
import { createHmac } from "crypto";

// Signature for one-click unsubscribe links in reminder emails.
export const unsubSig = (uid: string) =>
  createHmac("sha256", "aiba-unsubscribe").update(`${uid}.${process.env.SUPABASE_SERVICE_ROLE_KEY || ""}`).digest("hex").slice(0, 32);
