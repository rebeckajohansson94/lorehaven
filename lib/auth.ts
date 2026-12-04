import { betterAuth } from "better-auth";
import { db } from "@/lib/db";

// configures Better Auth and connects it to the MySQL database.
export const auth = betterAuth({
  database: db,

  // sign in with Google. the keys are stored in .env.local, so they never end up on GitHub.
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      // always lets the user choose which Google account to use, instead of signing in with the last one automatically.
      prompt: "select_account",
    },
  },
});
