/* Purushottam Vastralaya & Dresses — Better Auth Configuration
   Technical Architecture §7: Better Auth as primary recommendation.
   Database sessions, TOTP, recovery codes, credentials provider.
   Phase 2: configuration file; auth spike validates compatibility before
   production use (Auth.js fallback if needed).
*/

import { betterAuth } from "better-auth";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import { db } from "@/lib/db";

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },
  session: {
    expiresIn: 60 * 60 * 8, // 8 hours idle (Technical Architecture §7.2)
    updateAge: 60 * 60, // 1 hour
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60,
    },
  },
  secret: process.env.AUTH_SECRET,
  baseURL: process.env.AUTH_URL || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
});

export type Session = typeof auth.$Infer.Session;
