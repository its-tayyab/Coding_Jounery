import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

const { handlers } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  trustHost: true,
});

export const { GET, POST } = handlers;
