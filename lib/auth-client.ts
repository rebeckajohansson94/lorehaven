import { createAuthClient } from "better-auth/react";

// lets components in the browser talk to Better Auth, for example to sign in, sign out and check who is logged in.
export const authClient = createAuthClient();
