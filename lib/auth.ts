import { betterAuth } from "better-auth";
import { db } from "@/lib/db";

// configures Better Auth and connects it to the MySQL database.
export const auth = betterAuth({
  database: db,

  // lets users sign in with their Google account. the keys are stored in .env.local so they never end up on GitHub.
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
});
