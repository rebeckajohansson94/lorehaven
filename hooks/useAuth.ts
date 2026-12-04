// sign in, sign out and the current user, through Better Auth in the browser.

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export function useAuth() {
  const router = useRouter();

  // session is null when nobody is signed in. isPending is true while Better Auth is still checking.
  const { data: session, isPending } = authClient.useSession();

  // sends the user to Google, and back to the home page after signing in.
  async function signInWithGoogle() {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  }

  // refresh loads the page again from the server, so content that is only for signed in users disappears right away.
  async function signOut() {
    await authClient.signOut();
    router.refresh();
  }

  return {
    user: session?.user ?? null,
    isPending,
    signInWithGoogle,
    signOut,
  };
}
