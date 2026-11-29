import { loginUser } from "@/services/auth/auth.services";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

// NextAuth configuration
export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {
          label: "email",
          type: "email",
          placeholder: "jsmith@example.com",
        },
        password: { label: "Password", type: "password" },
      },
      // Verify user credentials via API
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        const response = await loginUser({
          email: credentials?.email,
          password: credentials?.password,
        });

        if (response.message === "success") {
    
         

          return response;
        } else {
          throw new Error(
            response?.message || "Login failed. Please try again.",
          );
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    // Persist user and token in JWT
    jwt: ({ token, user }) => {
      if (user) {
        ((token.user = user.user), (token.token = user.token));
      }
      return token;
    },
    // Expose user data in session
    session: ({ session, token }) => {
      if (token) {
        session.user = token.user;
      }
      return session;
    },
  },
};
