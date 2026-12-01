import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export function useAuth() {
  // used to ask the server to load the page again after signing out.
  const router = useRouter();

  // gets the current session from Better Auth. session is null when no one is signed in, and isPending is true while Better Auth is still checking.
  const { data: session, isPending } = authClient.useSession();

  // sends the user to Google's sign in page. after signing in, Google sends the user back and Better Auth returns them to the home page.
  async function signInWithGoogle() {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  }

  // signs the user out and asks the server to load the page again, so content that is only for signed in users disappears right away.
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
