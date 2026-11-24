import { authClient } from "@/lib/auth-client";

export function useAuth() {
  // gets the current session from Better Auth. session is null when no one is signed in, and isPending is true while Better Auth is still checking.
  const { data: session, isPending } = authClient.useSession();

  // sends the user to Google's sign in page. after signing in, Google sends the user back and Better Auth returns them to the home page.
  async function signInWithGoogle() {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  }

  // signs the user out. the session becomes null, so everything that uses useAuth updates by itself.
  async function signOut() {
    await authClient.signOut();
  }

  return {
    user: session?.user ?? null,
    isPending,
    signInWithGoogle,
    signOut,
  };
}
