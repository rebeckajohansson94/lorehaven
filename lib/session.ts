import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// gets the current session from Better Auth, or null if nobody is signed in. used by both the server pages and the server actions.
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}
