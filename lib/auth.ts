import { betterAuth } from "better-auth";
import { db } from "@/lib/db";

// configures Better Auth and connects it to the MySQL database.
export const auth = betterAuth({
  database: db,
});
