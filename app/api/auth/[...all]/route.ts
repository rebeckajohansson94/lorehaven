import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

// connects Better Auth to Next.js API routes.
export const { GET, POST } = toNextJsHandler(auth);
