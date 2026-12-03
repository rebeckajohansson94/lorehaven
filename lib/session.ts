import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// returns the signed in user's id, and stops with an error if nobody is signed in. used by every server action, since Next.js recommends checking the session inside each one.
export async function getSignedInUserId(): Promise<string> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not signed in");
  }

  return session.user.id;
}
