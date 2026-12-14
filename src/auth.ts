import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { verifyPassword } from "./utils/crypto";
import { decideAccess } from "./lib/accessDecision";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "Password",
      credentials: {
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.password || typeof credentials.password !== "string") {
          return null;
        }

        const appPassword = process.env.APP_PASSWORD;

        if (!appPassword) {
          console.error("APP_PASSWORD is not set in environment variables.");
          return null;
        }

        if (verifyPassword(credentials.password, appPassword)) {
          // Return a dummy user object to indicate successful authentication
          return { id: "1", name: "User" };
        }

        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  // The signing key comes only from the environment. There is deliberately no
  // fallback: when AUTH_SECRET is unset the config carries no secret and
  // Auth.js fails at request time, instead of silently downgrading to a key
  // that is baked into the source.
  secret: process.env.AUTH_SECRET,
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnLoginPage = nextUrl.pathname.startsWith("/login");
      const decision = decideAccess(isLoggedIn, isOnLoginPage);

      if (decision.action === "redirect") {
        return Response.redirect(new URL(decision.to, nextUrl));
      }

      return decision.action === "allow";
    },
  },
});
