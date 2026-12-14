import "server-only";
import { randomInt } from "crypto";

// CLASS-XXXXXXXX: 8 characters, no look-alikes (0/O, 1/I/L).
const ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const newClassCode = () => "CLASS-" + Array.from({ length: 8 }, () => ABC[randomInt(ABC.length)]).join("");
export const validClassCode = (c: string) => /^CLASS-[A-HJ-NP-Z2-9]{8}$/.test(c);

export const REDEEM_MSG: Record<string, string> = {
  ok: "You're in. The full course is unlocked.",
  already: "This account already joined a class.",
  invalid: "That class code wasn't found. Check it with your teacher.",
  inactive: "That class code is no longer active. Ask your teacher for a new one.",
  expired: "That class code has expired. Ask your teacher for a new one.",
  full: "Every seat on that class code is taken. Ask your teacher to add seats.",
};
