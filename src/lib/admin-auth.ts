import { createHash } from "crypto";
import { cookies } from "next/headers";

/* Minimal demo auth for /admin. Replace with Auth.js for production. */

export const ADMIN_COOKIE = "admin_session";

function adminPassword() {
  return process.env.ADMIN_PASSWORD || "technova-admin";
}

export function sessionToken() {
  return createHash("sha256").update(`${adminPassword()}::technova-admin-session`).digest("hex");
}

export async function isAdmin() {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === sessionToken();
}
