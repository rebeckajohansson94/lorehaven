import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// gets the current session from Better Auth, or null if nobody is signed in. the session cookie comes with the request headers. used by the server pages to show the right content.
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

// returns the signed in user's id, and stops with an error if nobody is signed in. used by every server action, since Next.js recommends checking the session inside each one.
export async function getSignedInUserId(): Promise<string> {
  const session = await getSession();

  if (!session) {
    throw new Error("Not signed in");
  }

  return session.user.id;
}
